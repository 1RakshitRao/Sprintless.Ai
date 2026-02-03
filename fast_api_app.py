from fastapi import FastAPI
from pydantic import BaseModel
import logging
from typing import List, Optional, Dict
import numpy as np

from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware
load_dotenv()

# Import implementation functions with distinct names to avoid collisions
from generate_story import generate_stories as generate_stories_func
from jira_story import upload_stories_to_jira as upload_stories_to_jira_func

logger = logging.getLogger(__name__)

app = FastAPI(title="SprintlessAI Backend")


# Request body schemas (use distinct class names)
class GenerateStoriesRequest(BaseModel):
    requirement_context: str


class UploadStoriesToJiraRequest(BaseModel):
    stories: List[Dict]


# Endpoints (use distinct endpoint function names to avoid shadowing imports)
@app.post("/generate_story/generate")
def generate_stories_endpoint(req: GenerateStoriesRequest):
    # call the imported implementation function
    stories = generate_stories_func(req.requirement_context)
    return {"result": stories}


@app.post("/jira/generate_jira_story")
def upload_stories_to_jira_endpoint(req: UploadStoriesToJiraRequest):
    upload_stories_to_jira_func(req.stories)
    return {"result": "ok"}
