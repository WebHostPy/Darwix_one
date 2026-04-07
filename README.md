# 🎙️ The Empathy Engine
**Humanizing AI voice through dynamic emotional modulation.**

Developed by **Darwix One**, The Empathy Engine is a high-fidelity vocal synthesis platform that bridges the "uncanny valley" by mapping perceived emotional urgency and tone from text directly to the acoustic parameters of synthesized speech.

## 🚀 Vision
The goal of this project is to move beyond monotonic, robotic TTS (Text-to-Speech) by programmatically adjusting **Rate**, **Pitch**, and **Volume** based on deep-learning sentiment analysis. 

## 🛠️ Technology Stack
- **Backend**: FastAPI (Python 3.11+)
- **Emotion Engine**: Hugging Face Transformers (`distilbert-base-uncased-emotion`)
- **TTS Core**: Microsoft Edge-TTS (High-quality Neural Voices with SSML modulation)
- **Frontend**: Vanilla HTML5, CSS3 (Glassmorphism), and JavaScript.

## ✨ Core Features
- **Granular Emotion Analysis**: Detects **Joy, Sadness, Anger, Fear, Surprise, Love, and Neutral** states.
- **Dynamic Parameter Modulation**:
    - **Speed/Rate**: Modulates vocal speed to match emotional urgency.
    - **Pitch/Tone**: Adjusts tonal height to match the speaker's emotional state.
    - **Intensity Scaling**: Returns the confidence score of the detected emotion to show how "certain" the engine is of the mood.
- **Glassmorphic UI**: A premium, state-of-the-art interface designed for a modern user experience.

## 🏁 Setup Instructions

### 1. Prerequisites
- Python 3.10 or higher.
- `pip` (Python package manager).

### 2. Backend Setup
1. Open a terminal in the `backend/` directory.
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the server:
   ```bash
   python main.py
   ```
   The backend will be live at `http://localhost:8000`.

### 3. Frontend Setup
The frontend is a static web application. No complex build step is strictly required, but you can serve it via any local server.
1. Simply open `frontend/index.html` in your browser.
2. Ensure the backend is running for the logic to work.

## 🧠 Design Choice: The Emotion-to-Voice Mapping
The Engine uses the following logic to translate emotions into vocal cues:

| Emotion | Rate (Speed) | Pitch (Tone) | Volume (Gain) |
|---------|--------------|--------------|---------------|
| **Joy** | Fast (+20%) | High (+15Hz) | Loud (+10%) |
| **Sadness**| Slow (-20%)| Deep (-10Hz) | Soft (-15%) |
| **Anger** | Faster (+30%)| Sharp (+5Hz) | Very Loud (+20%)|
| **Fear**  | Rapid (+40%) | High/Tense (+20Hz)| Tense (-5%)|
| **Surprise**| Fast (+25%)| Very High (+25Hz)| Normal (+10%)|
| **Love** | Gentle (-15%)| Soft (-5Hz) | Mellow (+0%)|

---
© 2026 Darwix One Expression Suite
