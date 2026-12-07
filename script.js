/* =========================================================================
   Naveen Kota | Ultra Premium Developer Portfolio JS
   ========================================================================= */

// --- 1. Preloader ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
                // Start Typed Animation after load
                initTyped();
            }, 800);
        }, 1500); // Minimum 1.5s loading for premium feel
    } else {
        initTyped();
    }

    // Set Year
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});

// --- 2. Custom Cursor ---
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

if(cursor && follower && window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        // Slight delay for follower
        setTimeout(() => {
            follower.style.left = e.clientX + 'px';
            follower.style.top = e.clientY + 'px';
        }, 80);
    });

    // Hover effect on interactables
    const interactables = document.querySelectorAll('a, button, .tilt-card, .image-hover, input, textarea');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
    });
}

// --- 3. Scroll Progress & Navbar sticky ---
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scroll-progress');

window.addEventListener('scroll', () => {
    // Navbar
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Progress Bar
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? Math.min((window.scrollY / totalHeight) * 100, 100) : 0;
    if (scrollProgress) scrollProgress.style.width = progress + '%';
    
    // Cursor Ring Progress
    const cursorRing = document.querySelector('.cursor-ring');
    if (cursorRing) cursorRing.style.strokeDashoffset = 283 - (283 * progress / 100);
});

// --- 4. Dark/Light Theme Toggle ---
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

function applyTheme(isLight) {
    body.classList.toggle('light-theme', isLight);
    body.classList.toggle('dark-theme', !isLight);
    const icon = themeBtn ? themeBtn.querySelector('i') : null;
    if (icon) {
        icon.classList.toggle('fa-sun', isLight);
        icon.classList.toggle('fa-moon', !isLight);
    }
    if (window.mesh) {
        window.mesh.material.color.setHex(isLight ? 0x333333 : 0x00f2fe);
    }
}

try {
    const savedTheme = localStorage.getItem('portfolio_theme');
    if (savedTheme === 'light') {
        applyTheme(true);
    }
} catch (e) {
    // Ignore storage access errors
}

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        const isLight = !body.classList.contains('light-theme');
        applyTheme(isLight);
        try {
            localStorage.setItem('portfolio_theme', isLight ? 'light' : 'dark');
        } catch (e) {
            // Ignore storage access errors
        }
    });
}

