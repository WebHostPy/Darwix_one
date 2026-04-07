from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
import os
import uuid
import asyncio
import edge_tts
from transformers import pipeline

app = FastAPI(title="The Empathy Engine API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

emotion_classifier = pipeline("text-classification", model="bhadresh-savani/distilbert-base-uncased-emotion", top_k=None)

@app.get("/")
async def root():
    return {"message": "The Empathy Engine API is running!", "endpoints": ["/analyze", "/audio/{filename}"]}

class TextPayload(BaseModel):
    text: str
    voice: str = "en-US-GuyNeural"

AUDIO_DIR = "generated_audio"
os.makedirs(AUDIO_DIR, exist_ok=True)

VOICE_MAP = {
    "joy": {"rate": "-5%", "pitch": "+5Hz", "volume": "+10%"},
    "sadness": {"rate": "-25%", "pitch": "-5Hz", "volume": "-10%"},
    "anger": {"rate": "-5%", "pitch": "+10Hz", "volume": "+20%"},
    "fear": {"rate": "+0%", "pitch": "+15Hz", "volume": "-10%"},
    "surprise": {"rate": "+0%", "pitch": "+10Hz", "volume": "+15%"},
    "love": {"rate": "-20%", "pitch": "+0Hz", "volume": "+0%"},
    "neutral": {"rate": "-10%", "pitch": "+0Hz", "volume": "+0%"},
}

@app.post("/analyze")
async def analyze_and_synthesize(payload: TextPayload):
    if not payload.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty.")

    results = emotion_classifier(payload.text)[0]
    top_emotion = results[0]['label']
    intensity = results[0]['score']

    params = VOICE_MAP.get(top_emotion, VOICE_MAP["neutral"])
    
    filename = f"{uuid.uuid4()}.mp3"
    filepath = os.path.join(AUDIO_DIR, filename)

    communicate = edge_tts.Communicate(
        payload.text, 
        payload.voice, 
        rate=params["rate"], 
        pitch=params["pitch"], 
        volume=params["volume"]
    )
    
    await communicate.save(filepath)

    return {
        "text": payload.text,
        "emotion": top_emotion,
        "intensity": intensity,
        "params": params,
        "audio_url": f"/audio/{filename}",
        "raw_scores": {r['label']: r['score'] for r in results}
    }

@app.get("/audio/{filename}")
async def get_audio(filename: str):
    file_path = os.path.join(AUDIO_DIR, filename)
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="Audio file not found.")
    return FileResponse(file_path)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
