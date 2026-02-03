# SprintlessAI

## Presentation
2min Pitch Presentation Link: https://indiana-my.sharepoint.com/:p:/g/personal/hagupta_iu_edu/EbgTm6AM0shJnaLoxep_aEYB8BGEQ6_Rvd7SOVtQC4H3yg?e=ImsIwV

5min Pitch Presentation Link: https://indiana-my.sharepoint.com/:p:/r/personal/hagupta_iu_edu/Documents/Innoquest.pptx?d=w9e5f37402baf4971b18c87f2d1ecdcfa&csf=1&web=1&e=JHYePr

## Project Purpose

SprintlessAI is a Python project under development whose goal is to generate detailed Agile user stories from two inputs: a human-written feature requirement (e.g. `feature_requirement.docx`) and contextual codebase sources. The project uses a language model (ReaLLM) to combine the requirement and relevant code snippets into well-structured stories, then saves them to `generated_stories.json` and can optionally upload those stories to a tracker (e.g. Jira) depending on the team's workflow.

## High-level Flow

- Read project code context from the `codebase/` folder and the feature requirement document `feature_requirement.docx`.
- Build a combined prompt and call a ReaLLM model to generate structured story JSON.
- Save generated stories to `generated_stories.json`.
- Optionally upload stories to a third-party tracker using `jira_story.py`.

## Project Structure and Module Responsibilities

- **`generate_story.py`**: Core runner that:
	- Loads environment variables and API settings.
	- Reads code context using `helper.read_python_files` from the top-level `helper.py`.
	- Reads the feature requirement from `feature_requirement.docx` (via `docx2txt`).
	- Builds a prompt (uses `AGILE_STORY_PROMPT` from `prompts.py`) and calls the ReaLLM API to generate stories.
	- Parses the model response into JSON and writes `generated_stories.json`.

- **`jira_story.py`**: Helper script to upload generated stories to Jira. Key points:
	- Uses Jira Cloud API v3 to create issues.
	- Converts story dicts into Atlassian Document Format (ADF) for the `description` field.
	- Requires Jira credentials and project information via environment variables (see below).

- **`helper.py` (top-level)**: Utility functions for the repo. One important function is `read_python_files` used by `generate_story.py` to gather code snippets from `codebase/`.

- **`prompts.py`**: Contains prompt templates such as `AGILE_STORY_PROMPT` used to instruct the language model how to format stories and extract acceptance criteria, subtasks, dependencies, etc.

- **`codebase/`**: Example codebase used as context for the model. Notably `codebase/helper.py` and `codebase/service.py` provide sample functions and services which the generator can inspect to produce realistic stories tied to implementation details.

- **`database/`**: Contains data artifacts (for example `code_chunks.jsonl`) used to store code chunk indexing or search results when augmenting prompts.

- **`env/`**: Virtual environment files for local development. Do not check these into shared repositories.

## Environment Variables

Set the following environment variables (for local testing use a `.env` file and `python-dotenv`):

- `REALLM_API_KEY` : API key for the ReaLLM service.
- `REALLM_URL`     : ReaLLM API base URL.
- `MODEL_NAME`     : ReaLLM model identifier to use for generation.
- `JIRA_EMAIL`     : Email for Jira account (used with API token).
- `JIRA_API_TOKEN` : Jira API token.
- `JIRA_BASE_URL`  : Jira base URL, e.g. `https://yourorg.atlassian.net`.
- `JIRA_PROJECT_KEY`: Jira project key where issues are created.

## Dependencies

This project uses a few runtime libraries. Install them with:

```powershell
pip install -r requirements.txt
```

Typical dependencies include:

- `requests` — HTTP calls to ReaLLM and Jira
- `python-dotenv` — load `.env` files during development
- `docx2txt` — read `.docx` feature requirement files

If `requirements.txt` is missing or incomplete, install these directly:

```powershell
pip install requests python-dotenv docx2txt
```

## How to run

1. Prepare your environment variables (create a `.env` file or set them in your shell).

2. Generate stories from the requirement and codebase:

```powershell
python .\generate_story.py
```

This produces `generated_stories.json` containing a list of structured story objects.

3. (Optional) Upload stories to Jira (ensure Jira env vars are set):

```powershell
python .\jira_story.py
```

## Files of Interest

- `feature_requirement.docx` — input requirements document (expected alongside the repo root).
- `generated_stories.json` — output: JSON array of generated story objects.
- `prompts.py` — edit to refine how stories are structured.

## Notes and Next Steps

- The project calls an external LLM provider (ReaLLM) — be mindful of API usage and credentials.
- Improve robustness by adding input validation around model responses and adding unit tests.
- Consider adding a small CLI to choose a target uploader and to preview generated stories before uploading.

## Contributing

Follow the usual Git workflow: branch, commit, tests, PR. Add tests for parsing and uploader modules where useful.

