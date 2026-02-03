import json
import pathlib
from typing import List, Dict, Any

import tree_sitter_languages   # uses the same lib you just tested

ROOT_DIR = pathlib.Path(__file__).resolve().parent
CODEBASE_DIR = ROOT_DIR / "Blockchain_Crypto"
OUTPUT_PATH = ROOT_DIR / "database" / "code_chunks_block.jsonl"

# Reuse working API
parser = tree_sitter_languages.get_parser("python")


def node_text(code_bytes: bytes, node) -> str:
    return code_bytes[node.start_byte:node.end_byte].decode("utf-8")


def extract_name_and_signature(code_bytes: bytes, node):
    name = None
    params = None

    for child in node.children:
        if child.type == "identifier":
            name = node_text(code_bytes, child)
        elif child.type == "parameters":
            params = node_text(code_bytes, child)

    if params:
        signature = f"{name}{params}"
    else:
        signature = name

    return name, signature


def extract_docstring(code_bytes: bytes, node):
    # look for first statement in the block: if it's a string, treat as docstring
    block = None
    for child in node.children:
        if child.type == "block":
            block = child
            break

    if not block or not block.children:
        return None

    first_stmt = block.children[0]
    if (
        first_stmt.type == "expression_statement"
        and first_stmt.children
        and first_stmt.children[0].type == "string"
    ):
        return node_text(code_bytes, first_stmt.children[0]).strip('\'"')

    return None


def make_chunk(code_bytes: bytes, file_path: pathlib.Path, node, kind: str) -> Dict[str, Any]:
    rel_path = file_path.relative_to(ROOT_DIR)
    start_line = node.start_point[0] + 1
    end_line = node.end_point[0] + 1

    code = node_text(code_bytes, node)
    name, signature = extract_name_and_signature(code_bytes, node)
    docstring = extract_docstring(code_bytes, node)

    # Text you will actually embed for RAG
    parts = []
    if kind == "function":
        parts.append(f"Function {signature} in {rel_path}")
    elif kind == "class":
        parts.append(f"Class {signature} in {rel_path}")
    else:
        parts.append(f"{kind.title()} in {rel_path}")

    if docstring:
        parts.append("\nDocstring:\n" + docstring)

    # Only first N lines of code to keep embedding size in check
    N = 40
    code_preview = "\n".join(code.splitlines()[:N])
    parts.append("\nCode:\n" + code_preview)

    summary_text = "\n".join(parts)

    return {
        "id": f"{rel_path}:{start_line}-{end_line}",
        "file_path": str(rel_path),
        "language": "python",
        "kind": kind,
        "symbol_name": name,
        "signature": signature,
        "start_line": start_line,
        "end_line": end_line,
        "docstring": docstring,
        "code": code,
        "summary_text": summary_text,  # <- feed this to your embedding model
    }


def extract_chunks_from_file(file_path: pathlib.Path) -> List[Dict[str, Any]]:
    code = file_path.read_text(encoding="utf-8")
    code_bytes = code.encode("utf-8")

    tree = parser.parse(code_bytes)
    root = tree.root_node

    chunks: List[Dict[str, Any]] = []

    def visit(node):
        if node.type == "function_definition":
            chunks.append(make_chunk(code_bytes, file_path, node, kind="function"))
        elif node.type == "class_definition":
            chunks.append(make_chunk(code_bytes, file_path, node, kind="class"))

        for child in node.children:
            visit(child)

    visit(root)
    return chunks


def main():
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)

    with OUTPUT_PATH.open("w", encoding="utf-8") as out_f:
        for py_file in CODEBASE_DIR.rglob("*.py"):
            print(f"Processing {py_file.relative_to(ROOT_DIR)}")
            chunks = extract_chunks_from_file(py_file)
            for chunk in chunks:
                out_f.write(json.dumps(chunk, ensure_ascii=False) + "\n")

    print(f"\nWrote chunks to {OUTPUT_PATH}")


if __name__ == "__main__":
    main()
