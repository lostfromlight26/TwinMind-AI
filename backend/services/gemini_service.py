import os
import google.generativeai as genai

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


def generate_answer(question, context):

    prompt = f"""
    Answer the question using the context below.

    Context:
    {context}

    Question:
    {question}

    Give a concise and accurate answer.
    """

    response = model.generate_content(prompt)

    return response.text