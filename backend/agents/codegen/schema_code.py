from langchain_groq import ChatGroq
from config import GROQ_API_KEY

llm = ChatGroq(
    groq_api_key=GROQ_API_KEY,
    model_name="llama-3.3-70b-versatile"
)

def schema_code_agent(db_plan):
    prompt = f"""
    Generate SQL schema.

    Based on:
    {db_plan}

    Return ONLY SQL
    """

    response = llm.invoke(prompt)
    return response.content