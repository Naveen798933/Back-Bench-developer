#!/usr/bin/env python3
"""
Train an enhanced TF-IDF (Unigram + Bigram + Stop-Word Filtered) Portfolio Chatbot Model.
Generates `chatbot_model.json` consumed by `script.js` for high-accuracy client-side inference.
"""

import json
import math
import re
from collections import Counter

STOP_WORDS = {
    "a", "am", "an", "and", "are", "as", "at", "be", "been", "being", "but",
    "by", "can", "could", "did", "do", "does", "doing", "done", "for", "from",
    "get", "give", "got", "had", "has", "have", "having", "he", "her", "here",
    "hers", "him", "his", "i", "if", "in", "into", "is", "it", "its", "just",
    "know", "let", "like", "made", "make", "may", "me", "might", "more", "most",
    "much", "must", "my", "need", "no", "not", "now", "of", "off", "on", "or",
    "our", "out", "over", "own", "please", "really", "said", "say", "see", "shall",
    "she", "should", "show", "so", "some", "such", "take", "tell", "than", "that",
    "the", "their", "them", "then", "there", "these", "they", "thing", "think",
    "this", "those", "through", "to", "too", "under", "up", "us", "use", "very",
    "want", "was", "way", "we", "were", "what", "when", "which", "while", "will",
    "with", "would", "you", "your", "yours", "yourself"
}

