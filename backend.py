import logging
import os
from typing import List, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

load_dotenv()

from query_vector_store import search_code
from jira_story import create_jira_issue, story_to_jira_description

logger = logging.getLogger(__name__)

app = FastAPI(title="SprintlessAI Backend", version="0.1")

# Allow all origins for convenience during development — lock down in production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Story(BaseModel):
    title: Optional[str] = None
    user_story: Optional[str] = ""
    acceptance_criteria: Optional[List[str]] = []
    subtasks: Optional[List[str]] = []
    dependencies: Optional[List[str]] = []
    blockers: Optional[List[str]] = []


class SearchRequest(BaseModel):
    query: str
    top_k: Optional[int] = 5


class UploadPayload(BaseModel):
    stories: List[Story]


@app.post("/search_code")
def api_search_code(req: SearchRequest):
    """Search the FAISS-backed code index and return results suitable for LLM context."""
    try:
        res = search_code(req.query, top_k=req.top_k)
        return res
    except Exception as e:
        logger.exception("search_code failed")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/upload/stories/jira")
def api_upload_stories_jira(payload: UploadPayload):
    """Create Jira issues for a list of stories. Returns list of issue metadata or errors."""
    results = []
    for i, story in enumerate(payload.stories, start=1):
        title = story.title or f"Story {i}"
        desc = story_to_jira_description(story.dict())
        try:
            issue = create_jira_issue(title, desc, issue_type="Story")
            results.append({"ok": True, "issue": issue})
        except Exception as e:
            logger.exception("create_jira_issue failed")
            results.append({"ok": False, "error": str(e), "title": title})
    return {"count": len(results), "results": results}


if __name__ == "__main__":
    # Run with: python backend.py or: uvicorn backend:app --reload
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", 8000)))
