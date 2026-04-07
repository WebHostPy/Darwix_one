const EMOTION_ICONS = {
    "joy": "fa-face-laugh-beam",
    "sadness": "fa-face-sad-tear",
    "anger": "fa-face-angry",
    "fear": "fa-face-frown-open",
    "surprise": "fa-face-surprise",
    "love": "fa-face-grin-hearts",
    "neutral": "fa-face-meh"
};

const EMOTION_COLORS = {
    "joy": "#f1c40f",
    "sadness": "#3498db",
    "anger": "#e74c3c",
    "fear": "#9b59b6",
    "surprise": "#2ecc71",
    "love": "#e84393",
    "neutral": "#95a5a6"
};

const textInput = document.getElementById('text-input');
const voiceSelect = document.getElementById('voice-select');
const synthesizeBtn = document.getElementById('synthesize-btn');
const idlePlaceholder = document.getElementById('idle-placeholder');
const statusDisplay = document.getElementById('status-display');
const resultDisplay = document.getElementById('result-display');
const audioPlayer = document.getElementById('audio-player');
const breakdownContainer = document.getElementById('breakdown-container');
const sentimentSummary = document.getElementById('sentiment-summary');

const emotionIcon = document.getElementById('emotion-icon');
const emotionLabel = document.getElementById('emotion-label');
const intensityFill = document.getElementById('intensity-fill');

const paramRate = document.getElementById('param-rate');
const paramPitch = document.getElementById('param-pitch');
const paramVolume = document.getElementById('param-volume');

const API_BASE = "http://localhost:8000";


textInput.addEventListener('input', () => {
    textInput.style.height = 'auto';
    textInput.style.height = textInput.scrollHeight + 'px';
});


textInput.style.height = 'auto';
textInput.style.height = textInput.scrollHeight + 'px';

synthesizeBtn.addEventListener('click', async () => {
    const text = textInput.value.trim();
    if (!text) {
        alert("Please enter some text first.");
        return;
    }


    if (idlePlaceholder) idlePlaceholder.classList.add('hidden');
    if (resultDisplay) resultDisplay.classList.add('hidden');
    if (statusDisplay) statusDisplay.classList.remove('hidden');
    synthesizeBtn.disabled = true;

    try {
        const response = await fetch(`${API_BASE}/analyze`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: text, voice: voiceSelect.value })
        });

        if (!response.ok) throw new Error(await response.text());

        const data = await response.json();

        if (statusDisplay) statusDisplay.classList.add('hidden');
        if (resultDisplay) resultDisplay.classList.remove('hidden');

        updateUINow(data);

    } catch (error) {
        console.error("Connectivity Issue:", error);
        alert("Connectivity Error: Could not reach the Engine. Please check the backend terminal.");
        if (statusDisplay) statusDisplay.classList.add('hidden');
        if (idlePlaceholder) idlePlaceholder.classList.remove('hidden');
    } finally {
        synthesizeBtn.disabled = false;
    }
});

function updateUINow(data) {
    try {
        const emotion = data.emotion;
        const intensity = (data.intensity * 100).toFixed(1);
        const color = EMOTION_COLORS[emotion] || "#fff";
        const icon = EMOTION_ICONS[emotion] || "fa-face-meh";

        if (emotionIcon) {
            emotionIcon.className = `fa-solid ${icon}`;
            emotionIcon.style.color = color;
        }
        if (emotionLabel) {
            emotionLabel.innerText = emotion.charAt(0).toUpperCase() + emotion.slice(1);
            emotionLabel.style.color = color;
        }
        if (intensityFill) {
            intensityFill.style.width = `${intensity}%`;
            intensityFill.style.background = color;
        }

        if (paramRate) paramRate.innerText = data.params.rate;
        if (paramPitch) paramPitch.innerText = data.params.pitch;
        if (paramVolume) paramVolume.innerText = data.params.volume;

        if (breakdownContainer) {
            breakdownContainer.innerHTML = '';
            const sorted = Object.entries(data.raw_scores).sort((a, b) => b[1] - a[1]);
            let summaryParts = [];
            sorted.forEach(([em, sc]) => {
                const perc = (sc * 100).toFixed(1);
                const clr = EMOTION_COLORS[em] || "#fff";
                if (parseFloat(perc) > 1) {
                    summaryParts.push(`${perc}% ${em.charAt(0).toUpperCase() + em.slice(1)}`);
                }
                const item = document.createElement('div');
                item.className = 'breakdown-item';
                item.innerHTML = `
                    <span class="breakdown-label" style="color: ${clr};">${em}</span>
                    <div class="breakdown-bar-bg"><div class="breakdown-bar-fill" style="width: ${perc}%; background: ${clr}"></div></div>
                    <span class="breakdown-value">${perc}%</span>
                `;
                breakdownContainer.appendChild(item);
            });
            if (sentimentSummary) sentimentSummary.innerText = `The Engine detected ${summaryParts.join(', ')}.`;
        }

        if (audioPlayer) {
            audioPlayer.src = `${API_BASE}${data.audio_url}`;
            audioPlayer.load();
            audioPlayer.play().catch(e => console.log("Manual play triggered."));
        }
    } catch (e) {
        console.error("UI Update Error:", e);
    }
}
