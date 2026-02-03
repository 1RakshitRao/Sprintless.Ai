<!-- Copilot / AI agent instructions for the SprintlessAI repo -->
# Agent Guidelines — SprintlessAI

This project generates Agile user stories from a feature requirement plus code context and uploads them to trackers. The instructions below are concise, actionable, and tailored to this repo so an AI coding agent can be productive immediately.

1. Big picture
- Purpose: combine `feature_requirement.docx` + code in `codebase/` to produce structured stories via a ReaLLM API. The runner is `generate_story.py` which writes `generated_stories.json`.
- Data flow: `helper.read_python_files("./codebase")` → builds `full_prompt` with `AGILE_STORY_PROMPT` (in `prompts.py`) → call ReaLLM → parse JSON → write `generated_stories.json` → optional upload via `jira_story.py`.

2. Key files and responsibilities (quick reference)
- `generate_story.py`: orchestrator — loads `.env`, reads `feature_requirement.docx`, calls ReaLLM, parses JSON, writes `generated_stories.json`.
- `prompts.py`: contains `AGILE_STORY_PROMPT` — enforces strict JSON output (array of story objects). Do not change the required JSON schema unless you update callers.
- `helper.py` (root): `read_python_files(folder)` — used to collect code snippets. Keep its file-header format when you rely on parsing by downstream logic.
- `codebase/`: sample code used as context; `codebase/helper.py` shows caching & permission utilities; `codebase/service.py` shows how higher-level functions compose helpers.
- `jira_story.py`: Jira uploader — NOTE: Jira `description` must be Atlassian Document Format (ADF) via `make_adf_description()`; env vars required: `JIRA_EMAIL`, `JIRA_API_TOKEN`, `JIRA_BASE_URL`, `JIRA_PROJECT_KEY`.

3. Environment & runtime
- Required env vars: `REALLM_API_KEY`, `REALLM_URL`, `MODEL_NAME`, plus Jira vars if using Jira. Use a `.env` and `python-dotenv` for local testing.
- Install: `pip install -r requirements.txt` (or at minimum `requests python-dotenv docx2txt`).
- Run examples:
  - Generate stories: `python generate_story.py` (requires `feature_requirement.docx`).
  - Upload to Jira: `python jira_story.py` (requires Jira env vars).

4. Project-specific conventions and gotchas
- Prompt-enforced JSON: `AGILE_STORY_PROMPT` requires the model to output ONLY valid JSON. Changes to prompt wording can break the `json.loads()` in `generate_story.py` — validate responses before writing.
- Model message shape: `generate_story.py` constructs a chat-like payload `messages: [{role: system}, {role: user}]` and expects `choices[0].message.content` (or `reasoning_content`) in the ReaLLM response. When integrating other LLM providers, preserve this mapping or add robust parsing.
- Code context format: `read_python_files` prefixes each file with `# ===== FILE: <name> =====` and returns a single joined string. Prompts and parsers may rely on these headers to locate definitions.
- Jira descriptions: always use ADF (`make_adf_description`) — do not pass plain text into the `description` field for Cloud v3 API.

5. Patterns to follow when editing or adding code
- Keep helpers small and importable (see `codebase/helper.py`). When adding a new helper, include a docstring with return shape and an example usage.
- When referring to code in generated stories or subtasks, use explicit references to file and symbol, e.g. `codebase/service.py::get_user_profile` or `codebase/helper.py::cache_result`.
- Keep network calls synchronous and timeout-aware (existing callers use `requests.post(..., timeout=30)`). Preserve or improve timeout behavior when adding integrations.

6. Testing and validation guidance for agents
- Before uploading stories, validate that `generated_stories.json` is parseable and matches the schema in `prompts.py`:
  - top-level: JSON array
  - each item: has keys `title`, `user_story`, `acceptance_criteria`, `subtasks`, `dependencies`, `blockers`.
- If the LLM response fails `json.loads`, do not overwrite `generated_stories.json`; surface the raw response for inspection.
- For uploader scripts, prefer a dry-run first (call `story_to_jira_description` locally) and print the result before calling the network function.

7. Integration points and external dependencies
- ReaLLM: via `REALLM_URL` and `REALLM_API_KEY` — payload uses `model` and `messages`. Assume ReaLLM returns a `choices` list similar to OpenAI Chat API.
- Jira Cloud v3: authentication uses a basic auth tuple. Ensure correct scopes and project keys.

8. Safety and operational notes
- Credentials: never commit `.env`. Agents should avoid writing secrets into logs or the repo.
- API errors: uploaders raise `RuntimeError` on non-2xx responses. Catch and surface useful diagnostics (status code + response body) when adding retries.

If anything in these notes is unclear or you want more examples (e.g., a unit test template for `prompts.py` schema validation or a dry-run CLI), tell me which part to expand and I will iterate.
