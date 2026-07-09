from groq import Groq
from app.config import GROQ_API_KEY

client = Groq(api_key=GROQ_API_KEY)


def extract_interaction(message: str):

    prompt = f"""
You are an AI assistant for a Healthcare CRM.

Extract the following information from the interaction.

Return ONLY valid JSON.

Fields:

doctor
hospital
speciality
products
discussion
follow_up
next_visit

Interaction:

{message}
"""

    response = client.chat.completions.create(
       model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0
    )

    return response.choices[0].message.content