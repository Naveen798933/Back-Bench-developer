#!/usr/bin/env python3
"""
Train a TF-IDF + Cosine-Similarity Portfolio Chatbot Model.
Generates `chatbot_model.json` consumed by `script.js` for client-side inference.
"""

import json
import math
import re
from collections import Counter

TRAINING_DATA = [
    {
        "intent": "greeting",
        "patterns": [
            "hi", "hello", "hey", "good morning", "good evening", "who are you",
            "what can you do", "help me", "how does this chatbot work", "start"
        ],
        "response": "Hi! I'm Naveen's AI Portfolio Assistant (trained with TF-IDF). Ask me about his skills, projects (Nexus, Nova, Sentient.js, Aegis, SEELAM GROUP Construction, Sky-High Academy), experience, achievements, resume, or contact details!"
    },
    {
        "intent": "about",
        "patterns": [
            "who is naveen", "tell me about naveen kota", "about naveen", "where is naveen from",
            "where does he live", "vijayawada", "india", "introduce naveen", "his background",
            "developer profile", "bio"
        ],
        "response": "Naveen Kota is a Full Stack Web Developer & AI Enthusiast based in Vijayawada, India. He specializes in scalable web architectures, AI-powered applications, and interactive 3D/WebGL experiences."
    },
    {
        "intent": "skills_frontend",
        "patterns": [
            "frontend skills", "what frontend tech does he know", "react", "javascript", "html", "css",
            "threejs", "webgl", "gsap", "ui ux", "animations", "3d web"
        ],
        "response": "On the frontend, Naveen builds with HTML5, CSS3, modern JavaScript (ES6+), React, Three.js / WebGL for 3D visuals, and GSAP for smooth scroll & motion animations."
    },
    {
        "intent": "skills_backend",
        "patterns": [
            "backend skills", "server side", "node", "nodejs", "python", "java", "spring boot",
            "database", "mongodb", "firebase", "api", "rest api"
        ],
        "response": "On the backend, Naveen works with Node.js, Python, Java Spring Boot, Firebase, and MongoDB to design fast, scalable APIs and real-time systems."
    },
    {
        "intent": "skills_ai_cloud",
        "patterns": [
            "ai skills", "machine learning", "tensorflow", "aws", "cloud", "artificial intelligence",
            "speech recognition", "voice ai", "nlp"
        ],
        "response": "In AI & Cloud, Naveen uses TensorFlow, Python, AWS, and browser-native Web Speech APIs for intelligent, interactive applications."
    },
    {
        "intent": "project_nexus",
        "patterns": [
            "tell me about nexus", "what is nexus", "ai web builder", "nexus project"
        ],
        "response": "Nexus is Naveen's AI Web Builder project that generates responsive, production-ready web interfaces using AI."
    },
    {
        "intent": "project_nova",
        "patterns": [
            "tell me about nova", "what is nova", "real time ide", "collaborative ide", "nova project"
        ],
        "response": "Nova is a Real-Time Collaborative IDE built by Naveen for live code editing and instant previews."
    },
    {
        "intent": "project_sentient",
        "patterns": [
            "tell me about sentient", "sentient js", "webgl emotion engine", "emotion engine"
        ],
        "response": "Sentient.js is Naveen's WebGL Emotion Engine that renders reactive 3D visuals driven by real-time sentiment and emotion data."
    },
    {
        "intent": "project_aegis",
        "patterns": [
            "tell me about aegis", "what is aegis", "zero knowledge vault", "security vault"
        ],
        "response": "Aegis is a Zero-Knowledge Security Vault designed for client-side encrypted storage."
    },
    {
        "intent": "project_construction",
        "patterns": [
            "construction project", "seelam group", "apex constructions", "cost estimator",
            "structural design", "approvals website"
        ],
        "response": "The Construction Project (SEELAM GROUP) is a structural design & approvals site featuring an Interactive Cost & Timeline Estimator, Dark/Light mode, and a filterable Project Gallery."
    },
    {
        "intent": "project_skyhigh",
        "patterns": [
            "sky high", "sky-high academy", "academy project", "education website"
        ],
        "response": "Sky-High Academy is an educational web platform built by Naveen—you can launch its Live Preview directly from the Projects section."
    },
    {
        "intent": "projects_overview",
        "patterns": [
            "what projects has he built", "show projects", "list all projects", "portfolio work",
            "best projects", "demos"
        ],
        "response": "Featured projects: 1) Nexus (AI Web Builder), 2) Nova (Real-Time IDE), 3) Sentient.js (WebGL Emotion Engine), 4) Aegis (Zero-Knowledge Vault), 5) SEELAM GROUP Construction Site, and 6) Sky-High Academy."
    },
    {
        "intent": "experience",
        "patterns": [
            "work experience", "career", "internships", "job history", "milestones", "education"
        ],
        "response": "You can view Naveen's career milestones, internships, and technical journey in the Experience section (or say 'Hey Naveen, show experience')."
    },
    {
        "intent": "achievements",
        "patterns": [
            "achievements", "awards", "certifications", "certificates", "stats", "accomplishments"
        ],
        "response": "Check the Stats & Achievements sections for Naveen's completed projects, certifications, and technical milestones."
    },
    {
        "intent": "contact",
        "patterns": [
            "how to contact naveen", "hire naveen", "email", "whatsapp", "phone number",
            "linkedin", "github", "instagram", "social media", "reach out"
        ],
        "response": "Reach Naveen via WhatsApp (+91 7989335769), Email in the Contact section, GitHub (Naveen798933), or LinkedIn (naveen-kota-595924378)."
    },
    {
        "intent": "resume",
        "patterns": [
            "resume", "cv", "download resume", "pdf", "view cv"
        ],
        "response": "Click the 'Download CV' button in the navbar (or press Cmd/Ctrl+K -> Download Resume) to preview or download Naveen_Kota_Resume."
    },
    {
        "intent": "features",
        "patterns": [
            "voice control", "hey naveen", "command palette", "terminal", "matrix mode",
            "dark mode", "light mode", "special features"
        ],
        "response": "This portfolio includes Voice Control (say 'Hey Naveen'), a Command Palette (Cmd/Ctrl+K), an Interactive Terminal, Dark/Light Theme toggle, and Matrix Mode!"
    }
]


def tokenize(text: str) -> list[str]:
    return re.findall(r"[a-z0-9]+", text.lower())


def train() -> dict:
    docs = []
    for item in TRAINING_DATA:
        combined = " ".join(item["patterns"])
        tokens = tokenize(combined)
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
        "model": "tfidf-cosine-v1",
        "idf": {k: round(v, 6) for k, v in idf.items()},
        "intents": intents
    }


if __name__ == "__main__":
    model = train()
    with open("chatbot_model.json", "w", encoding="utf-8") as f:
        json.dump(model, f, indent=2)
    print(f"Trained {len(model['intents'])} intents, {len(model['idf'])} vocabulary tokens -> chatbot_model.json")
