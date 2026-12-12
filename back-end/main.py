from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv
import anthropic
import os

load_dotenv()

app = FastAPI()

origens = os.getenv("ORIGENS_PERMITIDAS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origens,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = anthropic.Anthropic()


class Mensagem(BaseModel):
    role: str = Field(pattern="^(user|assistant)$")
    content: str = Field(min_length=1, max_length=2000)


class ChatRequest(BaseModel):
    mensagens: list[Mensagem] = Field(min_length=1, max_length=20)


@app.get("/")
def raiz():
    return {"status": "ok"}


@app.post("/chat")
def chat(req: ChatRequest):
    resposta = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=1024,
        messages=[m.model_dump() for m in req.mensagens],
    )
    return {"resposta": resposta.content[0].text}