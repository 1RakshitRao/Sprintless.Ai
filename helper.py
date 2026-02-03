import os

def read_python_files(folder_path: str) -> str:
    """
    Reads all .py files in the given folder and combines them
    into a single string with file-name headers.

    Example output:
    # ===== FILE: helper.py =====
    <code>

    # ===== FILE: service.py =====
    <code>
    """
    combined = []

    for filename in os.listdir(folder_path):
        if filename.endswith(".py"):
            file_path = os.path.join(folder_path, filename)

            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    code = f.read()
            except Exception as e:
                print(f"Failed to read {file_path}: {e}")
                continue

            combined.append(f"# ===== FILE: {filename} =====\n{code}")

    # Join all file sections with two newlines
    return "\n\n".join(combined)

def build_search_text(story):
    # you can tune this
    return f"""
    Title: {story['title']}
    Summary: {story['summary']}
    Feature area: {story['feature_area']}
    User role: {story['user_role']}
    """

# ---------------------
# Example usage
# ---------------------

if __name__ == "__main__":
    folder = "./codebase"   # replace with actual path
    result = read_python_files(folder)
    print(result)