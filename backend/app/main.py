from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from groq import Groq
from dotenv import load_dotenv

import os

# Load environment variables
load_dotenv()

app = FastAPI()

# CORS for React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Debug
print("KEY =", os.getenv("GROQ_API_KEY"))

# Groq Client
client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

# Request Schema
class Notes(BaseModel):
    text: str


@app.get("/")
def home():
    return {"message": "Backend Running 🚀"}


@app.post("/summarize")
def summarize(notes: Notes):

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": "Summarize the following notes into a concise summary, highlighting the key points and main ideas.   Make sure to capture the essence of the content while keeping it brief and informative."
                },
                {
                    "role": "user",
                    "content": notes.text
                }
            ]
        )

        return {
            "summary": response.choices[0].message.content
        }

    except Exception as e:
        return {
            "error": str(e)
        }