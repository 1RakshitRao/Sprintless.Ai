import os
import requests
import docx2txt
import json
from prompts import AGILE_STORY_PROMPT,ROUGH_STORIES_PROMPT
from helper import read_python_files, build_search_text
from dotenv import load_dotenv
from query_vector_store import search_code


load_dotenv()

REALLM_API_KEY = os.getenv("REALLM_API_KEY")
REALLM_URL = os.getenv("REALLM_URL") 
MODEL_NAME = os.getenv("MODEL_NAME") 
codebase_path = "./codebase"

HEADERS = {
    "Authorization": f"Bearer {REALLM_API_KEY}",
    "Content-Type": "application/json"
}

def call_reallm(systemPrompt,prompt):
    payload = {
        "model": MODEL_NAME,
        "messages": [
            {"role": "system", "content": systemPrompt},
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.1
    }

    response = requests.post(REALLM_URL, headers=HEADERS, json=payload)

    if response.status_code != 200:
        print(f"⚠️ ReaLLM API error {response.status_code}: {response.text}")
        return None

    data = response.json()
    try:
        # Some ReaLLM models return 'reasoning_content'; others use 'message.content'
        message = data["choices"][0]["message"]
        if "content" in message:
            return message["content"]
        elif "reasoning_content" in message:
            return message["reasoning_content"]
        else:
            return None
    except Exception as e:
        print("⚠️ Failed to parse ReaLLM response:", e)
        return None

def generate_stories(requirement_context):

    rough_response = call_reallm(ROUGH_STORIES_PROMPT, requirement_context)
    rough_data = json.loads(rough_response)
    rough_stories = rough_data["stories"]


    stories = []
    for rough_story in rough_stories:
        search_text = build_search_text(rough_story)
        codebase = search_code(search_text, top_k=5)
        full_code_context = "\n\n".join(item['file_path']+"\n"+item["code"] for item in codebase["results"])
        full_prompt = f"""Project Context:
        {full_code_context}
        Feature Requirement:
        {search_text}
        """
        response_from_model = call_reallm(AGILE_STORY_PROMPT, full_prompt)
        stories.append(response_from_model[0])
    stories = json.loads(response_from_model)
    with open("generated_stories.json", "w", encoding="utf-8") as f:
        json.dump(stories, f, indent=2) 
    return stories
    # Here you would implement a real search over the codebase
    # For simplicity, we will just read all code files

if __name__ == "__main__":
    print("Loading feature requirement...")
    requirement_context = docx2txt.process("feature_requirement_2.docx")
    print("Feature requirement loaded.")
    generated_stories = generate_stories(requirement_context)
    print("Generated Stories")

