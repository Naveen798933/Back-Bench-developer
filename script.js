/* =========================================================================
   Naveen Kota | Ultra Premium Developer Portfolio JS
   ========================================================================= */

// --- 1. Preloader ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
            // Start Typed Animation after load
            initTyped();
        }, 800);
    }, 1500); // Minimum 1.5s loading for premium feel
    
    // Set Year
    document.getElementById('year').textContent = new Date().getFullYear();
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
    const progress = (window.scrollY / totalHeight) * 100;
    if(scrollProgress) scrollProgress.style.width = Math.min(progress, 100) + '%';
    
    // Cursor Ring Progress
    const cursorRing = document.querySelector('.cursor-ring');
    if(cursorRing) cursorRing.style.strokeDashoffset = 283 - (283 * Math.min(progress, 100) / 100);
});

// --- 4. Dark/Light Theme Toggle ---
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

themeBtn.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    body.classList.toggle('dark-theme');
    
    const icon = themeBtn.querySelector('i');
    const isLight = body.classList.contains('light-theme');
    
    if (isLight) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        if(window.mesh) window.mesh.material.color.setHex(0x333333);
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        if(window.mesh) window.mesh.material.color.setHex(0x00f2fe);
    }
});

// --- 5. Mobile Menu ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if(hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Optional mobile menu slide down CSS needs to be added for full effect
    });
}

// --- 6. Typed.js Initialization ---
function initTyped() {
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

// --- 8. Vanilla Tilt ---
VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.2,
    scale: 1.02
});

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
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playHoverSound() {
    if(audioCtx.state === 'suspended') audioCtx.resume();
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
    if (e.key.toLowerCase() === secretCode[secretPosition]) {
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

if (termInput && termOutput) {
    termInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            const cmd = this.value.trim().toLowerCase();
            this.value = '';
            
            // Print the command
            termOutput.innerHTML += `<p class="term-line"><span class="term-user">naveen@linux:~$</span> ${cmd}</p>`;
            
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
                termOutput.innerHTML += `<p class="term-line">> Command not found: ${cmd}. Type 'help' for available commands.</p>`;
            }
            
            // Auto scroll to bottom
            const terminalBody = document.getElementById('terminal-body');
            terminalBody.scrollTop = terminalBody.scrollHeight;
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

    if(closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });
    }
}

// --- 19. WebGL 3D Skill Globe ---
function initSkillGlobe() {
    const container = document.getElementById('skill-globe-container');
    if (!container || window.innerWidth < 768) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    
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

        const dotGeom = new THREE.SphereGeometry(2, 12, 12);
        const dotMat = new THREE.MeshBasicMaterial({ color: 0x4FACFE });
        const dot = new THREE.Mesh(dotGeom, dotMat);

        dot.position.x = 150 * Math.cos(theta) * Math.sin(phi);
        dot.position.y = 150 * Math.sin(theta) * Math.sin(phi);
        dot.position.z = 150 * Math.cos(phi);
        
        group.add(dot);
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

if (voiceBtn && recognitionProvider) {
    const recognition = new recognitionProvider();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    const commands = {
        'about': ['about', 'who are you', 'profile', 'story', 'me', 'bio', 'personal', 'info'],
        'skills': ['skill', 'tech', 'arsenal', 'language', 'stack', 'tool', 'expertise', 'capabilities'],
        'projects': ['project', 'work', 'innovation', 'app', 'portfolio', 'creation', 'demo', 'showcase'],
        'experience': ['experience', 'milestone', 'job', 'work history', 'intern', 'career', 'education'],
        'contact': ['contact', 'message', 'reach out', 'email', 'connect', 'hire', 'talk', 'chat'],
        'resume': ['resume', 'cv', 'download', 'pdf', 'document'],
        'matrix': ['matrix', 'hacker', 'system', 'green', 'breach', 'enter the matrix']
    };

    voiceBtn.addEventListener('click', () => {
        if (voiceBtn.classList.contains('listening')) {
            recognition.stop();
        } else {
            try {
                recognition.start();
            } catch(e) {
                console.warn("Recognition already started or error:", e);
            }
        }
    });

    recognition.onstart = () => {
        voiceBtn.classList.add('listening');
        feedback.textContent = 'Speak now...';
        feedback.classList.add('active');
        voiceGuide.classList.add('active');
        if(typeof playHoverSound === 'function') playHoverSound();
    };

    recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        transcript = transcript.toLowerCase().trim();
        
        feedback.textContent = transcript;

        if (event.results[event.results.length - 1].isFinal) {
            console.log("Final Command:", transcript);
            let found = false;

            for (const [key, aliases] of Object.entries(commands)) {
                if (aliases.some(alias => transcript.includes(alias))) {
                    executeVoiceAction(key);
                    found = true;
                    break;
                }
            }

            if (!found) {
                feedback.textContent = "Command not recognized.";
                setTimeout(() => {
                    feedback.classList.remove('active');
                    voiceGuide.classList.remove('active');
                }, 2000);
            } else {
                setTimeout(() => {
                    feedback.classList.remove('active');
                    voiceGuide.classList.remove('active');
                }, 1500);
            }
        }
    };

    recognition.onerror = () => {
        voiceBtn.classList.remove('listening');
        feedback.textContent = "Error: Check Microphone";
        setTimeout(() => feedback.classList.remove('active'), 2000);
    };

    recognition.onend = () => {
        voiceBtn.classList.remove('listening');
    };

    function executeVoiceAction(action) {
        if(typeof playHoverSound === 'function') playHoverSound();
        
        const scrollOptions = { behavior: 'smooth' };
        
        switch(action) {
            case 'about': document.getElementById('about').scrollIntoView(scrollOptions); break;
            case 'skills': document.getElementById('skills').scrollIntoView(scrollOptions); break;
            case 'projects': document.getElementById('projects').scrollIntoView(scrollOptions); break;
            case 'experience': document.getElementById('experience').scrollIntoView(scrollOptions); break;
            case 'contact': document.getElementById('contact').scrollIntoView(scrollOptions); break;
            case 'resume': document.querySelector('.resume-btn').click(); break;
            case 'matrix': activateMatrixMode(); break;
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
