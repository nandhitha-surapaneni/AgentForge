import json
from langchain_groq import ChatGroq
from config import GROQ_API_KEY
from utils.parser import parse_json

llm = ChatGroq(
    groq_api_key=GROQ_API_KEY,
    model_name="llama-3.3-70b-versatile"
)

def ui_agent(plan):
    prompt = f"""
You are a senior React architect.

Based on this product plan:
{plan}

Return ONLY valid JSON.

Example format:
{{
  "pages": ["Dashboard", "Jobs"],
  "components": ["Navbar", "Sidebar", "JobCard"],
  "routes": ["/", "/dashboard", "/jobs"]
}}

IMPORTANT:
- components must be actual React components
- routes must be URL routes
- return only JSON
"""

    response = llm.invoke(prompt)

    try:
        return json.loads(response.content)
    except:
        return {"raw": response.content}