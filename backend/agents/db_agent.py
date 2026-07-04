import json
from langchain_groq import ChatGroq
from config import GROQ_API_KEY
from utils.parser import parse_json

llm = ChatGroq(
    groq_api_key=GROQ_API_KEY,
    model_name="llama-3.3-70b-versatile"
)

def db_agent(plan):
    prompt = f"""
    Based on:
    {plan}

    Return ONLY valid JSON.

    {{
      "tables": [],
      "relationships": []
    }}
    """

    response = llm.invoke(prompt)
    
    try:
        return json.loads(response.content)
    except:
        return {"raw": response.content}