TRAINING_DATA = [
    {
        "intent": "greeting",
        "patterns": [
            "hi", "hello", "hey", "good morning", "good afternoon", "good evening",
            "greetings", "hi there", "hello there", "hey there", "start chat",
            "what can you do", "help me", "how does this chatbot work", "assistant capabilities"
        ],
        "response": "Hi! I'm Naveen's AI Portfolio Assistant (trained with Python TF-IDF). Ask me about his skills, internships, projects (Nexus, Nova, Sentient.js, Aegis, SEELAM GROUP, Sky-High Academy), resume, or contact details!"
    },
    {
        "intent": "about",
        "patterns": [
            "who is naveen kota", "who are you", "tell me about naveen",
            "about naveen kota", "introduce yourself", "developer bio",
            "profile summary", "background", "where from", "where live",
            "vijayawada", "india", "andhra pradesh", "self taught developer", "design philosophy"
        ],
        "response": "Naveen Kota is a Full Stack Web Developer & AI Enthusiast based in Vijayawada, India. Self-taught with 1,000+ coding hours and 25+ projects built, he focuses on clean full-stack architectures, interactive 3D/WebGL visuals, and AI-powered tools."
    },
    {
        "intent": "skills_frontend",
        "patterns": [
            "frontend skills", "frontend technologies", "front end stack", "html", "html5",
            "css", "css3", "advanced css", "javascript", "es6", "react", "reactjs",
            "tailwind", "tailwindcss", "threejs", "three js", "webgl", "3d graphics",
            "gsap", "scrolltrigger", "animations", "ui ux", "responsive design", "ui design"
        ],
        "response": "On the frontend, Naveen builds with HTML5, Advanced CSS3, Tailwind CSS, modern JavaScript (ES6+), React, Three.js / WebGL for 3D visuals, and GSAP / ScrollTrigger for smooth animations."
    },
    {
        "intent": "skills_backend",
        "patterns": [
            "backend skills", "backend technologies", "server side", "node", "nodejs",
            "python", "fastapi", "java", "spring", "spring boot", "firebase",
            "mongodb", "database", "databases", "api", "rest api", "webrtc", "crypto", "cryptography"
        ],
        "response": "On the backend, Naveen works with Node.js, Python (FastAPI), Java & Spring Boot, Firebase, MongoDB, WebRTC, and REST APIs to engineer fast, scalable applications."
    },
    {
        "intent": "skills_ai_cloud",
        "patterns": [
            "ai skills", "ai tools", "artificial intelligence", "machine learning", "ml",
            "tensorflow", "nlp", "natural language processing", "tfidf", "aws", "cloud",
            "docker", "prompt engineering", "llm", "web speech api", "speech recognition", "voice ai"
        ],
        "response": "In AI & Cloud, Naveen works with Python ML tooling, TensorFlow, NLP/TF-IDF models, LLM & prompt engineering workflows, AWS, and browser-native Web Speech APIs."
    },
    {
        "intent": "skills_overview",
        "patterns": [
            "skills", "tech stack", "tech arsenal", "technologies explored", "programming languages",
            "tools he uses", "what stack does naveen use", "full skill list", "capabilities", "expertise"
        ],
        "response": "Naveen's Tech Arsenal covers HTML5, CSS3, JavaScript, React, Three.js, GSAP, Tailwind, Node.js, Python, Java, Spring Boot, Firebase, MongoDB, AWS, and AI Tools (TensorFlow & LLM workflows)."
    },
    {
        "intent": "project_nexus",
        "patterns": [
            "nexus", "nexus ai", "ai web builder", "prompt driven platform",
            "generates ui components", "llm web builder", "tell me about nexus"
        ],
        "response": "Nexus - AI Web Builder is a prompt-driven platform built with React, Python/FastAPI, and LLM streaming that dynamically generates UI components and application logic."
    },
    {
        "intent": "project_nova",
        "patterns": [
            "nova", "nova ide", "real time ide", "collaborative ide",
            "live code syncing", "webrtc coding workspace", "tell me about nova"
        ],
        "response": "Nova - Real-Time IDE is an ultra-low latency collaboration workspace powered by Firebase, WebRTC, and JavaScript for live code syncing and video collaboration."
    },
    {
        "intent": "project_sentient",
        "patterns": [
            "sentient", "sentient js", "emotion engine", "eye tracking",
            "facial expression analysis", "webgl emotion engine", "tell me about sentient"
        ],
        "response": "Sentient.js - Emotion Engine combines Three.js WebGL and TensorFlow facial mesh analysis to adapt 3D browser environments dynamically based on real-time expressions."
    },
    {
        "intent": "project_aegis",
        "patterns": [
            "aegis", "decentralized vault", "zero knowledge vault", "zero knowledge proof",
            "cryptographic security", "asset management vault", "tell me about aegis"
        ],
        "response": "Aegis - Decentralized Vault is a Java Spring Boot and cryptography-backed asset security system using zero-knowledge proofs so sensitive payloads remain private."
    },
    {
        "intent": "project_construction",
        "patterns": [
            "construction", "construction project", "seelam", "seelam group",
            "apex constructions", "structural design", "building approvals",
            "cost estimator", "timeline estimator", "architecture website", "lrs bps"
        ],
        "response": "SEELAM GROUP (Construction Project) is a full client website for structural design and municipal approvals featuring an interactive Cost & Timeline Estimator, Dark/Light theme, category-filtered project gallery, and lightbox."
    },
    {
        "intent": "project_skyhigh",
        "patterns": [
            "sky high", "skyhigh", "sky high academy", "tuition point",
            "coaching institute", "eamcet", "jee", "neet", "rankers carousel", "demo booking"
        ],
        "response": "Sky-High Academy is a full client platform for EAMCET, JEE, and NEET coaching in Vijayawada featuring WhatsApp demo slot booking, top rankers carousel, gallery lightbox, and persistent student reviews."
    },
    {
        "intent": "projects_overview",
        "patterns": [
            "projects", "list projects", "all projects", "featured innovations", "portfolio work",
            "what has he built", "best projects", "live previews", "case studies", "demos"
        ],
        "response": "Featured Projects: 1) Nexus (AI Web Builder), 2) Nova (Real-Time IDE), 3) Sentient.js (WebGL Emotion Engine), 4) Aegis (Decentralized Vault), 5) SEELAM GROUP Construction (with Live Preview), and 6) Sky-High Academy (with Live Preview)."
    },
    {
        "intent": "experience",
        "patterns": [
            "experience", "work experience", "internships", "intern", "career", "milestones",
            "cognifyz", "cognifyz technologies", "bist", "bist technologies", "be10x",
            "workshop", "job history", "work background", "previous roles"
        ],
        "response": "Naveen's Professional Milestones: Web Developer Intern at Cognifyz Technologies (responsive front-end & performance optimization), Web Developer Intern at BIST Technologies (component refactoring & API integration), and BE10X AI Workshop Participant (prompt engineering & automation)."
    },
    {
        "intent": "achievements",
        "patterns": [
            "achievements", "stats", "statistics", "numbers", "metrics", "hours coded",
            "self taught", "open source", "continuous growth", "accomplishments", "certificates", "awards"
        ],
        "response": "Highlights & Stats: 1,000+ hours coded, 25+ projects built, 50+ technologies explored, 100% self-taught growth mindset, active open-source explorer on GitHub, and continuous learning across tech communities."
    },
    {
        "intent": "contact",
        "patterns": [
            "contact", "how to contact", "email", "mail", "gmail", "whatsapp", "phone",
            "mobile number", "call", "reach out", "linkedin", "github", "instagram", "social links"
        ],
        "response": "Contact Naveen via Email (naveenkota68@gmail.com), WhatsApp / Phone (+91 7989335769), GitHub (Naveen798933), LinkedIn (naveen-kota-595924378), or Instagram (_mr__poison_.x)."
    },
    {
        "intent": "hire",
        "patterns": [
            "hire naveen", "available for work", "availability", "freelance", "open to work",
            "open to opportunities", "internship availability", "full time role", "recruit naveen",
            "work with naveen", "collaborate", "book consultation", "available for hire"
        ],
        "response": "Naveen Kota is currently available for full-stack development roles, freelance web projects, and AI integrations! Use the 'Send via WhatsApp' or 'Send via Email' form in the Contact section to reach out directly."
    },
    {
        "intent": "resume",
        "patterns": [
            "resume", "cv", "curriculum vitae", "download resume", "view resume",
            "download cv", "pdf", "credentials"
        ],
        "response": "Click 'Download CV' in the navbar (or press Cmd/Ctrl+K -> Download Resume, or say 'Hey Naveen, open resume') to preview or download Naveen_Kota_Resume."
    },
    {
        "intent": "features",
        "patterns": [
            "features", "voice control", "hey naveen", "wake word", "command palette",
            "cmd k", "terminal", "developer console", "matrix mode", "dark mode",
            "light mode", "themes", "easter egg", "special features"
        ],
        "response": "Interactive features on this site: Continuous 'Hey Naveen' Voice Assistant with selectable voice models, Cmd/Ctrl+K Command Palette, Hacker Terminal (`help`, `whoami`, `projects`), Dark/Light theme toggle, Three.js 3D Skill Globe, and Matrix Mode!"
    }
]


