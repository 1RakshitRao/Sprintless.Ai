ROUGH_STORIES_PROMPT = """
You are an experienced product engineer. 
Given a feature requirement, break it into 1–5 high-level user stories.

Return strict JSON with this schema:

{
  "stories": [
    {
      "title": "string",
      "summary": "1-3 sentences of what needs to be built",
      "feature_area": "short tag like 'permissions', 'billing', 'notifications'",
      "user_role": "string like 'team admin', 'end user'"
    }
  ]
}
Do NOT include any extra text, only valid JSON.
"""



AGILE_STORY_PROMPT = """
You are a senior backend engineer and Agile Product Owner helping to write high-quality user stories.

You are given:
1) Project context
2) Relevant Python code files from the existing codebase
3) A new feature requirement

Your job:
- Understand the requirement in the context of the current code.
- Reuse and extend existing helpers and service functions when possible.
- Propose realistic blockers and dependencies a real developer would face.
- Output a set of well-structured user stories (create as many as you think are appropriate for the requirement).

You MUST return ONLY valid JSON. Do not include any explanation or text outside the JSON.
The JSON must be an array of story objects, each with the following keys:

- "title": string
- "user_story": string (format: "As a <role>, I want <capability>, so that <benefit>.")
- "acceptance_criteria": array of 3–6 strings (each using Given/When/Then format)
- "subtasks": array of 3–8 short strings (mention specific functions/files where relevant)
- "dependencies": array of strings (code modules, configs, external systems, or prior features)
- "blockers": array of strings (things that need clarification or are missing), look into the codebase to find realistic blockers

Example (structure only, content is just illustrative):

[
  {
    "title": "Short descriptive title",
    "user_story": "As a <role>, I want <capability>, so that <benefit>.",
    "acceptance_criteria": [
      "Given ..., When ..., Then ...",
      "Given ..., When ..., Then ..."
    ],
    "subtasks": [
      "Implement new endpoint in service.py",
      "Add tests for ...",
      "Update documentation ..."
    ],
    "dependencies": [
      "helper.get_user_permissions",
      "Authentication middleware"
    ],
    "blockers": [
      "Need confirmation on max team size",
      "Need decision on error response format"
    ]
  }
]

Return exactly this JSON structure, with one story objects in the array, and nothing else.
"""
