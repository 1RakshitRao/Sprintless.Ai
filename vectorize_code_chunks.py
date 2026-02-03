"""vectorize_code_chunks.py

Create a FAISS index from `database/code_chunks.jsonl` using sentence-transformers.

Usage:
  python vectorize_code_chunks.py \
    --input database/code_chunks.jsonl \
    --index-path database/faiss_index.faiss \
    --meta-path database/code_chunks_meta.jsonl

By default this uses the `all-MiniLM-L6-v2` model from sentence-transformers
for compact embeddings and `faiss.IndexFlatIP` with normalized vectors for
cosine similarity.
"""
import argparse
import json
import os
from typing import List

try:
    from sentence_transformers import SentenceTransformer
except Exception as e:
    raise RuntimeError("Install sentence-transformers: pip install sentence-transformers")

try:
    import faiss
except Exception:
    raise RuntimeError("Install faiss-cpu (or faiss) e.g. pip install faiss-cpu")


def load_chunks(input_path: str) -> List[dict]:
    chunks = []
    with open(input_path, "r", encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if not line:
                continue
            obj = json.loads(line)
            chunks.append(obj)
    return chunks


def build_embeddings(texts: List[str], model_name: str, batch_size: int = 64):
    model = SentenceTransformer(model_name)
    # convert_to_numpy=True returns numpy arrays
    embeddings = model.encode(texts, batch_size=batch_size, show_progress_bar=True, convert_to_numpy=True)
    return embeddings


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", default="database/code_chunks.jsonl")
    parser.add_argument("--index-path", default="database/faiss_index.faiss")
    parser.add_argument("--meta-path", default="database/code_chunks_meta.jsonl")
    parser.add_argument("--model", default="all-MiniLM-L6-v2")
    parser.add_argument("--batch-size", type=int, default=64)
    args = parser.parse_args()

    if not os.path.exists(args.input):
        raise SystemExit(f"Input file not found: {args.input}")

    print(f"Loading chunks from {args.input}...")
    chunks = load_chunks(args.input)
    print(f"Loaded {len(chunks)} chunks")

    # Build texts to embed. Prefer `summary_text` (concise) plus a short code snippet
    texts = []
    for c in chunks:
        summary = c.get("summary_text") or ""
        code = c.get("code") or ""
        # keep code short to avoid very long inputs; take first 400 chars
        snippet = code.strip().replace("\n", " ")[:400]
        text = summary + "\n\n" + snippet
        texts.append(text)

    print(f"Computing embeddings with model {args.model}...")
    embeddings = build_embeddings(texts, args.model, batch_size=args.batch_size)

    import numpy as np

    # Normalize embeddings for cosine similarity with IndexFlatIP
    norms = np.linalg.norm(embeddings, axis=1, keepdims=True)
    norms[norms == 0] = 1.0
    embeddings = embeddings / norms

    d = embeddings.shape[1]
    print(f"Embedding dimension: {d}")

    print("Building FAISS index (IndexFlatIP)...")
    index = faiss.IndexFlatIP(d)
    index.add(embeddings)
    print(f"Index contains {index.ntotal} vectors")

    # Ensure output dirs exist
    os.makedirs(os.path.dirname(args.index_path) or '.', exist_ok=True)
    os.makedirs(os.path.dirname(args.meta_path) or '.', exist_ok=True)

    print(f"Saving FAISS index to {args.index_path}...")
    faiss.write_index(index, args.index_path)

    print(f"Saving metadata to {args.meta_path}...")
    # Write metadata in the same order as vectors (one JSON object per line)
    with open(args.meta_path, "w", encoding="utf-8") as fh:
        for c in chunks:
            # Only keep safe fields for metadata (avoid huge code blobs if undesired)
            meta = {
                "id": c.get("id"),
                "file_path": c.get("file_path"),
                "language": c.get("language"),
                "kind": c.get("kind"),
                "symbol_name": c.get("symbol_name"),
                "signature": c.get("signature"),
                "start_line": c.get("start_line"),
                "end_line": c.get("end_line"),
                "summary_text": c.get("summary_text"),
            }
            fh.write(json.dumps(meta, ensure_ascii=False) + "\n")

    print("Done.")


if __name__ == "__main__":
    main()