// --- 5. Mobile Menu ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// --- 6. Typed.js Initialization ---
function initTyped() {
    if (typeof Typed === 'undefined' || !document.getElementById('typed-text')) return;
    new Typed('#typed-text', {
        strings: [
            'I build premium digital experiences.',
            'I engineer scalable web architectures.',
            'I integrate next-gen AI tools.'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// --- 7. GSAP ScrollTrigger Animations ---
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Fade Up Elements
    gsap.utils.toArray('.reveal-up').forEach(elem => {
        gsap.from(elem, {
            scrollTrigger: {
                trigger: elem,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            y: 60,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // Fade Left Elements
    gsap.utils.toArray('.reveal-left').forEach(elem => {
        gsap.from(elem, {
            scrollTrigger: {
                trigger: elem,
                start: "top 85%",
            },
            x: -80,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out"
        });
    });

    // Fade Right Elements
    gsap.utils.toArray('.reveal-right').forEach(elem => {
        gsap.from(elem, {
            scrollTrigger: {
                trigger: elem,
                start: "top 85%",
            },
            x: 80,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out"
        });
    });

    // Counters Animation
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        ScrollTrigger.create({
            trigger: counter,
            start: "top 90%",
            onEnter: () => {
                const target = +counter.getAttribute('data-target');
                gsap.to(counter, {
                    innerHTML: target,
                    duration: 2.5,
                    snap: { innerHTML: 1 },
                    ease: "power2.out",
                    onUpdate: function() {
                        counter.innerHTML = Math.round(this.targets()[0].innerHTML);
                    }
                });
            },
            once: true
        });
    });
}

// --- 8. Vanilla Tilt ---
if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
        scale: 1.02
    });
}

// --- 9. Three.js Core WebGL Particles ---
const initThreeJS = () => {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particles Geometry
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = window.innerWidth > 768 ? 2000 : 700; // Optimize for mobile
    
    const posArray = new Float32Array(particlesCount * 3);
    for(let i = 0; i < particlesCount * 3; i++) {
        // spread particles widely
        posArray[i] = (Math.random() - 0.5) * (Math.random() * 100);
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Material
    const material = new THREE.PointsMaterial({
        size: 0.08,
        color: 0x00f2fe,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    
    // Mesh
    const particlesMesh = new THREE.Points(particlesGeometry, material);
    scene.add(particlesMesh);
    
    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (event) => {
        mouseX = event.clientX / window.innerWidth - 0.5;
        mouseY = event.clientY / window.innerHeight - 0.5;
    });

    // Animation Loop
    const clock = new THREE.Clock();

    const animate = () => {
        const elapsedTime = clock.getElapsedTime();
        requestAnimationFrame(animate);
        
        // Gentle auto rotation
        particlesMesh.rotation.y = elapsedTime * 0.05;
        particlesMesh.rotation.x = elapsedTime * 0.02;

        // Subtle mouse parallax effect
        particlesMesh.position.x += (mouseX * 5 - particlesMesh.position.x) * 0.05;
        particlesMesh.position.y += (-mouseY * 5 - particlesMesh.position.y) * 0.05;
        
        renderer.render(scene, camera);
    };
    
    animate();

    // Resize Handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
    
    // Make mesh globally available for theme toggling
    window.mesh = particlesMesh; 
};

// Initialize ThreeJS Background
if (typeof THREE !== 'undefined') {
    initThreeJS();
} else {
    // Fallback if CDN blocked
    window.addEventListener('load', initThreeJS);
}

// --- 10. Magnetic Buttons ---
const magnetics = document.querySelectorAll('.magnetic');

if(window.innerWidth > 768) {
    magnetics.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // Move item slightly towards mouse
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            // Spring back to original position
            btn.style.transform = 'translate(0px, 0px)';
        });
    });
}

// --- 11. Local Time Updates ---
function updateLocalTime() {
    const timeElement = document.getElementById('local-time');
    if (!timeElement) return;

    const now = new Date();
    // Using IST for Naveen Kota (Vijayawada, India)
    const options = { 
        timeZone: 'Asia/Kolkata', 
        hour: '2-digit', 
        minute: '2-digit', 
        hour12: true 
    };
    
    // Format: "10:30 AM IST"
    const timeString = now.toLocaleTimeString('en-US', options);
    timeElement.textContent = `${timeString} IST`;
}

// Update time immediately and then every minute
updateLocalTime();
setInterval(updateLocalTime, 60000);

// --- 12. Contact Form WhatsApp Integration ---
const contactForm = document.getElementById('contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        const whatsappNumber = "917989335769";
        // Format the message with line breaks (%0A)
        const whatsappMessage = `*New Contact Form Submission*%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Email:* ${encodeURIComponent(email)}%0A*Message:* ${encodeURIComponent(message)}`;
        
        const whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${whatsappMessage}`;
        
        window.open(whatsappURL, '_blank');
        
        // Reset the form after sending
        contactForm.reset();
    });
}

// --- 13. Ambient Glow Tracker ---
const ambientGlow = document.getElementById('ambient-glow');
if(ambientGlow && window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        requestAnimationFrame(() => {
            ambientGlow.style.left = e.clientX + 'px';
            ambientGlow.style.top = e.clientY + 'px';
        });
    });
    
    // Expand glow on interactive elements
    const interactables = document.querySelectorAll('a, button, .tilt-card');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            ambientGlow.style.width = '800px';
            ambientGlow.style.height = '800px';
            ambientGlow.style.background = 'radial-gradient(circle, rgba(79, 172, 254, 0.25) 0%, transparent 70%)';
        });
        el.addEventListener('mouseleave', () => {
            ambientGlow.style.width = '600px';
            ambientGlow.style.height = '600px';
            ambientGlow.style.background = 'radial-gradient(circle, rgba(79, 172, 254, 0.15) 0%, transparent 70%)';
        });
    });
}

// --- 14. Scroll to Top Button ---
const scrollTopBtn = document.getElementById('scroll-top');
if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// --- 15. Futuristic UI UX Sounds ---
let audioCtx = null;
let soundEnabled = true;
try {
    soundEnabled = localStorage.getItem('portfolio_sound') !== 'off';
} catch (e) {}

function playHoverSound() {
    if (!soundEnabled) return;
    try {
        if (!audioCtx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            audioCtx = new AudioCtx();
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
    } catch (e) {
        // Ignore audio errors when blocked by browser autoplay policy
    }
}

// Attach to interactables
const soundBtns = document.querySelectorAll('a, button, .tilt-card');
soundBtns.forEach(btn => {
    btn.addEventListener('mouseenter', playHoverSound);
});

// --- 16. Secret Matrix Code Easter Egg ---
let secretCode = ['m', 'a', 't', 'r', 'i', 'x'];
let secretPosition = 0;
document.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) {
        return;
    }
    if (e.key && e.key.toLowerCase() === secretCode[secretPosition]) {
        secretPosition++;
        if (secretPosition === secretCode.length) {
            activateMatrixMode();
            secretPosition = 0;
        }
    } else {
        secretPosition = 0;
    }
});

function activateMatrixMode() {
    document.body.classList.add('matrix-mode');
    if(window.mesh) {
        window.mesh.material.color.setHex(0x00ff00);
    }
    document.documentElement.style.setProperty('--neon-blue', '#00ff00');
    document.documentElement.style.setProperty('--neon-purple', '#003300');
    alert("SYSTEM BREACHED: Welcome to the Matrix.");
}

// --- 17. Developer Terminal Logic ---
const termInput = document.getElementById('terminal-input');
const termOutput = document.getElementById('term-output');

function escapeHtml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

if (termInput && termOutput) {
    termInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            const rawCmd = this.value.trim();
            const cmd = rawCmd.toLowerCase();
            const safeCmd = escapeHtml(rawCmd);
            this.value = '';
            
            // Print the command
            termOutput.innerHTML += `<p class="term-line"><span class="term-user">naveen@linux:~$</span> ${safeCmd}</p>`;
            
            // Handle commands
            if (cmd === 'help') {
                termOutput.innerHTML += `<p class="term-line">> Available commands: <span class="term-highlight">whoami, skills, projects, clear</span></p>`;
            } else if (cmd === 'whoami') {
                termOutput.innerHTML += `<p class="term-line">> Naveen Kota - Full Stack Web Developer & AI Enthusiast from India.</p>`;
            } else if (cmd === 'skills') {
                termOutput.innerHTML += `<p class="term-line">> [React, Node.js, Python, Three.js, Firebase, Java, Spring Boot, Crypto]</p>`;
            } else if (cmd === 'projects') {
                termOutput.innerHTML += `<p class="term-line">> 1. Nexus (AI Web Builder)<br>> 2. Nova (Real-Time IDE)<br>> 3. Sentient.js (Emotion Engine)<br>> 4. Aegis (Decentralized Vault)</p>`;
            } else if (cmd === 'clear') {
                termOutput.innerHTML = '';
            } else if (cmd !== '') {
                termOutput.innerHTML += `<p class="term-line">> Command not found: ${safeCmd}. Type 'help' for available commands.</p>`;
            }
            
            // Auto scroll to bottom
            const terminalBody = document.getElementById('terminal-body');
            if (terminalBody) {
                terminalBody.scrollTop = terminalBody.scrollHeight;
            }
        }
    });
}

// --- 18. Project Deep Dive Modals ---
const projectModals = [
    {
        title: "Nexus - AI Web Builder",
        img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
        desc: "Nexus fundamentally changes how we build platforms. By integrating state-of-the-art LLMs, we removed the barrier to entry for UI generation. The architecture uses React for the shadow DOM construction and Python/FastAPI for async AI stream parsing."
    },
    {
        title: "Nova - Real-Time IDE",
        img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000",
        desc: "Nova was built to simulate an ultra-low latency physical room for remote engineers. Built on Firebase Realtime DB and heavily optimized WebRTC for video handling, ensuring absolute zero desyncs during live-code mapping."
    },
    {
        title: "Sentient.js - Emotion Engine",
        img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1000",
        desc: "A pure WebGL and Three.js exploration pushed to the limit. By piping TensorFlow's facial mesh models directly into the ThreeJS animation loop, Sentient.js actively changes the virtual aesthetic based on your real-world expression."
    },
    {
        title: "Aegis - Decentralized Vault",
        img: "https://images.unsplash.com/photo-1639762681485-074b7f4ec051?auto=format&fit=crop&q=80&w=1000",
        desc: "A true zero-knowledge proof banking proxy. Implementing complex cryptography entirely in Java Spring Boot, Aegis allows for absolute verification of identity without ever transmitting the underlying data package."
    }
];

const modalOverlay = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body-content');
const closeModalBtn = document.getElementById('close-modal');

if(modalOverlay && modalBody) {
    document.querySelectorAll('.project-card .btn-primary').forEach((btn, index) => {
        if (btn.hasAttribute('data-live-url')) return;
        // Change text from Live Demo to Deep Dive for premium feel
        btn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Deep Dive';
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const data = projectModals[index];
            if(data) {
                modalBody.innerHTML = `
                    <h2 class="modal-project-title">${data.title}</h2>
                    <img src="${data.img}" class="modal-project-img" alt="${data.title}">
                    <p class="modal-project-text">${data.desc}</p>
                    <a href="https://github.com/Naveen798933" target="_blank" class="btn-glow magnetic">View Architecture Code</a>
                `;
                modalOverlay.classList.add('active');
                if(typeof playHoverSound === 'function') playHoverSound();
            }
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });
    }

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('active');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            modalOverlay.classList.remove('active');
        }
    });
}

// --- 19. WebGL 3D Skill Globe ---
function initSkillGlobe() {
    if (typeof THREE === 'undefined') return;
    const container = document.getElementById('skill-globe-container');
    if (!container || window.innerWidth < 768) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const skills = ['React', 'Node.js', 'Python', 'Three.js', 'Firebase', 'Java', 'MongoDB', 'AWS', 'TensorFlow', 'GSAP', 'Next.js', 'Docker'];
    
    skills.forEach((skill, i) => {
        const phi = Math.acos(-1 + (2 * i) / skills.length);
        const theta = Math.sqrt(skills.length * Math.PI) * phi;

        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        ctx.font = 'bold 28px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#00f2fe';
        ctx.fillText(skill, 128, 32);

        const texture = new THREE.CanvasTexture(canvas);
        const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
        const sprite = new THREE.Sprite(spriteMat);
        sprite.scale.set(90, 22.5, 1);

        sprite.position.x = 150 * Math.cos(theta) * Math.sin(phi);
        sprite.position.y = 150 * Math.sin(theta) * Math.sin(phi);
        sprite.position.z = 150 * Math.cos(phi);

        group.add(sprite);
    });

    camera.position.z = 400;

    function animate() {
        requestAnimationFrame(animate);
        group.rotation.y += 0.005;
        group.rotation.x += 0.002;
        renderer.render(scene, camera);
    }
    animate();
}
window.addEventListener('load', initSkillGlobe);

// --- 20. Advanced Voice Command System ---
const voiceBtn = document.getElementById('voice-btn');
const feedback = document.getElementById('voice-feedback');
const voiceGuide = document.getElementById('voice-guide');
const recognitionProvider = window.SpeechRecognition || window.webkitSpeechRecognition;

if (voiceBtn && !recognitionProvider) {
    voiceBtn.addEventListener('click', () => {
        if (!feedback) return;
        feedback.textContent = 'Voice control not supported in this browser.';
        feedback.classList.add('active');
        setTimeout(() => feedback.classList.remove('active'), 2500);
    });
} else if (voiceBtn && recognitionProvider) {
    const recognition = new recognitionProvider();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    const wakeBtn = document.getElementById('wake-btn');
    const wakePhrases = ['hey naveen', 'hey navin', 'hey naven', 'hey maven', 'ok naveen', 'hey portfolio', 'wake up'];
    let wakeModeEnabled = true;
    let isAwake = false;
    let isRecognizing = false;
    let lastWakeTime = 0;
    let hideTimer = null;
    let awakeTimer = null;

    if (wakeBtn) wakeBtn.classList.add('listening');

    const clearHideTimer = () => {
        if (hideTimer) {
            clearTimeout(hideTimer);
            hideTimer = null;
        }
    };

    const scheduleHide = (delay = 1500) => {
        clearHideTimer();
        hideTimer = setTimeout(() => {
            feedback?.classList.remove('active');
            voiceGuide?.classList.remove('active');
        }, delay);
    };

    const setAwakeState = (awake) => {
        isAwake = awake;
        voiceBtn.classList.toggle('listening', awake);
        if (awakeTimer) {
            clearTimeout(awakeTimer);
            awakeTimer = null;
        }
        if (awake) {
            awakeTimer = setTimeout(() => {
                setAwakeState(false);
                scheduleHide(400);
            }, 6000);
        }
    };

    const requestMicPermission = async () => {
        if (!navigator.mediaDevices?.getUserMedia) return true;
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            stream.getTracks().forEach((t) => t.stop());
            return true;
        } catch (err) {
            if (feedback) {
                feedback.textContent = 'Microphone permission denied. Please allow mic access.';
                feedback.classList.add('active');
            }
            scheduleHide(3000);
            return false;
        }
    };

    const startRecognitionSafe = () => {
        if (isRecognizing) return;
        try {
            recognition.start();
        } catch (e) {
            // Ignore if already started
        }
    };

    const commands = {
        'home': ['go home', 'home section', 'top of page'],
        'about': ['about', 'who are you', 'profile', 'story', 'bio', 'personal', 'info'],
        'stats': ['stats', 'statistics', 'numbers', 'metrics'],
        'skills': ['skill', 'tech', 'arsenal', 'language', 'stack', 'tool', 'expertise', 'capabilities'],
        'experience': ['experience', 'milestone', 'job', 'work history', 'intern', 'career', 'education'],
        'projects': ['project', 'work', 'innovation', 'app', 'portfolio', 'creation', 'demo', 'showcase'],
        'achievements': ['achievement', 'award', 'certificate', 'certification'],
        'terminal': ['terminal', 'console', 'cli'],
        'contact': ['contact', 'message', 'reach out', 'email', 'connect', 'hire', 'talk', 'chat'],
        'resume': ['resume', 'cv', 'download', 'pdf', 'document'],
        'dark': ['dark mode', 'dark theme'],
        'light': ['light mode', 'light theme'],
        'theme': ['toggle theme', 'switch theme', 'change theme'],
        'scrollDown': ['scroll down', 'page down', 'move down'],
        'scrollUp': ['scroll up', 'page up', 'move up'],
        'scrollTop': ['scroll to top', 'back to top', 'go to top'],
        'search': ['open search', 'command palette', 'search'],
        'help': ['help', 'what can you say', 'commands'],
        'stop': ['stop listening', 'cancel', 'close voice'],
        'matrix': ['matrix', 'hacker', 'system', 'green', 'breach', 'enter the matrix']
    };

    function speakResponse(text) {
        if (!('speechSynthesis' in window)) return;
        const soundIcon = document.querySelector('#sound-toggle i');
        if (soundIcon && soundIcon.classList.contains('fa-volume-xmark')) return;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.05;
        utterance.pitch = 1.0;
        window.speechSynthesis.speak(utterance);
    }

    voiceBtn.addEventListener('click', async () => {
        if (isAwake) {
            setAwakeState(false);
            if (!wakeModeEnabled) recognition.stop();
        } else {
            const allowed = await requestMicPermission();
            if (!allowed) return;
            setAwakeState(true);
            clearHideTimer();
            if (feedback) {
                feedback.textContent = 'Speak now...';
                feedback.classList.add('active');
            }
            voiceGuide?.classList.add('active');
            startRecognitionSafe();
        }
    });

    recognition.onstart = () => {
        isRecognizing = true;
        if (isAwake) {
            clearHideTimer();
            if (feedback) {
                feedback.textContent = 'Speak now...';
                feedback.classList.add('active');
            }
            voiceGuide?.classList.add('active');
            if (typeof playHoverSound === 'function') playHoverSound();
        }
    };

    recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        transcript = transcript.toLowerCase().trim();

        if (feedback && isAwake) feedback.textContent = transcript;

        // Instant wake-word detection on interim OR final results
        if (!isAwake && wakeModeEnabled && Date.now() - lastWakeTime > 2000) {
            const matchedWake = wakePhrases.find((p) => transcript.includes(p));
            if (matchedWake) {
                lastWakeTime = Date.now();
                const remainder = transcript.split(matchedWake).pop()?.trim() || '';
                if (!event.results[event.results.length - 1].isFinal || remainder.length <= 2) {
                    setAwakeState(true);
                    if (feedback) {
                        feedback.textContent = 'Listening...';
                        feedback.classList.add('active');
                    }
                    voiceGuide?.classList.add('active');
                    speakResponse("Yes, I'm listening.");
                    return;
                }
            }
        }

        if (event.results[event.results.length - 1].isFinal) {
            const lastResult = event.results[event.results.length - 1][0];
            if (typeof lastResult.confidence === 'number' && lastResult.confidence > 0 && lastResult.confidence < 0.35) {
                if (isAwake) {
                    if (feedback) feedback.textContent = "Didn't catch that. Try again.";
                    scheduleHide(1800);
                }
                return;
            }

            // If final transcript is just the wake phrase itself, keep listening for the actual command
            const matchedWakeFinal = wakePhrases.find((p) => transcript.includes(p));
            if (matchedWakeFinal) {
                const remainderFinal = transcript.split(matchedWakeFinal).pop()?.trim() || '';
                if (remainderFinal.length <= 2) {
                    return;
                }
                transcript = remainderFinal;
            }

            // Check for wake phrase if not already awake
            if (!isAwake && wakeModeEnabled) {
                const matchedWake = wakePhrases.find((p) => transcript.includes(p));
                if (!matchedWake) return;

                const remainder = transcript.split(matchedWake).pop()?.trim() || '';
                if (remainder.length > 2) {
                    transcript = remainder;
                } else {
                    setAwakeState(true);
                    if (feedback) {
                        feedback.textContent = 'Listening...';
                        feedback.classList.add('active');
                    }
                    voiceGuide?.classList.add('active');
                    speakResponse("Yes, I'm listening.");
                    return;
                }
            }

            if (!isAwake && !wakeModeEnabled) return;

            let found = false;

            // Dynamic project matching (e.g., "open construction", "show nexus")
            const projectCards = Array.from(document.querySelectorAll('.project-card'));
            const matchedProject = projectCards.find((card) => {
                const title = card.querySelector('h3')?.textContent?.toLowerCase().trim();
                return title && title.split(/\s+/).some((word) => word.length > 3 && transcript.includes(word));
            });

            if (matchedProject) {
                const title = matchedProject.querySelector('h3')?.textContent?.trim() || 'project';
                matchedProject.scrollIntoView({ behavior: 'smooth', block: 'center' });
                speakResponse(`Opening ${title}.`);
                found = true;
            } else {
                for (const [key, aliases] of Object.entries(commands)) {
                    if (aliases.some(alias => transcript.includes(alias))) {
                        executeVoiceAction(key);
                        found = true;
                        break;
                    }
                }
            }

            setAwakeState(false);
            if (!found) {
                if (feedback) feedback.textContent = "Command not recognized.";
                scheduleHide(2000);
            } else {
                scheduleHide(1500);
            }
        }
    };

    recognition.onerror = (event) => {
        isRecognizing = false;
        const err = event?.error;

        if (err === 'not-allowed' || err === 'service-not-allowed' || err === 'audio-capture') {
            wakeModeEnabled = false;
            wakeBtn?.classList.remove('listening');
            setAwakeState(false);
            if (feedback) {
                feedback.textContent = err === 'audio-capture' ? 'No microphone found.' : 'Microphone permission denied.';
                feedback.classList.add('active');
            }
            scheduleHide(2500);
            return;
        }

        if (!isAwake && (err === 'no-speech' || err === 'aborted')) {
            return;
        }

        setAwakeState(false);
        const errorMessages = {
            'no-speech': 'No speech detected.',
            'network': 'Network error. Check connection.',
            'aborted': 'Listening stopped.'
        };
        if (feedback) {
            feedback.textContent = errorMessages[err] || 'Error: Check Microphone';
            feedback.classList.add('active');
        }
        scheduleHide(2000);
    };

    recognition.onend = () => {
        isRecognizing = false;
        if (wakeModeEnabled || isAwake) {
            setTimeout(startRecognitionSafe, 300);
        }
    };

    // Start wake listener on first user interaction (browsers block mic before a gesture)
    const unlockWakeOnGesture = () => {
        if (wakeModeEnabled && !isRecognizing) {
            startRecognitionSafe();
        }
    };
    document.addEventListener('click', unlockWakeOnGesture, { once: true });
    document.addEventListener('keydown', unlockWakeOnGesture, { once: true });

    if (wakeBtn) {
        wakeBtn.addEventListener('click', async () => {
            if (!wakeModeEnabled) {
                const allowed = await requestMicPermission();
                if (!allowed) return;
            }
            wakeModeEnabled = !wakeModeEnabled;
            wakeBtn.classList.toggle('listening', wakeModeEnabled);
            if (wakeModeEnabled) {
                if (feedback) {
                    feedback.textContent = 'Wake mode ON: Say "Hey Naveen"';
                    feedback.classList.add('active');
                }
                scheduleHide(2500);
                startRecognitionSafe();
            } else {
                setAwakeState(false);
                recognition.stop();
                if (feedback) {
                    feedback.textContent = 'Wake mode OFF';
                    feedback.classList.add('active');
                }
                scheduleHide(1500);
            }
        });
    }

    function executeVoiceAction(action) {
        if (typeof playHoverSound === 'function') playHoverSound();

        const scrollOptions = { behavior: 'smooth' };
        const scrollTo = (id, msg) => {
            document.getElementById(id)?.scrollIntoView(scrollOptions);
            if (msg) speakResponse(msg);
        };

        switch (action) {
            case 'home': scrollTo('home', 'Going to home.'); break;
            case 'about': scrollTo('about', 'Opening about section.'); break;
            case 'stats': scrollTo('stats', 'Showing stats.'); break;
            case 'skills': scrollTo('skills', 'Showing skills.'); break;
            case 'experience': scrollTo('experience', 'Showing experience.'); break;
            case 'projects': scrollTo('projects', 'Showing projects.'); break;
            case 'achievements': scrollTo('achievements', 'Showing achievements.'); break;
            case 'terminal': scrollTo('terminal-section', 'Opening terminal.'); break;
            case 'contact': scrollTo('contact', 'Opening contact section.'); break;
            case 'resume':
                document.querySelector('.resume-btn')?.click();
                speakResponse('Downloading resume.');
                break;
            case 'dark':
                if (document.body.classList.contains('light-theme')) document.getElementById('theme-toggle')?.click();
                speakResponse('Dark mode enabled.');
                break;
            case 'light':
                if (!document.body.classList.contains('light-theme')) document.getElementById('theme-toggle')?.click();
                speakResponse('Light mode enabled.');
                break;
            case 'theme':
                document.getElementById('theme-toggle')?.click();
                speakResponse('Theme toggled.');
                break;
            case 'scrollDown':
                window.scrollBy({ top: window.innerHeight * 0.75, behavior: 'smooth' });
                break;
            case 'scrollUp':
                window.scrollBy({ top: -window.innerHeight * 0.75, behavior: 'smooth' });
                break;
            case 'scrollTop':
                window.scrollTo({ top: 0, behavior: 'smooth' });
                speakResponse('Scrolling to top.');
                break;
            case 'search':
                document.getElementById('cmd-palette-trigger')?.click();
                speakResponse('Opening command palette.');
                break;
            case 'help':
                voiceGuide?.classList.add('active');
                speakResponse('You can say: show skills, see projects, dark mode, scroll down, or open search.');
                break;
            case 'stop':
                recognition.stop();
                speakResponse('Voice control stopped.');
                break;
            case 'matrix':
                activateMatrixMode();
                speakResponse('Matrix mode activated.');
                break;
        }
    }
}

// --- 21. Title Mask Scroll Trigger ---
const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.section-title').forEach(title => {
    titleObserver.observe(title);
});

// --- 22. Defensive Global Error Handling ---
window.onerror = function(msg, url, lineNo, columnNo, error) {
    console.error('Handled Error: ', msg, url, lineNo);
    return false;
};

// --- 23. Project Category Filtering ---
const filterBtns = document.querySelectorAll('#project-filters .filter-btn');
const projectCards = document.querySelectorAll('.projects-grid .project-card');

if (filterBtns.length && projectCards.length) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const text = card.textContent.toLowerCase();
                let match = filter === 'all';
                if (filter === 'ai') match = text.includes('ai') || text.includes('tensorflow') || text.includes('llm');
                if (filter === 'webgl') match = text.includes('webgl') || text.includes('three.js');
                if (filter === 'fullstack') match = text.includes('firebase') || text.includes('react') || text.includes('java') || text.includes('spring');
                card.classList.toggle('is-hidden', !match);
            });
        });
    });
}

// --- 24. Command Palette (Cmd+K / Ctrl+K) ---
(function initCommandPalette() {
    const overlay = document.getElementById('cmd-palette-overlay');
    const input = document.getElementById('cmd-palette-input');
    const list = document.getElementById('cmd-palette-list');
    if (!overlay || !input || !list) return;

    const scrollToSection = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

    const projectActions = Array.from(document.querySelectorAll('.project-card')).map((card) => {
        const title = card.querySelector('h3')?.textContent?.trim() || 'Project';
        return {
            category: 'Projects',
            label: title,
            hint: 'Jump to Project',
            icon: 'fa-diagram-project',
            run: () => card.scrollIntoView({ behavior: 'smooth', block: 'center' })
        };
    });

    const actions = [
        { category: 'Navigation', label: 'Go to Home', hint: 'Section', icon: 'fa-house', run: () => scrollToSection('home') },
        { category: 'Navigation', label: 'Go to About', hint: 'Section', icon: 'fa-user', run: () => scrollToSection('about') },
        { category: 'Navigation', label: 'Go to Stats', hint: 'Section', icon: 'fa-chart-line', run: () => scrollToSection('stats') },
        { category: 'Navigation', label: 'Go to Skills', hint: 'Section', icon: 'fa-code', run: () => scrollToSection('skills') },
        { category: 'Navigation', label: 'Go to Experience', hint: 'Section', icon: 'fa-briefcase', run: () => scrollToSection('experience') },
        { category: 'Navigation', label: 'Go to Projects', hint: 'Section', icon: 'fa-rocket', run: () => scrollToSection('projects') },
        { category: 'Navigation', label: 'Go to Achievements', hint: 'Section', icon: 'fa-trophy', run: () => scrollToSection('achievements') },
        { category: 'Navigation', label: 'Go to Terminal', hint: 'Section', icon: 'fa-terminal', run: () => scrollToSection('terminal-section') },
        { category: 'Navigation', label: 'Go to Contact', hint: 'Section', icon: 'fa-envelope', run: () => scrollToSection('contact') },
        ...projectActions,
        { category: 'Actions', label: 'Toggle Dark / Light Theme', hint: 'Theme', icon: 'fa-circle-half-stroke', run: () => document.getElementById('theme-toggle')?.click() },
        { category: 'Actions', label: 'Toggle UI Sound Effects', hint: 'Audio', icon: 'fa-volume-high', run: () => document.getElementById('sound-toggle')?.click() },
        { category: 'Actions', label: 'Download Resume', hint: 'PDF', icon: 'fa-file-pdf', run: () => document.querySelector('.resume-btn')?.click() },
        { category: 'Actions', label: 'Copy Portfolio URL', hint: 'Clipboard', icon: 'fa-link', run: () => navigator.clipboard?.writeText(window.location.href) },
        { category: 'Actions', label: 'Scroll to Top', hint: 'Page', icon: 'fa-arrow-up', run: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
        { category: 'Easter Eggs', label: 'Activate Matrix Mode', hint: 'FX', icon: 'fa-terminal', run: () => activateMatrixMode() }
    ];

    let selectedIndex = 0;
    let filtered = actions;

    function renderList(query = '') {
        const q = query.trim().toLowerCase();
        filtered = actions.filter(a =>
            a.label.toLowerCase().includes(q) ||
            a.hint.toLowerCase().includes(q) ||
            a.category.toLowerCase().includes(q)
        );
        selectedIndex = 0;
        list.innerHTML = '';

        if (!filtered.length) {
            const empty = document.createElement('li');
            empty.className = 'cmd-palette-empty';
            empty.textContent = `No commands matching "${query.trim()}"`;
            list.appendChild(empty);
            return;
        }

        let lastCategory = '';
        filtered.forEach((item, idx) => {
            if (item.category !== lastCategory) {
                lastCategory = item.category;
                const cat = document.createElement('li');
                cat.className = 'cmd-palette-category';
                cat.textContent = lastCategory;
                list.appendChild(cat);
            }

            const li = document.createElement('li');
            li.className = 'cmd-palette-item' + (idx === selectedIndex ? ' selected' : '');
            li.setAttribute('role', 'option');

            const left = document.createElement('div');
            left.className = 'cmd-palette-item-left';
            const icon = document.createElement('i');
            icon.className = `fa-solid ${item.icon}`;
            const span = document.createElement('span');
            span.textContent = item.label;
            left.appendChild(icon);
            left.appendChild(span);

            const hint = document.createElement('span');
            hint.className = 'cmd-palette-hint';
            hint.textContent = item.hint;

            li.appendChild(left);
            li.appendChild(hint);
            li.addEventListener('click', () => {
                closePalette();
                item.run();
            });
            list.appendChild(li);
        });
    }

    function openPalette() {
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
        input.value = '';
        renderList('');
        setTimeout(() => input.focus(), 10);
    }

    function closePalette() {
        overlay.classList.remove('active');
        overlay.setAttribute('aria-hidden', 'true');
    }

    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (overlay.classList.contains('active')) closePalette();
            else openPalette();
        } else if (e.key === 'Escape' && overlay.classList.contains('active')) {
            closePalette();
        }
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closePalette();
    });

    input.addEventListener('input', () => renderList(input.value));

    input.addEventListener('keydown', (e) => {
        const items = list.querySelectorAll('.cmd-palette-item');
        if (!items.length) return;
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedIndex = (selectedIndex + 1) % items.length;
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedIndex = (selectedIndex - 1 + items.length) % items.length;
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (filtered[selectedIndex]) {
                closePalette();
                filtered[selectedIndex].run();
            }
            return;
        }
        items.forEach((el, i) => el.classList.toggle('selected', i === selectedIndex));
    });
})();

// --- 25. PWA Service Worker Registration ---
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {
            // Ignore registration errors in unsupported contexts
        });
    });
}

// --- 26. Toast Notifications & Email Contact Fallback ---
function showToast(message) {
    let toast = document.getElementById('portfolio-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'portfolio-toast';
        toast.style.cssText = 'position:fixed;bottom:24px;right:24px;padding:12px 20px;border-radius:12px;background:rgba(5,8,22,0.92);color:#00f2fe;border:1px solid rgba(0,242,254,0.35);font-size:0.9rem;z-index:10000;box-shadow:0 12px 30px rgba(0,0,0,0.4);opacity:0;transition:opacity 0.25s ease;';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = '1';
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.style.opacity = '0';
    }, 3000);
}

const sendEmailBtn = document.getElementById('send-email-btn');
if (sendEmailBtn && contactForm) {
    sendEmailBtn.addEventListener('click', () => {
        const name = (document.getElementById('name')?.value || '').trim();
        const email = (document.getElementById('email')?.value || '').trim();
        const message = (document.getElementById('message')?.value || '').trim();

        if (!name || !email || !message) {
            showToast('Please fill in your name, email, and message.');
            return;
        }

        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        window.location.href = `mailto:naveenkota798933@gmail.com?subject=${subject}&body=${body}`;
        showToast('Opening your email client...');
        contactForm.reset();
    });
}

// --- 27. Navbar Command Palette Trigger, Scroll-Spy & Copy UX ---
const cmdTriggerBtn = document.getElementById('cmd-palette-trigger');
if (cmdTriggerBtn) {
    cmdTriggerBtn.addEventListener('click', () => {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
    });
}

const navSectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');
if (navSectionLinks.length) {
    const sections = Array.from(navSectionLinks)
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navSectionLinks.forEach(link => {
                    link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, { rootMargin: '-40% 0px -50% 0px' });

    sections.forEach(sec => spyObserver.observe(sec));
}

document.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => {
        const value = link.getAttribute('href').replace(/^(mailto:|tel:)/, '');
        if (navigator.clipboard && value) {
            navigator.clipboard.writeText(value).then(() => {
                if (typeof showToast === 'function') {
                    showToast(`Copied ${value} to clipboard`);
                }
            }).catch(() => {});
        }
    });
});

// --- 28. Sound Toggle, Resume Preview Modal & Live GitHub Stats ---
const soundToggleBtn = document.getElementById('sound-toggle');
if (soundToggleBtn) {
    const updateSoundIcon = () => {
        const icon = soundToggleBtn.querySelector('i');
        if (icon) {
            icon.className = soundEnabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
        }
    };
    updateSoundIcon();
    soundToggleBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        updateSoundIcon();
        try {
            localStorage.setItem('portfolio_sound', soundEnabled ? 'on' : 'off');
        } catch (e) {}
        if (typeof showToast === 'function') {
            showToast(soundEnabled ? 'UI Sounds Enabled' : 'UI Sounds Muted');
        }
    });
}

const resumeModal = document.getElementById('resume-modal');
const closeResumeModalBtn = document.getElementById('close-resume-modal');
const resumeBtns = document.querySelectorAll('.resume-btn');
if (resumeModal && resumeBtns.length) {
    resumeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            resumeModal.classList.add('active');
            resumeModal.setAttribute('aria-hidden', 'false');
        });
    });
    if (closeResumeModalBtn) {
        closeResumeModalBtn.addEventListener('click', () => {
            resumeModal.classList.remove('active');
            resumeModal.setAttribute('aria-hidden', 'true');
        });
    }
    resumeModal.addEventListener('click', (e) => {
        if (e.target === resumeModal) {
            resumeModal.classList.remove('active');
            resumeModal.setAttribute('aria-hidden', 'true');
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && resumeModal.classList.contains('active')) {
            resumeModal.classList.remove('active');
            resumeModal.setAttribute('aria-hidden', 'true');
        }
    });
}

fetch('https://api.github.com/users/Naveen798933')
    .then(res => (res.ok ? res.json() : null))
    .then(data => {
        if (!data || typeof data.public_repos !== 'number') return;
        const ghStats = document.getElementById('github-live-stats');
        if (ghStats) {
            ghStats.textContent = `${data.public_repos} Public Repos • ${data.followers} Followers`;
        }
    })
    .catch(() => {});

// --- 29. Staggered Motion Graphics (GSAP) ---
if (
    typeof gsap !== 'undefined' &&
    typeof ScrollTrigger !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    const projectGrid = document.querySelector('.projects-grid');
    if (projectGrid) {
        gsap.from('.projects-grid .project-card', {
            scrollTrigger: {
                trigger: projectGrid,
                start: 'top 82%',
                once: true
            },
            y: 40,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out'
        });
    }

    const masonryGrid = document.querySelector('.masonry-grid');
    if (masonryGrid) {
        gsap.from('.masonry-grid .masonry-item', {
            scrollTrigger: {
                trigger: masonryGrid,
                start: 'top 85%',
                once: true
            },
            scale: 0.92,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: 'back.out(1.4)'
        });
    }
}

// --- 30. AI Portfolio Assistant (Local Knowledge Base) ---
(function initAIChat() {
    const toggleBtn = document.getElementById('ai-chat-toggle');
    const widget = document.getElementById('ai-chat-widget');
    const closeBtn = document.getElementById('ai-chat-close');
    const form = document.getElementById('ai-chat-form');
    const input = document.getElementById('ai-chat-input');
    const messages = document.getElementById('ai-chat-messages');
    if (!toggleBtn || !widget || !form || !input || !messages) return;

    const kb = [
        { keys: ['hi', 'hello', 'hey', 'greetings', 'help', 'what can you'], reply: 'Hi! I\'m Naveen\'s AI Portfolio Assistant. Ask me about his skills, projects (Nexus, Nova, Sentient.js, Aegis, Construction, Sky-High), experience, achievements, resume, or contact details!' },
        { keys: ['who', 'about', 'naveen', 'kota', 'location', 'vijayawada', 'india', 'bio', 'profile'], reply: 'Naveen Kota is a Full Stack Web Developer & AI Enthusiast based in Vijayawada, India. He specializes in building scalable web architectures, AI-powered tools, and interactive 3D/WebGL experiences.' },
        { keys: ['skill', 'stack', 'tech', 'language', 'framework', 'react', 'python', 'three', 'java', 'node', 'aws', 'firebase', 'mongodb', 'tensorflow'], reply: 'Naveen\'s tech stack includes: Frontend (HTML5, CSS3, JavaScript, React, Three.js/WebGL, GSAP), Backend (Node.js, Python, Java Spring Boot, Firebase, MongoDB), and Cloud/AI (AWS, TensorFlow, Web Speech API).' },
        { keys: ['nexus'], reply: 'Nexus is Naveen\'s AI Web Builder project that generates responsive, production-ready web interfaces using AI.' },
        { keys: ['nova'], reply: 'Nova is a Real-Time Collaborative IDE built by Naveen for live code editing and instant previews.' },
        { keys: ['sentient'], reply: 'Sentient.js is Naveen\'s WebGL Emotion Engine that renders reactive 3D visuals driven by real-time sentiment/emotion data.' },
        { keys: ['aegis'], reply: 'Aegis is a Zero-Knowledge Security Vault designed for client-side encrypted storage.' },
        { keys: ['construction', 'seelam', 'apex', 'estimator'], reply: 'The Construction Project (SEELAM GROUP) is a full-featured structural design & approvals site featuring an Interactive Cost & Timeline Estimator, Dark/Light mode, and a filterable Project Gallery.' },
        { keys: ['sky', 'high', 'academy'], reply: 'Sky-High Academy is an educational web platform built by Naveen—you can launch its Live Preview directly from the Projects section.' },
        { keys: ['project', 'work', 'portfolio', 'built', 'demo'], reply: 'Featured projects: 1) Nexus (AI Web Builder), 2) Nova (Real-Time IDE), 3) Sentient.js (WebGL Emotion Engine), 4) Aegis (Zero-Knowledge Vault), 5) SEELAM GROUP Construction Site, and 6) Sky-High Academy.' },
        { keys: ['experience', 'career', 'job', 'intern', 'milestone', 'education'], reply: 'You can view Naveen\'s career milestones, internships, and technical journey in the Experience section (or say "Hey Naveen, show experience").' },
        { keys: ['achievement', 'award', 'certificate', 'certification', 'stats'], reply: 'Check the Stats & Achievements sections for Naveen\'s completed projects, certifications, and technical milestones.' },
        { keys: ['contact', 'hire', 'email', 'whatsapp', 'phone', 'reach', 'linkedin', 'github', 'instagram', 'social'], reply: 'Reach Naveen via WhatsApp (+91 7989335769), Email in the Contact section, GitHub (Naveen798933), or LinkedIn (naveen-kota-595924378).' },
        { keys: ['resume', 'cv', 'pdf', 'download'], reply: 'Click the "Download CV" button in the navbar (or press Cmd/Ctrl+K -> Download Resume) to preview or download Naveen_Kota_Resume.' },
        { keys: ['voice', 'wake', 'command', 'palette', 'terminal', 'matrix', 'theme'], reply: 'This portfolio includes Voice Control (say "Hey Naveen"), a Command Palette (Cmd/Ctrl+K), an Interactive Terminal, Dark/Light Theme toggle, and Matrix Mode!' }
    ];

    let trainedModel = null;
    fetch('./chatbot_model.json')
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => { trainedModel = data; })
        .catch(() => {});

    function predictWithModel(query) {
        if (!trainedModel || !trainedModel.idf || !trainedModel.intents) return null;
        const tokens = (query.toLowerCase().match(/[a-z0-9]+/g) || []);
        if (!tokens.length) return null;

        const tf = {};
        tokens.forEach((t) => { tf[t] = (tf[t] || 0) + 1; });
        const vec = {};
        let normSq = 0;
        for (const [tok, count] of Object.entries(tf)) {
            const idf = trainedModel.idf[tok];
            if (!idf) continue;
            const w = (count / tokens.length) * idf;
            vec[tok] = w;
            normSq += w * w;
        }
        const norm = Math.sqrt(normSq);
        if (!norm) return null;

        let bestReply = null;
        let bestScore = 0;
        for (const item of trainedModel.intents) {
            let dot = 0;
            for (const [tok, w] of Object.entries(vec)) {
                if (item.vector[tok]) dot += (w / norm) * item.vector[tok];
            }
            if (dot > bestScore) {
                bestScore = dot;
                bestReply = item.response;
            }
        }
        return bestScore >= 0.12 ? bestReply : null;
    }

    function findBestReply(query) {
        const modelReply = predictWithModel(query);
        if (modelReply) return modelReply;
        const q = query.toLowerCase();
        let best = null;
        let bestScore = 0;
        for (const item of kb) {
            const score = item.keys.reduce((acc, k) => acc + (q.includes(k) ? 1 : 0), 0);
            if (score > bestScore) {
                bestScore = score;
                best = item.reply;
            }
        }
        return best || 'I\'m not sure about that specific detail, but you can ask about Naveen\'s skills, projects (Nexus, Nova, Sentient.js, Aegis), experience, resume, or contact info!';
    }

    function appendMsg(text, role) {
        const div = document.createElement('div');
        div.className = `ai-msg ${role}`;
        div.textContent = text;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }

    toggleBtn.addEventListener('click', () => {
        const active = widget.classList.toggle('active');
        widget.setAttribute('aria-hidden', active ? 'false' : 'true');
        if (active) setTimeout(() => input.focus(), 50);
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            widget.classList.remove('active');
            widget.setAttribute('aria-hidden', 'true');
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = input.value.trim();
        if (!q) return;
        appendMsg(q, 'user');
        input.value = '';

        const lower = q.toLowerCase();
        const match = kb.find(item => item.keys.some(k => lower.includes(k)));
        const reply = match
            ? match.reply
            : "I can answer questions about Naveen's skills, projects (Nexus, Nova, Sentient.js, Aegis), resume, or contact details!";
        setTimeout(() => appendMsg(reply, 'bot'), 220);
    });
})();
