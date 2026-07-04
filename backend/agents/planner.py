import json
from langchain_groq import ChatGroq
from config import GROQ_API_KEY
from utils.parser import parse_json

llm = ChatGroq(
    groq_api_key=GROQ_API_KEY,
    model_name="llama-3.3-70b-versatile"
)

def planner_agent(user_prompt):
    prompt = f"""
    Analyze this app idea:
    {user_prompt}

    Return ONLY valid JSON.

    {{
      "features": [],
      "pages": [],
      "requirements": []
    }}
    """

    response = llm.invoke(prompt)

    try:
        return json.loads(response.content)
    except:
        return {"raw": response.content}