def tokenize(text: str) -> list[str]:
    """Extract informative unigrams and bigrams while filtering grammar stop-words."""
    raw = re.findall(r"[a-z0-9]+", text.lower())
    filtered = [t for t in raw if t not in STOP_WORDS]
    # Preserve exact conversational phrase tokens if every word was filtered
    base = filtered if filtered else raw
    bigrams = [f"{base[i]}_{base[i + 1]}" for i in range(len(base) - 1)]
    return base + bigrams


def train() -> dict:
    docs = []
    for item in TRAINING_DATA:
        # Process each pattern independently so unrelated boundary bigrams are not formed across patterns
        tokens: list[str] = []
        for pattern in item["patterns"]:
            tokens.extend(tokenize(pattern))
        docs.append((item["intent"], item["response"], tokens))

    num_docs = len(docs)
    df = Counter()
    for _, _, tokens in docs:
        for tok in set(tokens):
            df[tok] += 1

    idf = {tok: math.log((num_docs + 1) / (count + 1)) + 1.0 for tok, count in df.items()}

    intents = []
    for intent, response, tokens in docs:
        tf = Counter(tokens)
        total = len(tokens) or 1
        vec = {tok: (count / total) * idf[tok] for tok, count in tf.items()}
        norm = math.sqrt(sum(v * v for v in vec.values())) or 1.0
        norm_vec = {tok: round(v / norm, 6) for tok, v in vec.items()}
        intents.append({
            "intent": intent,
            "response": response,
            "vector": norm_vec
        })

    return {
        "model": "tfidf-cosine-v2",
        "stopWords": sorted(STOP_WORDS),
        "idf": {k: round(v, 6) for k, v in idf.items()},
        "intents": intents
    }


if __name__ == "__main__":
    model = train()
    with open("chatbot_model.json", "w", encoding="utf-8") as f:
        json.dump(model, f, indent=2)
    print(f"Trained {len(model['intents'])} intents, {len(model['idf'])} vocabulary tokens -> chatbot_model.json")
