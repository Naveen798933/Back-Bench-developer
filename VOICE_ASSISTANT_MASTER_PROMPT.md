# MASTER PROMPT — Automatic "Hey Naveen" Voice Assistant 3.0 & Voice Models

## Objective
Upgrade the portfolio's voice control system into a fully automatic, hands-free, Siri-inspired assistant with selectable browser voice models and a spoken English welcome greeting on page open — removing the manual wake-mode toggle step while strictly respecting browser security/privacy rules.

## Strict Requirements
1. **Zero Manual Wake-Toggle Flow**:
   - Remove the manual `#wake-btn` toggle button so `"Hey Naveen"` wake-word mode is always enabled automatically.
   - If microphone permission is already `'granted'`, initialize wake-word standby automatically on load.
   - If a browser requires a first user gesture (`'prompt'`), arm wake-word listening automatically on the user's **first interaction anywhere on the page** (`click`, `touchstart`, or `keydown`) without requiring them to find or press a separate wake button.
   - Keep `#voice-btn` strictly as a live status badge / quick-action button (and direct mic fallback if needed).
2. **Spoken English Welcome Greeting on Open**:
   - Speak once per session when the site opens (after preloader dismissal):
     > `"Welcome to my portfolio website! Just say Hey Naveen, and I will automatically guide you through everything with your voice commands."`
   - Respect `#sound-toggle` mute state.
   - If browser autoplay blocks immediate `speechSynthesis`, seamlessly speak the greeting on the user's very first interaction alongside wake-word arming.
3. **Echo & Self-Trigger Prevention**:
   - Because the welcome greeting contains the phrase `"Hey Naveen"`, keep `isSpeaking = true` with a **dynamic duration-based safety timeout** (`Math.max(4500, Math.min(18000, text.length * 95))`) plus a **`600ms` post-speech echo cooldown** (`speechCooldownUntil`) so trailing speaker audio never self-triggers wake-up.
4. **Unlimited Repeated `"Hey Naveen"` Reactivation**:
   - Automatically recover from `onend`, `no-speech`, `aborted`, silence timeouts, tab suspension (`visibilitychange`), and network reconnects (`window.online`).
   - Reset `retryCount = 0` on every `onstart` and `onresult`.
   - Use bounded exponential backoff (`300ms` → `5000ms`) for transient errors; halt retries **only** on permanent permission/device errors (`not-allowed`, `service-not-allowed`, `audio-capture`, `language-not-supported`).
   - Refresh `awakeTimer` on interim speech while `LISTENING` so active commands are never cut off mid-sentence.
   - Use word-boundary regex matching for wake phrases and command aliases (preserving plural forms `\b...s?\b` and routing `"tell me about <project>"` questions to the Python TF-IDF AI Chatbot `window.askPortfolioAI`).
5. **Selectable Voice Models (Real Browser TTS Personas)**:
   - Load all available `speechSynthesis.getVoices()` (handling async `onvoiceschanged`).
   - Prioritize high-quality English voices (Indian English `en-IN`, Natural/Neural, Google, Microsoft, Apple Enhanced) and expose a clean `<select id="voice-model-select">` + **Preview** button inside `#voice-guide`.
   - Persist chosen voice model in `localStorage` (`portfolio_voice_model`).
   - Add voice commands `"switch voice"`, `"change voice"`, `"next voice"` to cycle models hands-free.
6. **Accurate Live State UI**:
   - `#voice-btn` displays real live states:
     - `STANDBY`: subtle cyan pulsing ring (waiting automatically for `"Hey Naveen"`)
     - `LISTENING` / `WAKE_WORD_DETECTED`: bright red pulsing dot
     - `SPEAKING`: violet/purple pulsing dot
     - `PERMISSION_REQUIRED` / `ERROR`: neutral/amber dot with clear recovery tooltip
7. **Verification & Deployment**:
   - Run `node --check script.js && node --check sw.js`.
   - Run a real Node mocked-DOM runtime test covering: welcome greeting echo guard, auto-arm on first gesture, **50 consecutive `"Hey Naveen"` + command cycles**, `onend` silence recovery, `online` recovery, voice model selection & cycling, and AI Chatbot routing.
   - Cache-bust `index.html` (`?v=20`) and bump `sw.js` (`naveen-portfolio-v20`), then commit and push to `main`.
