"""Module to query a FAISS vector index built from code chunks.

This module exposes functions so it can be imported and used from other
scripts. A thin CLI is preserved for convenience.
"""
from typing import List, Dict, Optional, Tuple
import argparse
import json
import os

try:
    from sentence_transformers import SentenceTransformer
except Exception:
    raise RuntimeError("Install sentence-transformers: pip install sentence-transformers")

try:
    import faiss
except Exception:
    raise RuntimeError("Install faiss-cpu (or faiss) e.g. pip install faiss-cpu")

import numpy as np


def load_meta(meta_path: str) -> List[dict]:
    meta = []
    with open(meta_path, "r", encoding="utf-8") as fh:
        for line in fh:
            if not line.strip():
                continue
            meta.append(json.loads(line))
    return meta


def load_source_map(source_path: Optional[str]) -> Dict[str, dict]:
    """Return a mapping id -> full chunk object if a source chunks file is provided."""
    if not source_path or not os.path.exists(source_path):
        return {}
    m = {}
    with open(source_path, "r", encoding="utf-8") as fh:
        for line in fh:
            if not line.strip():
                continue
            obj = json.loads(line)
            if "id" in obj:
                m[obj["id"]] = obj
    return m


def load_faiss_index(index_path: str):
    if not os.path.exists(index_path):
        raise FileNotFoundError(f"FAISS index not found: {index_path}")
    return faiss.read_index(index_path)


def embed_query(query: str, model: Optional[SentenceTransformer] = None, model_name: str = "all-MiniLM-L6-v2") -> np.ndarray:
    """Return a normalized embedding for the given query.

    model: if provided, used directly; otherwise the function will load
    a SentenceTransformer using `model_name`.
    """
    if model is None:
        model = SentenceTransformer(model_name)
    vec = model.encode([query], convert_to_numpy=True)[0]
    norm = np.linalg.norm(vec)
    if norm == 0:
        return vec
    return vec / norm


def search_index(index, qvec: np.ndarray, top_k: int) -> Tuple[List[int], List[float]]:
    """Search the FAISS index and return (indices, scores)."""
    if index.ntotal == 0:
        return [], []
    k = min(top_k, index.ntotal)
    D, I = index.search(np.array([qvec], dtype=np.float32), k)
    return I[0].tolist(), D[0].tolist()


def build_llm_context(hits: List[dict], include_code: bool = True, snippet_chars: int = 800) -> str:
    """Build a single text block combining top hits suitable to prepend to an LLM prompt."""
    parts = []
    for i, h in enumerate(hits, start=1):
        header = f"### Result {i}: {h.get('symbol_name') or h.get('file_path') } ({h.get('file_path')})"
        summary = h.get("summary_text") or ""
        code = h.get("code") or h.get("snippet") or ""
        if code and include_code:
            code_snip = code.strip()[:snippet_chars]
            code_block = f"```{h.get('language','') or ''}\n{code_snip}\n```"
        else:
            code_block = ""

        meta_lines = []
        for k in ("id", "signature", "start_line", "end_line", "kind"):
            if h.get(k) is not None:
                meta_lines.append(f"- {k}: {h.get(k)}")

        section = "\n".join([header, summary, "", code_block, "", "Metadata:", "\n".join(meta_lines)])
        parts.append(section)

    return "\n\n".join(parts)


def query_index(
    query: str,
    index_path: str,
    meta_path: str,
    source_path: Optional[str] = None,
    model: Optional[SentenceTransformer] = None,
    model_name: str = "all-MiniLM-L6-v2",
    top_k: int = 5,
) -> dict:
    """Run a full query against the index and return a result dict.

    Returned dict contains: query, top_k, results (list of metadata + score + optional code), llm_context
    """
    meta = load_meta(meta_path)
    source_map = load_source_map(source_path)
    index = load_faiss_index(index_path)

    # Prepare embedding (reuse provided model if present)
    qvec = embed_query(query, model=model, model_name=model_name)
    d = index.d
    if qvec.shape[0] != d:
        raise ValueError(f"Embedding dimension {qvec.shape[0]} does not match index dimension {d}")

    indices, scores = search_index(index, qvec, top_k)

    hits = []
    for idx, score in zip(indices, scores):
        if idx < 0 or idx >= len(meta):
            continue
        m = dict(meta[idx])
        m["score"] = float(score)
        if "id" in m and source_map:
            src = source_map.get(m["id"])
            if src:
                m["code"] = src.get("code")
        else:
            m["snippet"] = m.get("summary_text", "")
        hits.append(m)

    llm_context = build_llm_context(hits, include_code=True)

    return {"query": query, "top_k": len(hits), "results": hits, "llm_context": llm_context}

def search_code(query, index_path="database/faiss_index.faiss",
                meta_path="database/code_chunks_meta_block.jsonl",
                source_path="database/code_chunks_block.jsonl",
                model="all-MiniLM-L6-v2",
                top_k=5):
    return query_index(
        query=query,
        index_path=index_path,
        meta_path=meta_path,
        source_path=source_path,
        model_name=model,
        top_k=top_k,
    )



def cli_main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--query", required=True)
    parser.add_argument("--index-path", default="database/faiss_index.faiss")
    parser.add_argument("--meta-path", default="database/code_chunks_meta.jsonl")
    parser.add_argument("--source-path", default="database/code_chunks.jsonl", help="optional full chunks file to include full code")
    parser.add_argument("--model", default="all-MiniLM-L6-v2")
    parser.add_argument("--top-k", type=int, default=5)
    parser.add_argument("--output-json", default=None, help="optional path to write JSON results")
    args = parser.parse_args()

    res = query_index(
        query=args.query,
        index_path=args.index_path,
        meta_path=args.meta_path,
        source_path=args.source_path,
        model_name=args.model,
        top_k=args.top_k,
    )

    if args.output_json:
        with open(args.output_json, "w", encoding="utf-8") as fh:
            json.dump(res, fh, ensure_ascii=False, indent=2)
        print(f"Wrote results to {args.output_json}")

    print(json.dumps({"query": res["query"], "top_k": res["top_k"], "returned": len(res["results"])}, ensure_ascii=False))
    print("--- LLM Context Preview ---")
    print(res["llm_context"][:8000])


if __name__ == "__main__":
    cli_main()
