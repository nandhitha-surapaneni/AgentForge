from langchain_groq import ChatGroq
from config import GROQ_API_KEY

llm = ChatGroq(
    groq_api_key=GROQ_API_KEY,
    model_name="llama-3.3-70b-versatile"
)

def frontend_code_agent(ui_plan):
    prompt = f"""
    Generate React TypeScript code.

    Based on:
    {ui_plan}

    Return ONLY code for App.tsx
    """

    response = llm.invoke(prompt)
    return response.content