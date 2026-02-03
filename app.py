import streamlit as st
from generate_story import generate_stories
import docx2txt
from jira_story import create_jira_issue, story_to_jira_description 
import json
import os
from typing import List
import tempfile

# Use wide layout for better use of horizontal space
st.set_page_config(layout="wide")

st.title("Automated Agile User Story Generator")

req_doc = st.file_uploader("Upload Project Documentation (DOCX)", type=["docx"], key="docx_uploader")
user_input = st.text_area("Enter New Feature Requirement", height=150)

gen_story = st.button("Generate User Stories")

STORIES_FILE = "generated_stories.json"

def load_stories() -> List[dict]:
    if os.path.exists(STORIES_FILE):
        try:
            with open(STORIES_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception as e:
            st.error(f"Failed to load {STORIES_FILE}: {e}")
            return []
    return []

def save_stories(stories: List[dict]):
    try:
        with open(STORIES_FILE, "w", encoding="utf-8") as f:
            json.dump(stories, f, indent=2, ensure_ascii=False)
        st.success(f"Saved {len(stories)} stories to {STORIES_FILE}")
    except Exception as e:
        st.error(f"Failed to save stories: {e}")

def list_to_text(items):
    if not items:
        return ""
    return "\n".join(items)

def text_to_list(text):
    # Split on newlines, strip lines and drop empties
    return [line.strip() for line in text.splitlines() if line.strip()]

# Ensure session state holds stories for live editing (start empty; populate after generation)
if "stories" not in st.session_state:
    st.session_state["stories"] = []

st.header("Generated Stories (editable)")
if not st.session_state["stories"]:
    st.info("No generated stories found. Use the 'Generate User Stories' button after providing a DOCX or text requirement.")
else:
    # Use wide layout columns for better horizontal space (works well with st.set_page_config(layout='wide'))
    for idx, story in enumerate(st.session_state["stories"]):
        title_key = f"title_{idx}"
        user_key = f"user_{idx}"
        ac_key = f"ac_{idx}"
        subtasks_key = f"sub_{idx}"
        deps_key = f"dep_{idx}"
        blockers_key = f"blk_{idx}"
        exp_label = f"{idx+1}. {story.get('title') or story.get('user_story','(untitled)')[:80]}"
        with st.expander(exp_label, expanded=False):
            # Title and main user story
            st.session_state.setdefault(title_key, story.get("title", ""))
            st.session_state.setdefault(user_key, story.get("user_story", ""))
            st.session_state[title_key] = st.text_input("Title", value=st.session_state[title_key], key=title_key+"_input")
            st.session_state[user_key] = st.text_area("User Story", value=st.session_state[user_key], height=120, key=user_key+"_input")

            # Acceptance criteria (multiline)
            ac_text = list_to_text(story.get("acceptance_criteria", []))
            st.session_state.setdefault(ac_key, ac_text)
            st.session_state[ac_key] = st.text_area("Acceptance Criteria (one per line)", value=st.session_state[ac_key], height=150, key=ac_key+"_input")

            # Subtasks, dependencies, blockers
            subtasks_text = list_to_text(story.get("subtasks", []))
            deps_text = list_to_text(story.get("dependencies", []))
            blockers_text = list_to_text(story.get("blockers", []))

            st.session_state.setdefault(subtasks_key, subtasks_text)
            st.session_state.setdefault(deps_key, deps_text)
            st.session_state.setdefault(blockers_key, blockers_text)

            col1, col2 = st.columns(2)
            with col1:
                st.session_state[subtasks_key] = st.text_area("Subtasks (one per line)", value=st.session_state[subtasks_key], height=150, key=subtasks_key+"_input")
                st.session_state[deps_key] = st.text_area("Dependencies (one per line)", value=st.session_state[deps_key], height=150, key=deps_key+"_input")
            with col2:
                st.session_state[blockers_key] = st.text_area("Blockers / Open Questions (one per line)", value=st.session_state[blockers_key], height=320, key=blockers_key+"_input")

            # Per-story actions
            cola, colb, colc = st.columns([1,1,2])
            with cola:
                if st.button("Apply edits to story", key=f"apply_{idx}"):
                    # Write back into the session_state stories structure
                    st.session_state["stories"][idx]["title"] = st.session_state[title_key]
                    st.session_state["stories"][idx]["user_story"] = st.session_state[user_key]
                    st.session_state["stories"][idx]["acceptance_criteria"] = text_to_list(st.session_state[ac_key])
                    st.session_state["stories"][idx]["subtasks"] = text_to_list(st.session_state[subtasks_key])
                    st.session_state["stories"][idx]["dependencies"] = text_to_list(st.session_state[deps_key])
                    st.session_state["stories"][idx]["blockers"] = text_to_list(st.session_state[blockers_key])
                    st.success("Edits applied for this story (remember to Save all to persist to disk).")
            with colb:
                if st.button("Preview JSON", key=f"preview_{idx}"):
                    st.json(st.session_state["stories"][idx])
            with colc:
                if st.button("Upload to Jira", key=f"upload_jira_{idx}"):
                    try:
                        desc = story_to_jira_description(st.session_state["stories"][idx])
                        issue = create_jira_issue(st.session_state["stories"][idx].get("title", f"Story {idx+1}"), desc, issue_type="Story")
                        key = issue.get("key", "<no-key>")
                        st.success(f"Created Jira issue {key}: {key}")
                    except Exception as e:
                        st.error(f"Jira upload failed: {e}")

    # Global actions: Save all, add new blank story, download JSON
    st.markdown("---")
    col_save, col_add, col_download = st.columns([1,1,1])
    with col_save:
        if st.button("Save all edits to generated_stories.json"):
            save_stories(st.session_state["stories"])
    with col_add:
        if st.button("Add blank story"):
            new_story = {
                "title": "New Story",
                "user_story": "",
                "acceptance_criteria": [],
                "subtasks": [],
                "dependencies": [],
                "blockers": []
            }
            st.session_state["stories"].append(new_story)
            st.rerun()
    with col_download:
        if st.button("Download stories as JSON"):
            st.download_button("Download JSON", data=json.dumps(st.session_state["stories"], indent=2, ensure_ascii=False), file_name="generated_stories_edited.json", mime="application/json")

if gen_story:
    # Only generate when the button is clicked. Require either an uploaded DOCX or text input.
    if not req_doc and not user_input:
        st.warning("Please upload a DOCX or enter a feature requirement before generating.")
    else:
        with st.spinner("Generating user stories..."):
            # Extract text from uploaded DOCX (write to temp file first)
            requirement_context = ""
            if req_doc:
                try:
                    with tempfile.NamedTemporaryFile(delete=False, suffix=".docx") as tmp:
                        tmp.write(req_doc.getvalue())
                        tmp_path = tmp.name
                    requirement_context = docx2txt.process(tmp_path)
                except Exception as e:
                    st.error(f"Failed to process uploaded DOCX: {e}")
                    requirement_context = ""
            # Append any freeform text entered by the user
            if user_input:
                requirement_context = (requirement_context + "\n\n" + user_input).strip()

            try:
                # Call generate_stories and store in session state so the editable UI shows them
                stories = generate_stories(requirement_context)
                st.session_state["stories"] = stories
                st.success("User stories generated successfully!")
                # Rerun so the editable stories UI renders with the new stories
                st.rerun()
            except Exception as e:
                st.error(f"Failed to generate stories: {e}")