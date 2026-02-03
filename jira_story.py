import os
import json
import requests
from dotenv import load_dotenv

load_dotenv()

JIRA_EMAIL       = os.getenv("JIRA_EMAIL")
JIRA_API_TOKEN   = os.getenv("JIRA_API_TOKEN")
JIRA_BASE_URL    = os.getenv("JIRA_BASE_URL")      # e.g. https://harsh1347.atlassian.net
JIRA_PROJECT_KEY = os.getenv("JIRA_PROJECT_KEY")   # e.g. ABC

JIRA_AUTH = (JIRA_EMAIL, JIRA_API_TOKEN)


def make_adf_description(text: str) -> dict:
    """
    Wrap plain text into Atlassian Document Format (ADF).
    Jira Cloud's v3 API often requires this for the 'description' field.
    """
    return {
        "type": "doc",
        "version": 1,
        "content": [
            {
                "type": "paragraph",
                "content": [
                    {
                        "type": "text",
                        "text": text
                    }
                ]
            }
        ]
    }


def create_jira_issue(title: str, description: str, issue_type: str = "Story") -> dict:
    """
    Create a Jira issue in the configured project and return the API response JSON.
    """
    url = f"{JIRA_BASE_URL}/rest/api/3/issue"

    payload = {
        "fields": {
            "project": {"key": JIRA_PROJECT_KEY},
            "summary": title,
            # IMPORTANT: description as ADF, not plain string
            "description": make_adf_description(description),
            "issuetype": {"name": issue_type}
        }
    }

    headers = {
        "Accept": "application/json",
        "Content-Type": "application/json"
    }

    resp = requests.post(url, data=json.dumps(payload), headers=headers, auth=JIRA_AUTH, timeout=30)
    if resp.status_code >= 300:
        raise RuntimeError(f"Jira error {resp.status_code}: {resp.text}")
    return resp.json()



def story_to_jira_description(story: dict) -> str:
    ac_lines = "\n".join(f"- {ac}" for ac in story.get("acceptance_criteria", []))
    subtask_lines = "\n".join(f"- {t}" for t in story.get("subtasks", []))
    dep_lines = "\n".join(f"- {d}" for d in story.get("dependencies", []))
    blocker_lines = "\n".join(f"- {b}" for b in story.get("blockers", []))

    desc = f"""
*User Story*  
{story.get("user_story", "")}

*Acceptance Criteria*
{ac_lines or "- (none)"}

*Subtasks*  
{subtask_lines or "- (none)"}

*Dependencies*
{dep_lines or "- (none)"}

*Blockers / Open Questions*
{blocker_lines or "- (none)"}
"""
    return desc.strip()

def upload_stories_to_jira(stories: list[dict]):
    if not (JIRA_EMAIL and JIRA_API_TOKEN and JIRA_BASE_URL and JIRA_PROJECT_KEY):
        raise RuntimeError("Missing one or more Jira env vars: JIRA_EMAIL, JIRA_API_TOKEN, JIRA_BASE_URL, JIRA_PROJECT_KEY")

    for i, story in enumerate(stories, start=1):
        title = story.get("title", f"Story {i}")
        desc = story_to_jira_description(story)
        issue = create_jira_issue(title, desc, issue_type="Story")
        key = issue.get("key", "<no-key>")
        print(f"✅ Created Jira issue {key}: {JIRA_BASE_URL}/browse/{key}")


if __name__ == "__main__":
    with open("generated_stories.json", "r", encoding="utf-8") as f:
        stories = json.load(f)
    upload_stories_to_jira(stories)
