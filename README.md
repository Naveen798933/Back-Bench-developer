# Naveen Kota — Developer Portfolio

Full Stack Web Developer & AI Enthusiast portfolio featuring an interactive Three.js particle field, GSAP ScrollTrigger animations, a 12-state Voice Assistant (`"Hey Naveen"`), a Python-trained TF-IDF AI Chatbot, a `Cmd/Ctrl+K` Command Palette, an Interactive Terminal, and PWA offline support.

## Architecture
- **Frontend**: `index.html`, `styles.css`, `script.js`, `src/config/projects.js`, `src/utils/dom.js`
- **AI Chatbot**: `train_chatbot.py` → `chatbot_model.json` (17 intents, 161 tokens, cosine-similarity inference)
- **PWA**: `sw.js` (`naveen-portfolio-v3`, stale-while-revalidate), `manifest.json`
- **SEO**: `robots.txt`, `sitemap.xml`, JSON-LD `Person` schema
- **Subprojects**: `projects/construction project/index.html` (`SEELAM GROUP`), `projects/sky high/index.html`

## Local Setup
Serve over `http://localhost` (required for `SpeechRecognition` and Service Worker):
```bash
npx serve .
```
To retrain the chatbot model after editing `train_chatbot.py`:
```bash
python3 train_chatbot.py
```

## Rollback
```bash
git reset --hard 9d713e7802ae778695b211d46aaed1803c2ed1c9
```
