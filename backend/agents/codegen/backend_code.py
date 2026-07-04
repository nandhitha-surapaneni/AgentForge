from langchain_groq import ChatGroq
from config import GROQ_API_KEY

llm = ChatGroq(
    groq_api_key=GROQ_API_KEY,
    model_name="llama-3.3-70b-versatile"
)

def backend_code_agent(backend_plan):
    prompt = f"""
    Generate FastAPI backend code.

    Based on:
    {backend_plan}

    Return ONLY Python code
    """

    response = llm.invoke(prompt)
    return response.content