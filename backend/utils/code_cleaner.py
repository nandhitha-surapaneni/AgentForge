def clean_code(text):
    text = text.replace("```tsx", "")
    text = text.replace("```python", "")
    text = text.replace("```sql", "")
    text = text.replace("```", "")
    return text.strip()