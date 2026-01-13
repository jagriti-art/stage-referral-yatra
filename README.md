# Stage OTT - Randeep Says Thanks
## Hackathon Demo - Referral Rewards Feature

### Quick Start

1. **Open terminal and navigate to web-app folder:**
```bash
cd /Users/jagriti/ai/project-1/hackathon-demo/web-app
```

2. **Start local server:**
```bash
python3 -m http.server 8080
```

3. **Open browser:**
```
http://localhost:8080
```

---

### Demo Controls

| Button | Action |
|--------|--------|
| + Add 1 Referral | Simulates one successful referral |
| + Add 5 Referrals | Simulates 5 referrals at once |
| 🎬 Trigger 20th Referral | Jump to milestone and show popup |
| 🔄 Reset | Start over |

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `1` | Add 1 referral |
| `5` | Add 5 referrals |
| `0` | Trigger milestone |
| `r` | Reset demo |
| `Esc` | Close popup |

---

### File Structure

```
web-app/
├── index.html      # Main HTML
├── styles.css      # All styles including popup
├── app.js          # JavaScript logic + ElevenLabs integration
├── audio/
│   └── randeep_thankyou_rohit.mp3  # Source audio (replace with ElevenLabs generated)
└── README.md       # This file
```

---

### To Add ElevenLabs Integration

1. Get your API key from [elevenlabs.io](https://elevenlabs.io)
2. Clone Randeep's voice using the source audio
3. Copy the Voice ID
4. Update `app.js`:

```javascript
const ELEVENLABS_CONFIG = {
    apiKey: 'YOUR_ACTUAL_API_KEY',
    voiceId: 'YOUR_RANDEEP_VOICE_ID',
    modelId: 'eleven_multilingual_v2'
};
```

5. The app will now generate real-time personalized audio!

---

### Features

- Beautiful mobile-first UI
- Progress tracking with milestones
- Confetti celebration effect
- Personalized message display
- Audio playback with wave animation
- Social sharing (WhatsApp, Instagram)
- Badge system
- ElevenLabs API ready

---

### For Production

Replace demo controls with actual:
- User authentication
- Real referral tracking API
- Backend video generation service
- Push notification integration
