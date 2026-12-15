/* =========================================================================
   Naveen Kota | Ultra Premium Developer Portfolio JS
   ========================================================================= */

// --- 1. Preloader ---
let playHeroEntrance = () => {};
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            playHeroEntrance();
            window.__triggerVoiceWelcome?.();
            setTimeout(() => {
                preloader.style.display = 'none';
                // Start Typed Animation after load
                initTyped();
            }, 800);
        }, 1500); // Minimum 1.5s loading for premium feel
    } else {
        playHeroEntrance();
        window.__triggerVoiceWelcome?.();
        initTyped();
    }

    // Set Year
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});

// --- 2. Custom Cursor (GPU-composited, zero setTimeout storms) ---
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (cursor && follower && finePointer) {
    let targetX = -100, targetY = -100;
    let curX = -100, curY = -100;
    let cursorRaf = null;

    const updateCursor = () => {
        curX += (targetX - curX) * 0.22;
        curY += (targetY - curY) * 0.22;
        cursor.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
        follower.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
        if (Math.abs(targetX - curX) > 0.2 || Math.abs(targetY - curY) > 0.2) {
            cursorRaf = requestAnimationFrame(updateCursor);
        } else {
            cursorRaf = null;
        }
    };

    document.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!cursorRaf) cursorRaf = requestAnimationFrame(updateCursor);
    }, { passive: true });

    const interactables = document.querySelectorAll('a, button, .tilt-card, .image-hover, input, textarea');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
    });
}

// --- 3. Scroll Progress & Navbar sticky (passive + rAF + cached scrollHeight) ---
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scroll-progress');
const cursorRing = document.querySelector('.cursor-ring');
let cachedMaxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
let scrollTicking = false;

const refreshMaxScroll = () => {
    cachedMaxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
};
window.addEventListener('resize', refreshMaxScroll, { passive: true });
window.addEventListener('load', refreshMaxScroll);

window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        const y = window.scrollY;
        if (navbar) navbar.classList.toggle('scrolled', y > 50);
        const progress = Math.min((y / cachedMaxScroll) * 100, 100);
        if (scrollProgress) scrollProgress.style.width = progress + '%';
        if (cursorRing) cursorRing.style.strokeDashoffset = 283 - (283 * progress / 100);
        scrollTicking = false;
    });
}, { passive: true });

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

// --- 7. GSAP ScrollTrigger Animations (Unified & Conflict-Free) ---
const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Counters Animation (always update target values; animate only when motion allowed)
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        if (prefersReducedMotion) {
            counter.textContent = target;
            return;
        }
        ScrollTrigger.create({
            trigger: counter,
            start: 'top 90%',
            onEnter: () => {
                const state = { val: 0 };
                gsap.to(state, {
                    val: target,
                    duration: 2,
                    ease: 'power2.out',
                    onUpdate: () => {
                        counter.textContent = Math.round(state.val);
                    }
                });
            },
            once: true
        });
    });

    if (!prefersReducedMotion) {
        document.documentElement.classList.add('gsap-ready');

        // Split Hero Title into Masked Characters for Text-Reveal Animation
        const heroTitleEl = document.querySelector('.hero .hero-title');
        if (heroTitleEl && !heroTitleEl.dataset.split) {
            const rawText = heroTitleEl.textContent.trim();
            heroTitleEl.dataset.split = 'true';
            heroTitleEl.setAttribute('aria-label', rawText);
            heroTitleEl.textContent = '';
            Array.from(rawText).forEach((ch) => {
                if (ch === ' ') {
                    const sp = document.createElement('span');
                    sp.className = 'char-space';
                    sp.setAttribute('aria-hidden', 'true');
                    sp.textContent = '\u00A0';
                    heroTitleEl.appendChild(sp);
                } else {
                    const wrap = document.createElement('span');
                    wrap.className = 'char-wrap';
                    wrap.setAttribute('aria-hidden', 'true');
                    const inner = document.createElement('span');
                    inner.className = 'char';
                    inner.textContent = ch;
                    wrap.appendChild(inner);
                    heroTitleEl.appendChild(wrap);
                }
            });
        }

        // Orchestrated Navbar + Hero Entrance Timeline
        let heroPlayed = false;
        playHeroEntrance = () => {
            if (heroPlayed) return;
            heroPlayed = true;

            const heroChars = document.querySelectorAll('.hero .hero-title .char');
            const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } });
            heroTl
                .from('#navbar .logo, #navbar .nav-links li, #navbar .nav-actions > *', {
                    y: -18,
                    opacity: 0,
                    duration: 0.55,
                    stagger: 0.05
                })
                .from('.hero .status-badge', { y: 20, opacity: 0, duration: 0.45 }, '-=0.3');

            if (heroChars.length) {
                heroTl.from(heroChars, {
                    yPercent: 115,
                    rotate: 6,
                    opacity: 0,
                    duration: 0.72,
                    stagger: 0.04,
                    ease: 'power4.out'
                }, '-=0.3');
            } else {
                heroTl.from('.hero .hero-title', { y: 36, opacity: 0, duration: 0.8 }, '-=0.35');
            }

            heroTl
                .from('.hero .hero-subtitle', { y: 24, opacity: 0, duration: 0.6 }, '-=0.45')
                .from('.hero .hero-description', { y: 20, opacity: 0, duration: 0.55 }, '-=0.4')
                .from('.hero .hero-buttons > *', { y: 18, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.35')
                .from('.hero .scroll-indicator', { y: 12, opacity: 0, duration: 0.5 }, '-=0.3')
                .from('.tech-marquee-wrapper', { opacity: 0, y: 16, duration: 0.6 }, '-=0.4');
        };

        // Fallback if preloader isn't present or load event is delayed
        setTimeout(() => {
            const preloader = document.getElementById('preloader');
            if (!preloader || preloader.style.display === 'none') {
                playHeroEntrance();
            }
        }, 2500);

        // Hero Scroll Parallax
        const heroSection = document.querySelector('#home.hero');
        if (heroSection) {
            gsap.to('#home .hero-content', {
                y: -70,
                opacity: 0.15,
                ease: 'none',
                scrollTrigger: {
                    trigger: heroSection,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                }
            });
            gsap.to('#home .scroll-indicator', {
                opacity: 0,
                y: 20,
                ease: 'none',
                scrollTrigger: {
                    trigger: heroSection,
                    start: '10% top',
                    end: '45% top',
                    scrub: true
                }
            });
        }

        // Generic Scroll Reveals (excluding elements with dedicated staggered timelines)
        gsap.utils.toArray('.reveal-up:not(.project-card):not(.masonry-grid):not(.terminal-window):not(.skills-grid)').forEach(elem => {
            gsap.from(elem, {
                scrollTrigger: {
                    trigger: elem,
                    start: 'top 86%',
                    once: true
                },
                y: 44,
                opacity: 0,
                duration: 0.85,
                ease: 'power3.out',
                clearProps: 'transform,opacity'
            });
        });

        gsap.utils.toArray('.reveal-left').forEach(elem => {
            gsap.from(elem, {
                scrollTrigger: {
                    trigger: elem,
                    start: 'top 85%',
                    once: true
                },
                x: -60,
                opacity: 0,
                duration: 0.95,
                ease: 'power3.out',
                clearProps: 'transform,opacity'
            });
        });

        gsap.utils.toArray('.reveal-right').forEach(elem => {
            gsap.from(elem, {
                scrollTrigger: {
                    trigger: elem,
                    start: 'top 85%',
                    once: true
                },
                x: 60,
                opacity: 0,
                duration: 0.95,
                ease: 'power3.out',
                clearProps: 'transform,opacity'
            });
        });

        // About Info Grid Stagger
        const infoGrid = document.querySelector('#about .info-grid');
        if (infoGrid) {
            gsap.from('#about .info-item', {
                scrollTrigger: {
                    trigger: infoGrid,
                    start: 'top 88%',
                    once: true
                },
                y: 20,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: 'power2.out',
                clearProps: 'transform,opacity'
            });
        }

        // Stats Cards Stagger
        const statsSection = document.querySelector('#stats');
        if (statsSection) {
            gsap.from('#stats .stat-card', {
                scrollTrigger: {
                    trigger: statsSection,
                    start: 'top 84%',
                    once: true
                },
                y: 32,
                scale: 0.94,
                opacity: 0,
                duration: 0.7,
                stagger: 0.1,
                ease: 'back.out(1.4)',
                clearProps: 'transform,opacity'
            });
        }

        // Skills Cards Stagger + Auto-Filling Progress Bars on Scroll
        const skillsGrid = document.querySelector('.skills-grid');
        if (skillsGrid) {
            gsap.from('.skills-grid .skill-card', {
                scrollTrigger: {
                    trigger: skillsGrid,
                    start: 'top 84%',
                    once: true
                },
                y: 30,
                opacity: 0,
                duration: 0.65,
                stagger: 0.07,
                ease: 'power3.out',
                clearProps: 'transform,opacity'
            });

            gsap.to('.skills-grid .skill-level', {
                scrollTrigger: {
                    trigger: skillsGrid,
                    start: 'top 80%',
                    once: true
                },
                scaleX: 1,
                duration: 1.1,
                stagger: 0.08,
                ease: 'power3.out'
            });
        }

        // Experience Timeline Scrub Progress Line + Dot Pop-In
        const timeline = document.querySelector('#experience .timeline');
        if (timeline) {
            gsap.fromTo(
                timeline,
                { '--timeline-progress': 0 },
                {
                    '--timeline-progress': 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: timeline,
                        start: 'top 78%',
                        end: 'bottom 70%',
                        scrub: 0.4
                    }
                }
            );

            gsap.utils.toArray('#experience .timeline-dot').forEach(dot => {
                gsap.from(dot, {
                    scrollTrigger: {
                        trigger: dot,
                        start: 'top 84%',
                        once: true
                    },
                    scale: 0,
                    opacity: 0,
                    duration: 0.5,
                    ease: 'back.out(2.2)',
                    clearProps: 'transform,opacity'
                });
            });
        }

        // Refresh ScrollTrigger positions once all assets & fonts settle
        window.addEventListener('load', () => ScrollTrigger.refresh());
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => ScrollTrigger.refresh());
        }
    }
}

// --- 8. Vanilla Tilt (Device-Aware & Layered 3D Refinements) ---
const canHoverFine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (typeof VanillaTilt !== 'undefined' && canHoverFine && !prefersReducedMotion) {
    const largeTiltCards = document.querySelectorAll('.project-card.tilt-card, .contact-card.tilt-card');
    if (largeTiltCards.length) {
        VanillaTilt.init(largeTiltCards, {
            max: 6,
            speed: 450,
            perspective: 1100,
            glare: true,
            'max-glare': 0.12,
            scale: 1.015,
            gyroscope: false
        });
    }

    const compactTiltCards = document.querySelectorAll('.skill-card.tilt-card');
    if (compactTiltCards.length) {
        VanillaTilt.init(compactTiltCards, {
            max: 12,
            speed: 400,
            perspective: 900,
            glare: true,
            'max-glare': 0.18,
            scale: 1.03,
            gyroscope: false
        });
    }
}

// --- 9. Three.js Core WebGL Particles ---
const initThreeJS = () => {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    // Renderer (optimized for smooth 60fps on laptops & mobile)
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    // Particles Geometry
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = window.innerWidth > 768 ? 900 : 350;
    
    const posArray = new Float32Array(particlesCount * 3);
    for(let i = 0; i < particlesCount * 3; i++) {
        // spread particles widely
        posArray[i] = (Math.random() - 0.5) * (Math.random() * 100);
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Material
    const material = new THREE.PointsMaterial({
        size: 0.11,
        color: 0x00f2fe,
        transparent: true,
        opacity: 0.85,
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

    // Animation Loop (visibility-aware & reduced-motion friendly)
    const clock = new THREE.Clock();
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;

    const animate = () => {
        if (document.hidden) {
            rafId = null;
            return;
        }
        const elapsedTime = clock.getElapsedTime();
        if (!reduceMotion) {
            rafId = requestAnimationFrame(animate);
            particlesMesh.rotation.y = elapsedTime * 0.09;
            particlesMesh.rotation.x = Math.sin(elapsedTime * 0.25) * 0.12 + elapsedTime * 0.025;
            particlesMesh.position.x += (mouseX * 7 - particlesMesh.position.x) * 0.06;
            particlesMesh.position.y += (-mouseY * 7 - particlesMesh.position.y) * 0.06;
            const pulse = 1 + Math.sin(elapsedTime * 0.9) * 0.04;
            particlesMesh.scale.set(pulse, pulse, pulse);
            const scrollNorm = Math.min(window.scrollY / cachedMaxScroll, 1);
            const targetZ = 30 - scrollNorm * 8;
            camera.position.z += (targetZ - camera.position.z) * 0.05;
        }
        renderer.render(scene, camera);
    };

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !reduceMotion && rafId === null) {
            animate();
        }
    });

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

if (canHoverFine && !prefersReducedMotion) {
    magnetics.forEach(btn => {
        if (typeof gsap !== 'undefined') {
            const xTo = gsap.quickTo(btn, 'x', { duration: 0.45, ease: 'elastic.out(1, 0.45)' });
            const yTo = gsap.quickTo(btn, 'y', { duration: 0.45, ease: 'elastic.out(1, 0.45)' });

            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                xTo(x * 0.28);
                yTo(y * 0.28);
            });

            btn.addEventListener('mouseleave', () => {
                xTo(0);
                yTo(0);
            });
        } else {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.28}px, ${y * 0.28}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0px, 0px)';
            });
        }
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

// --- 13. Ambient Glow Tracker (GPU-composited translate3d, zero layout thrash) ---
const ambientGlow = document.getElementById('ambient-glow');
if (ambientGlow && finePointer && !prefersReducedMotion) {
    let gx = window.innerWidth / 2;
    let gy = window.innerHeight / 2;
    let glowScale = 1;
    let glowRaf = null;

    const drawGlow = () => {
        ambientGlow.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%) scale(${glowScale})`;
        glowRaf = null;
    };

    document.addEventListener('mousemove', (e) => {
        gx = e.clientX;
        gy = e.clientY;
        if (!glowRaf) glowRaf = requestAnimationFrame(drawGlow);
    }, { passive: true });

    const interactables = document.querySelectorAll('a, button, .tilt-card');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            glowScale = 1.28;
            ambientGlow.style.opacity = '1';
            if (!glowRaf) glowRaf = requestAnimationFrame(drawGlow);
        });
        el.addEventListener('mouseleave', () => {
            glowScale = 1;
            ambientGlow.style.opacity = '0.85';
            if (!glowRaf) glowRaf = requestAnimationFrame(drawGlow);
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
    if (typeof showToast === 'function') showToast("SYSTEM BREACHED: Welcome to the Matrix.");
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
    const termCommands = ['help', 'whoami', 'skills', 'projects', 'contact', 'resume', 'theme', 'voice', 'date', 'clear'];
    const termHistory = [];
    let historyIdx = -1;

    termInput.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowUp') {
            if (!termHistory.length) return;
            e.preventDefault();
            historyIdx = historyIdx === -1 ? termHistory.length - 1 : Math.max(0, historyIdx - 1);
            this.value = termHistory[historyIdx];
            return;
        }
        if (e.key === 'ArrowDown') {
            if (!termHistory.length || historyIdx === -1) return;
            e.preventDefault();
            historyIdx = historyIdx < termHistory.length - 1 ? historyIdx + 1 : -1;
            this.value = historyIdx === -1 ? '' : termHistory[historyIdx];
            return;
        }
        if (e.key === 'Tab') {
            e.preventDefault();
            const partial = this.value.trim().toLowerCase();
            if (!partial) return;
            const match = termCommands.find((c) => c.startsWith(partial));
            if (match) this.value = match;
            return;
        }
        if (e.key === 'Enter') {
            const rawCmd = this.value.trim();
            const cmd = rawCmd.toLowerCase();
            const safeCmd = escapeHtml(rawCmd);
            if (rawCmd) {
                termHistory.push(rawCmd);
                historyIdx = -1;
            }
            this.value = '';

            // Print the command
            termOutput.innerHTML += `<p class="term-line"><span class="term-user">naveen@linux:~$</span> ${safeCmd}</p>`;

            // Handle commands
            if (cmd === 'help') {
                termOutput.innerHTML += `<p class="term-line">> Available commands: <span class="term-highlight">${termCommands.join(', ')}</span></p>`;
            } else if (cmd === 'whoami') {
                termOutput.innerHTML += `<p class="term-line">> Naveen Kota - Full Stack Web Developer & AI Enthusiast from India.</p>`;
            } else if (cmd === 'skills') {
                termOutput.innerHTML += `<p class="term-line">> [React, Node.js, Python, Three.js, Firebase, Java, Spring Boot, Crypto]</p>`;
            } else if (cmd === 'projects') {
                termOutput.innerHTML += `<p class="term-line">> 1. Nexus (AI Web Builder)<br>> 2. Nova (Real-Time IDE)<br>> 3. Sentient.js (Emotion Engine)<br>> 4. Aegis (Decentralized Vault)</p>`;
            } else if (cmd === 'contact') {
                termOutput.innerHTML += `<p class="term-line">> Email: naveenkota68@gmail.com | WhatsApp: +91 7989335769</p>`;
            } else if (cmd === 'resume') {
                document.querySelector('.resume-btn')?.click();
                termOutput.innerHTML += `<p class="term-line">> Opening Resume preview...</p>`;
            } else if (cmd === 'theme') {
                document.getElementById('theme-toggle')?.click();
                termOutput.innerHTML += `<p class="term-line">> Toggled color theme.</p>`;
            } else if (cmd === 'voice') {
                document.getElementById('voice-btn')?.click();
                termOutput.innerHTML += `<p class="term-line">> Triggered voice control.</p>`;
            } else if (cmd === 'date') {
                termOutput.innerHTML += `<p class="term-line">> ${escapeHtml(new Date().toLocaleString())}</p>`;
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
    let lastProjectFocus = null;
    const closeProjectModal = () => {
        modalOverlay.classList.remove('active');
        modalOverlay.setAttribute('aria-hidden', 'true');
        lastProjectFocus?.focus?.();
    };

    document.querySelectorAll('.project-card .btn-primary').forEach((btn, index) => {
        if (btn.hasAttribute('data-live-url')) return;
        // Change text from Live Demo to Deep Dive for premium feel
        btn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Deep Dive';
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const data = projectModals[index];
            if(data) {
                lastProjectFocus = document.activeElement;
                modalBody.innerHTML = `
                    <h2 class="modal-project-title">${data.title}</h2>
                    <img src="${data.img}" class="modal-project-img" alt="${data.title}" loading="lazy">
                    <p class="modal-project-text">${data.desc}</p>
                    <a href="https://github.com/Naveen798933" target="_blank" rel="noopener noreferrer" class="btn-glow magnetic">View Architecture Code</a>
                `;
                modalOverlay.classList.add('active');
                modalOverlay.setAttribute('aria-hidden', 'false');
                closeModalBtn?.focus?.();
                if(typeof playHoverSound === 'function') playHoverSound();
            }
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeProjectModal);
    }

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeProjectModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeProjectModal();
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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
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

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;
    let inView = true;

    function animate() {
        if (document.hidden || !inView) {
            rafId = null;
            return;
        }
        if (!reduceMotion) {
            rafId = requestAnimationFrame(animate);
            group.rotation.y += 0.005;
            group.rotation.x += 0.002;
        }
        renderer.render(scene, camera);
    }

    if ('IntersectionObserver' in window) {
        const globeObserver = new IntersectionObserver((entries) => {
            inView = entries[0]?.isIntersecting ?? true;
            if (inView && !document.hidden && !reduceMotion && rafId === null) {
                animate();
            }
        }, { threshold: 0.05 });
        globeObserver.observe(container);
    }

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && inView && !reduceMotion && rafId === null) {
            animate();
        }
    });

    animate();
}
window.addEventListener('load', initSkillGlobe);

// --- 20. Automatic "Hey Naveen" Voice Assistant 3.0 (Auto-Wake, Voice Models & Welcome) ---
(function initVoiceAssistant() {
    const voiceBtn = document.getElementById('voice-btn');
    const feedback = document.getElementById('voice-feedback');
    const voiceGuide = document.getElementById('voice-guide');
    const autoStatusEl = document.getElementById('voice-auto-status');
    const voiceSelect = document.getElementById('voice-model-select');
    const voicePreviewBtn = document.getElementById('voice-preview-btn');
    const RecognitionProvider = window.SpeechRecognition || window.webkitSpeechRecognition;

    const WELCOME_MESSAGE = "Welcome to my portfolio website! Just say Hey Naveen, and I will automatically guide you through everything with your voice commands.";

    const STATES = {
        INITIALIZING: 'INITIALIZING',
        PERMISSION_REQUIRED: 'PERMISSION_REQUIRED',
        STANDBY: 'STANDBY',
        WAKE_WORD_DETECTED: 'WAKE_WORD_DETECTED',
        LISTENING: 'LISTENING',
        PROCESSING: 'PROCESSING',
        EXECUTING: 'EXECUTING',
        SPEAKING: 'SPEAKING',
        RECOVERING: 'RECOVERING',
        SUSPENDED: 'SUSPENDED',
        ERROR: 'ERROR'
    };

    const WAKE_PHRASES = [
        'hey naveen', 'hey navin', 'hey naven', 'hey maven', 'hey navine',
        'hey novine', 'hey naveed', 'hey nameen', 'hey navene', 'hey naveena',
        'hay naveen', 'hi naveen', 'he naveen', 'hello naveen', 'yo naveen',
        'a naveen', 'ok naveen', 'okay naveen', 'hey portfolio', 'naveen wake up', 'wake up'
    ];
    const FUZZY_WAKE_RE = /\b(?:hey|hay|hi|he|hello|ok|okay|yo|a)\s+na[vwb][eiaouy]*[nm]a?\b/i;

    // --- Voice Model Manager (Real Browser TTS Voices) ---
    let availableVoices = [];
    let selectedModelKey = 'auto';
    try {
        selectedModelKey = localStorage.getItem('portfolio_voice_model') || 'auto';
    } catch (e) {}

    function scoreVoice(v) {
        const name = (v.name || '').toLowerCase();
        const lang = (v.lang || '').toLowerCase();
        let s = 0;
        if (lang === 'en-in') s += 50;
        else if (lang.startsWith('en-')) s += 30;
        else return -1;
        if (name.includes('natural') || name.includes('neural') || name.includes('enhanced')) s += 40;
        if (name.includes('google') || name.includes('samantha') || name.includes('daniel') || name.includes('rishi') || name.includes('veena') || name.includes('neerja') || name.includes('prabhat')) s += 25;
        if (v.localService) s += 5;
        return s;
    }

    function populateVoiceModels() {
        if (!('speechSynthesis' in window)) return;
        const raw = window.speechSynthesis.getVoices() || [];
        const english = raw
            .filter((v) => (v.lang || '').toLowerCase().startsWith('en'))
            .sort((a, b) => scoreVoice(b) - scoreVoice(a));
        availableVoices = english.length ? english : raw;

        if (!voiceSelect) return;
        voiceSelect.innerHTML = '';
        const autoOpt = document.createElement('option');
        autoOpt.value = 'auto';
        autoOpt.textContent = 'Auto (Best English)';
        voiceSelect.appendChild(autoOpt);

        availableVoices.forEach((v) => {
            const opt = document.createElement('option');
            opt.value = v.name;
            opt.textContent = `${v.name.replace(/Microsoft |Google |Apple /g, '')} (${v.lang})`;
            voiceSelect.appendChild(opt);
        });

        const hasSaved = Array.from(voiceSelect.options).some((o) => o.value === selectedModelKey);
        voiceSelect.value = hasSaved ? selectedModelKey : 'auto';
        selectedModelKey = voiceSelect.value;
    }

    function getActiveVoice() {
        if (!availableVoices.length) populateVoiceModels();
        if (selectedModelKey && selectedModelKey !== 'auto') {
            const exact = availableVoices.find((v) => v.name === selectedModelKey);
            if (exact) return exact;
        }
        return availableVoices[0] || null;
    }

    function cycleVoiceModel() {
        if (!availableVoices.length) populateVoiceModels();
        if (!availableVoices.length) return 'Default voice';
        const idx = selectedModelKey === 'auto' ? -1 : availableVoices.findIndex((v) => v.name === selectedModelKey);
        const next = availableVoices[(idx + 1) % availableVoices.length];
        selectedModelKey = next.name;
        if (voiceSelect) voiceSelect.value = selectedModelKey;
        try { localStorage.setItem('portfolio_voice_model', selectedModelKey); } catch (e) {}
        return next.name.replace(/Microsoft |Google |Apple /g, '');
    }

    if ('speechSynthesis' in window) {
        populateVoiceModels();
        if (typeof window.speechSynthesis.addEventListener === 'function') {
            window.speechSynthesis.addEventListener('voiceschanged', populateVoiceModels);
        } else {
            window.speechSynthesis.onvoiceschanged = populateVoiceModels;
        }
    }

    if (voiceSelect) {
        voiceSelect.addEventListener('change', () => {
            selectedModelKey = voiceSelect.value;
            try { localStorage.setItem('portfolio_voice_model', selectedModelKey); } catch (e) {}
            const active = getActiveVoice();
            const label = active ? active.name.replace(/Microsoft |Google |Apple /g, '') : 'default voice';
            speakResponse(`Voice model changed to ${label}.`, false);
        });
    }

    if (voicePreviewBtn) {
        voicePreviewBtn.addEventListener('click', () => {
            speakResponse("Hello! I am Naveen's voice assistant. Say Hey Naveen anytime to explore the portfolio.", false);
        });
    }

    const COMMAND_REGISTRY = [
        { id: 'home', aliases: ['go home', 'home section', 'top of page', 'home'], msg: 'Going to home.', run: () => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }) },
        { id: 'about', aliases: ['about', 'who are you', 'profile', 'story', 'bio', 'personal', 'info', 'introduce yourself'], msg: 'Opening about section.', run: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
        { id: 'stats', aliases: ['stats', 'statistics', 'numbers', 'metrics'], msg: 'Showing stats.', run: () => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' }) },
        { id: 'skills', aliases: ['skill', 'tech', 'arsenal', 'language', 'stack', 'tool', 'expertise', 'capabilities'], msg: 'Showing skills.', run: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }) },
        { id: 'experience', aliases: ['experience', 'milestone', 'job', 'work history', 'intern', 'career', 'education'], msg: 'Showing experience.', run: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
        { id: 'projects', aliases: ['project', 'innovation', 'app', 'portfolio', 'creation', 'demo', 'showcase', 'my work', 'show work'], msg: 'Showing projects.', run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
        { id: 'achievements', aliases: ['achievement', 'award', 'certificate', 'certification', 'growth'], msg: 'Showing achievements.', run: () => document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' }) },
        { id: 'terminal', aliases: ['terminal', 'console', 'cli'], msg: 'Opening terminal.', run: () => document.getElementById('terminal-section')?.scrollIntoView({ behavior: 'smooth' }) },
        { id: 'contact', aliases: ['contact', 'message', 'reach out', 'email', 'connect', 'hire', 'talk'], msg: 'Opening contact section.', run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
        { id: 'resume', aliases: ['resume', 'cv', 'download', 'pdf', 'document'], msg: 'Opening resume.', run: () => document.querySelector('.resume-btn')?.click() },
        { id: 'dark', aliases: ['dark mode', 'dark theme'], msg: 'Dark mode enabled.', run: () => { if (document.body.classList.contains('light-theme')) document.getElementById('theme-toggle')?.click(); } },
        { id: 'light', aliases: ['light mode', 'light theme'], msg: 'Light mode enabled.', run: () => { if (!document.body.classList.contains('light-theme')) document.getElementById('theme-toggle')?.click(); } },
        { id: 'theme', aliases: ['toggle theme', 'switch theme', 'change theme'], msg: 'Theme toggled.', run: () => document.getElementById('theme-toggle')?.click() },
        { id: 'voiceModel', aliases: ['switch voice', 'change voice', 'next voice', 'voice model'], msg: '', run: () => { const label = cycleVoiceModel(); speakResponse(`Switched voice to ${label}.`, true); } },
        { id: 'scrollDown', aliases: ['scroll down', 'page down', 'move down'], msg: '', run: () => window.scrollBy({ top: window.innerHeight * 0.75, behavior: 'smooth' }) },
        { id: 'scrollUp', aliases: ['scroll up', 'page up', 'move up'], msg: '', run: () => window.scrollBy({ top: -window.innerHeight * 0.75, behavior: 'smooth' }) },
        { id: 'scrollTop', aliases: ['scroll to top', 'back to top', 'go to top'], msg: 'Scrolling to top.', run: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
        { id: 'search', aliases: ['open search', 'command palette', 'search'], msg: 'Opening command palette.', run: () => document.getElementById('cmd-palette-trigger')?.click() },
        { id: 'help', aliases: ['help', 'what can you say', 'commands'], msg: 'You can say: who are you, show skills, see projects, contact me, switch voice, dark mode, or open search.', run: () => voiceGuide?.classList.add('active') },
        { id: 'stop', aliases: ['stop listening', 'cancel', 'standby', 'sleep'], msg: 'Back on standby. Say Hey Naveen anytime.', run: () => {} },
        { id: 'matrix', aliases: ['matrix', 'hacker', 'breach', 'enter the matrix'], msg: 'Matrix mode activated.', run: () => { if (typeof activateMatrixMode === 'function') activateMatrixMode(); } }
    ];

    let micPermissionGranted = false;
    let state = STATES.INITIALIZING;
    let isRecognizing = false;
    let isSpeaking = false;
    let speechCooldownUntil = 0;
    let lastEngineActivity = Date.now();
    let retryCount = 0;
    const MAX_ERROR_RETRIES = 6;
    let permDeniedPermanently = false;
    let lastWakeTime = 0;
    let lastExecTime = 0;
    let lastExecId = '';
    let hideTimer = null;
    let awakeTimer = null;
    let retryTimer = null;
    let speakSafetyTimer = null;
    let welcomeSpoken = false;
    let welcomePendingGesture = false;

    function setState(nextState, statusText) {
        state = nextState;
        if (voiceBtn) {
            const isListeningUI = nextState === STATES.LISTENING || nextState === STATES.WAKE_WORD_DETECTED || nextState === STATES.PROCESSING;
            voiceBtn.classList.toggle('listening', isListeningUI);
            voiceBtn.classList.toggle('standby', nextState === STATES.STANDBY || nextState === STATES.RECOVERING);
            voiceBtn.classList.toggle('speaking', nextState === STATES.SPEAKING);
            voiceBtn.classList.toggle('error-state', nextState === STATES.ERROR || nextState === STATES.PERMISSION_REQUIRED);

            if (nextState === STATES.STANDBY) voiceBtn.setAttribute('data-tip', "Auto-Wake ON — Say 'Hey Naveen'");
            else if (nextState === STATES.LISTENING) voiceBtn.setAttribute('data-tip', 'Listening for command...');
            else if (nextState === STATES.SPEAKING) voiceBtn.setAttribute('data-tip', 'Speaking...');
            else if (nextState === STATES.PERMISSION_REQUIRED) voiceBtn.setAttribute('data-tip', 'Allow mic once to auto-wake');
            else if (nextState === STATES.ERROR) voiceBtn.setAttribute('data-tip', 'Voice unavailable — click to retry');
        }
        if (autoStatusEl) {
            if (nextState === STATES.STANDBY) autoStatusEl.textContent = 'Auto-Wake ON';
            else if (nextState === STATES.LISTENING || nextState === STATES.WAKE_WORD_DETECTED) autoStatusEl.textContent = 'Listening';
            else if (nextState === STATES.SPEAKING) autoStatusEl.textContent = 'Speaking';
            else if (nextState === STATES.RECOVERING) autoStatusEl.textContent = 'Reconnecting';
            else if (nextState === STATES.PERMISSION_REQUIRED) autoStatusEl.textContent = 'Tap to Enable Mic';
            else if (nextState === STATES.ERROR) autoStatusEl.textContent = 'Mic Blocked';
            else autoStatusEl.textContent = 'Ready';
        }
        if (statusText && feedback) {
            feedback.textContent = statusText;
            feedback.classList.add('active');
        }
    }

    function clearTimers() {
        if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
        if (awakeTimer) { clearTimeout(awakeTimer); awakeTimer = null; }
        if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
        if (speakSafetyTimer) { clearTimeout(speakSafetyTimer); speakSafetyTimer = null; }
    }

    function scheduleHide(delay = 1800) {
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
            feedback?.classList.remove('active');
            voiceGuide?.classList.remove('active');
        }, delay);
    }

    function refreshAwakeTimer() {
        if (awakeTimer) clearTimeout(awakeTimer);
        awakeTimer = setTimeout(() => {
            if (state === STATES.LISTENING || state === STATES.WAKE_WORD_DETECTED) {
                setState(STATES.STANDBY);
                scheduleHide(400);
            }
        }, 8000);
    }

    function enterAwakeWindow() {
        if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
        setState(STATES.LISTENING, 'Listening... speak a command');
        voiceGuide?.classList.add('active');
        refreshAwakeTimer();
    }

    function speakResponse(text, keepListening = false, onComplete = null, allowAutoplayProbe = false) {
        const soundIcon = document.querySelector('#sound-toggle i');
        const isMuted = soundIcon && soundIcon.classList.contains('fa-volume-xmark');
        if (!text || !('speechSynthesis' in window) || isMuted) {
            if (keepListening) enterAwakeWindow();
            else setState(permDeniedPermanently ? STATES.ERROR : (micPermissionGranted ? STATES.STANDBY : STATES.PERMISSION_REQUIRED));
            if (typeof onComplete === 'function') onComplete(false);
            return false;
        }

        if (speakSafetyTimer) { clearTimeout(speakSafetyTimer); speakSafetyTimer = null; }
        try {
            // Avoid macOS Chrome silent-drop bug: only cancel if speechSynthesis is actually busy
            if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
                window.speechSynthesis.cancel();
            }
            if (window.speechSynthesis.paused) {
                window.speechSynthesis.resume();
            }
        } catch (e) {}

        const prevState = state;
        const utterance = new SpeechSynthesisUtterance(text);
        const voice = getActiveVoice();
        if (voice) {
            utterance.voice = voice;
            utterance.lang = voice.lang || 'en-IN';
        } else {
            utterance.lang = 'en-IN';
        }
        utterance.rate = 1.02;
        utterance.pitch = 1.0;

        let finished = false;
        let started = false;
        const maxDuration = Math.max(5000, Math.min(20000, text.length * 100));
        let autoplayProbe = null;

        const finishSpeak = () => {
            if (finished) return;
            finished = true;
            if (autoplayProbe) { clearTimeout(autoplayProbe); autoplayProbe = null; }
            if (speakSafetyTimer) { clearTimeout(speakSafetyTimer); speakSafetyTimer = null; }
            const wasSpeaking = isSpeaking;
            isSpeaking = false;
            if (wasSpeaking) speechCooldownUntil = Date.now() + 550;

            if (keepListening) {
                enterAwakeWindow();
            } else if (state === STATES.SPEAKING) {
                setState(permDeniedPermanently ? STATES.ERROR : (micPermissionGranted ? STATES.STANDBY : STATES.PERMISSION_REQUIRED));
            }
            if (typeof onComplete === 'function') onComplete(started);
            if (micPermissionGranted && !permDeniedPermanently && !isRecognizing && state !== STATES.ERROR && state !== STATES.SUSPENDED) {
                startRecognitionSafe();
            }
        };

        utterance.onstart = () => {
            started = true;
            if (autoplayProbe) { clearTimeout(autoplayProbe); autoplayProbe = null; }
            isSpeaking = true;
            setState(STATES.SPEAKING);
            if (speakSafetyTimer) clearTimeout(speakSafetyTimer);
            speakSafetyTimer = setTimeout(finishSpeak, maxDuration);
        };
        utterance.onend = finishSpeak;
        utterance.onerror = () => finishSpeak();

        if (allowAutoplayProbe) {
            autoplayProbe = setTimeout(() => {
                if (!started && !finished) {
                    try { window.speechSynthesis.cancel(); } catch (e) {}
                    if (state === STATES.SPEAKING) setState(prevState);
                    finishSpeak();
                }
            }, 1200);
        } else {
            speakSafetyTimer = setTimeout(finishSpeak, maxDuration);
        }

        try {
            window.speechSynthesis.speak(utterance);
        } catch (e) {
            finishSpeak();
            return false;
        }
        return true;
    }

    function playWelcomeGreeting(fromGesture = false) {
        if (welcomeSpoken) return;
        const soundIcon = document.querySelector('#sound-toggle i');
        if (soundIcon && soundIcon.classList.contains('fa-volume-xmark')) return;
        try {
            if (!fromGesture && sessionStorage.getItem('portfolio_welcome_played') === '1') return;
        } catch (e) {}

        // If browser hasn't received any user gesture yet, wait for first pointer/key interaction so Chrome never drops/blocks it
        if (!fromGesture && navigator.userActivation && !navigator.userActivation.hasBeenActive) {
            welcomePendingGesture = true;
            if (feedback) {
                feedback.textContent = "Click anywhere once for Voice Welcome & 'Hey Naveen'";
                feedback.classList.add('active');
                scheduleHide(5500);
            }
            return;
        }

        if (feedback) {
            feedback.textContent = "Welcome! Say 'Hey Naveen' to explore with your voice.";
            feedback.classList.add('active');
            scheduleHide(5500);
        }

        speakResponse(
            WELCOME_MESSAGE,
            false,
            (didStart) => {
                if (didStart || fromGesture) {
                    welcomeSpoken = true;
                    welcomePendingGesture = false;
                    try { sessionStorage.setItem('portfolio_welcome_played', '1'); } catch (e) {}
                } else {
                    welcomePendingGesture = true;
                }
            },
            !fromGesture
        );
    }

    window.__triggerVoiceWelcome = () => playWelcomeGreeting(false);

    if (!RecognitionProvider) {
        setState(STATES.ERROR, 'Voice recognition not supported in this browser (try Chrome/Edge).');
        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => {
                voiceGuide?.classList.toggle('active');
            });
        }
        return;
    }

    const recognition = new RecognitionProvider();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;
    recognition.lang = 'en-IN';

    function startRecognitionSafe() {
        if (isRecognizing || permDeniedPermanently || state === STATES.ERROR || state === STATES.SUSPENDED) return;
        try {
            recognition.start();
        } catch (e) {
            // Retry shortly if browser is still tearing down the previous recognition session
            if (retryTimer) clearTimeout(retryTimer);
            retryTimer = setTimeout(() => {
                if (!isRecognizing && !permDeniedPermanently && state !== STATES.ERROR && state !== STATES.SUSPENDED) {
                    try { recognition.start(); } catch (err) {}
                }
            }, 600);
        }
    }

    async function requestMicPermission() {
        if (!navigator.mediaDevices?.getUserMedia) return true;
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            stream.getTracks().forEach((t) => t.stop());
            permDeniedPermanently = false;
            return true;
        } catch (err) {
            permDeniedPermanently = true;
            setState(STATES.ERROR, 'Microphone access blocked. Allow mic in browser settings.');
            scheduleHide(3500);
            return false;
        }
    }

    function executeCommand(cmd) {
        const now = Date.now();
        if (cmd.id === lastExecId && now - lastExecTime < 1200) return;
        lastExecId = cmd.id;
        lastExecTime = now;

        setState(STATES.EXECUTING);
        if (typeof playHoverSound === 'function') playHoverSound();
        cmd.run();
        if (cmd.id === 'voiceModel') return;
        if (cmd.msg) speakResponse(cmd.msg, cmd.id !== 'stop');
        else if (state !== STATES.SPEAKING) setState(STATES.STANDBY);
    }

    function hasAliasMatch(text, alias) {
        const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`\\b${escaped}s?\\b`, 'i').test(text);
    }

    function findWakeMatch(text) {
        const literal = WAKE_PHRASES.find((p) => hasAliasMatch(text, p));
        if (literal) return literal;
        const m = text.match(FUZZY_WAKE_RE);
        return m ? m[0] : null;
    }

    function matchAndRun(transcript) {
        setState(STATES.PROCESSING);

        const matchedCmd = COMMAND_REGISTRY.find((c) => c.aliases.some((a) => hasAliasMatch(transcript, a)));
        if (matchedCmd) {
            const isAboutOtherTopic =
                matchedCmd.id === 'about' &&
                /\babout\s+(?!you\b|yourself\b|naveen\b|me\b|section\b)\w+/i.test(transcript) &&
                !hasAliasMatch(transcript, 'who are you');
            if (!isAboutOtherTopic) {
                executeCommand(matchedCmd);
                return true;
            }
        }

        const cards = Array.from(document.querySelectorAll('.project-card'));
        const matchedCard = cards.find((card) => {
            const title = card.querySelector('h3')?.textContent?.toLowerCase().trim();
            return title && title.split(/[\s-]+/).some((w) => w.length > 3 && hasAliasMatch(transcript, w));
        });

        if (matchedCard) {
            const title = matchedCard.querySelector('h3')?.textContent?.trim() || 'project';
            matchedCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            speakResponse('Opening ' + title + '.', true);
            return true;
        }

        return false;
    }

    recognition.onstart = () => {
        isRecognizing = true;
        micPermissionGranted = true;
        lastEngineActivity = Date.now();
        retryCount = 0;
        if (state === STATES.INITIALIZING || state === STATES.PERMISSION_REQUIRED || state === STATES.RECOVERING) {
            setState(STATES.STANDBY);
        }
    };

    recognition.onaudiostart = () => { lastEngineActivity = Date.now(); };
    recognition.onspeechstart = () => { lastEngineActivity = Date.now(); };

    recognition.onresult = (event) => {
        retryCount = 0;
        lastEngineActivity = Date.now();
        if (isSpeaking || Date.now() < speechCooldownUntil) return;

        const res = event.results[event.results.length - 1];
        if (!res) return;
        const isFinal = Boolean(res.isFinal);
        const altCount = typeof res.length === 'number' ? res.length : (res[0] ? 1 : 0);
        const candidates = [];
        for (let a = 0; a < altCount; a++) {
            const raw = (res[a]?.transcript || '').toLowerCase().replace(/[.,!?;:]+/g, ' ').replace(/\s+/g, ' ').trim();
            if (raw) candidates.push(raw);
        }
        let transcript = candidates[0] || '';
        if (!transcript) return;

        if (feedback && (state === STATES.LISTENING || state === STATES.WAKE_WORD_DETECTED)) {
            feedback.textContent = transcript;
            refreshAwakeTimer();
        }

        // 1) Automatic Wake-Word Detection on interim OR final results
        const wakeHit = candidates.map((c) => ({ c, p: findWakeMatch(c) })).find((x) => x.p);
        if (state === STATES.STANDBY && wakeHit && Date.now() - lastWakeTime > 1200) {
            lastWakeTime = Date.now();
            const remainder = wakeHit.c.split(wakeHit.p).pop()?.trim() || '';
            if (!isFinal || remainder.length <= 2) {
                console.debug('[Voice] Auto wake detected:', wakeHit.p);
                if (typeof playHoverSound === 'function') playHoverSound();
                enterAwakeWindow();
                return;
            }
            transcript = remainder;
        }

        if (!isFinal) return;

        const conf = res[0]?.confidence;
        if (typeof conf === 'number' && conf > 0 && conf < 0.3) {
            if (state === STATES.LISTENING) {
                if (feedback) feedback.textContent = "Didn't catch that. Try again.";
                refreshAwakeTimer();
            }
            return;
        }

        // Ignore wake-only final event so follow-up command runs cleanly
        const wakeFinal = findWakeMatch(transcript);
        if (wakeFinal) {
            const remainder = transcript.split(wakeFinal).pop()?.trim() || '';
            if (remainder.length <= 2) return;
            transcript = remainder;
        } else if (state !== STATES.LISTENING && state !== STATES.WAKE_WORD_DETECTED) {
            return;
        }

        const ok = matchAndRun(transcript);
        if (!ok) {
            const aiReply = typeof window.askPortfolioAI === 'function' ? window.askPortfolioAI(transcript) : null;
            if (aiReply) {
                console.debug('[Voice] Routed to AI Chatbot:', transcript);
                if (feedback) feedback.textContent = aiReply;
                speakResponse(aiReply, false);
                scheduleHide(4500);
                return;
            }
            if (feedback) feedback.textContent = 'Command not recognized.';
            setState(STATES.STANDBY);
            scheduleHide(2000);
        } else {
            scheduleHide(2000);
        }
    };

    recognition.onerror = (event) => {
        isRecognizing = false;
        const err = event?.error;
        if (err === 'not-allowed' || err === 'service-not-allowed' || err === 'audio-capture' || err === 'language-not-supported') {
            permDeniedPermanently = true;
            clearTimers();
            setState(STATES.ERROR, err === 'audio-capture' ? 'No microphone found.' : 'Microphone permission denied.');
            scheduleHide(3500);
            return;
        }
        if ((err === 'no-speech' || err === 'aborted') && state === STATES.STANDBY) {
            return;
        }
        if (err === 'network') {
            setState(STATES.RECOVERING, 'Network hiccup. Reconnecting voice...');
            scheduleHide(2000);
        }
    };

    recognition.onend = () => {
        isRecognizing = false;
        if (permDeniedPermanently || state === STATES.ERROR || state === STATES.SUSPENDED) return;
        if (state === STATES.PROCESSING || state === STATES.EXECUTING) {
            setState(STATES.STANDBY);
        }
        if (state === STATES.STANDBY || state === STATES.LISTENING || state === STATES.SPEAKING || state === STATES.INITIALIZING || state === STATES.WAKE_WORD_DETECTED) {
            if (retryTimer) clearTimeout(retryTimer);
            retryTimer = setTimeout(startRecognitionSafe, 250);
            return;
        }
        if (retryCount >= MAX_ERROR_RETRIES) {
            setState(STATES.RECOVERING, 'Reconnecting voice assistant...');
            if (retryTimer) clearTimeout(retryTimer);
            retryTimer = setTimeout(() => { retryCount = 0; setState(STATES.STANDBY); startRecognitionSafe(); }, 3000);
            return;
        }
        const delay = Math.min(300 * Math.pow(2, retryCount), 3000);
        retryCount++;
        setState(STATES.RECOVERING);
        if (retryTimer) clearTimeout(retryTimer);
        retryTimer = setTimeout(startRecognitionSafe, delay);
    };

    // Self-healing Watchdog + 45s Proactive Stream Refresh (prevents Chrome Web Speech API silent stalls)
    setInterval(() => {
        if (
            !micPermissionGranted ||
            permDeniedPermanently ||
            document.hidden ||
            isSpeaking ||
            state === STATES.ERROR ||
            state === STATES.PERMISSION_REQUIRED ||
            state === STATES.SUSPENDED
        ) {
            return;
        }

        const idleAge = Date.now() - lastEngineActivity;
        if (isRecognizing && state === STATES.STANDBY && idleAge >= 45000) {
            // Proactively cycle the Web Speech stream before Chrome silently stalls at ~60s
            lastEngineActivity = Date.now();
            try {
                if (typeof recognition.abort === 'function') recognition.abort();
                else recognition.stop();
            } catch (e) {}
            isRecognizing = false;
            setTimeout(startRecognitionSafe, 250);
            return;
        }

        if (!isRecognizing) {
            if (state === STATES.RECOVERING || state === STATES.PROCESSING || state === STATES.EXECUTING) {
                setState(STATES.STANDBY);
            }
            startRecognitionSafe();
        }
    }, 3500);

    window.addEventListener('online', () => {
        if (!permDeniedPermanently && !isRecognizing) {
            retryCount = 0;
            setState(STATES.STANDBY);
            startRecognitionSafe();
        }
    });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (isRecognizing) {
                setState(STATES.SUSPENDED);
                try { recognition.stop(); } catch (e) {}
            }
        } else if (!permDeniedPermanently && (state === STATES.SUSPENDED || !isRecognizing)) {
            setState(STATES.STANDBY);
            startRecognitionSafe();
        }
    });

    if (voiceBtn) {
        voiceBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (state === STATES.ERROR || state === STATES.PERMISSION_REQUIRED || !isRecognizing) {
                permDeniedPermanently = false;
                enterAwakeWindow();
                startRecognitionSafe();
                return;
            }
            voiceGuide?.classList.toggle('active');
        });
    }

    if (navigator.permissions?.query) {
        navigator.permissions.query({ name: 'microphone' }).then((res) => {
            if (res.state === 'granted') {
                micPermissionGranted = true;
                setState(STATES.STANDBY);
                startRecognitionSafe();
            } else if (res.state === 'denied') {
                micPermissionGranted = false;
                permDeniedPermanently = true;
                setState(STATES.ERROR);
            } else {
                micPermissionGranted = false;
                setState(STATES.PERMISSION_REQUIRED);
            }
            res.onchange = () => {
                if (res.state === 'granted') {
                    micPermissionGranted = true;
                    permDeniedPermanently = false;
                    setState(STATES.STANDBY);
                    startRecognitionSafe();
                } else if (res.state === 'denied') {
                    micPermissionGranted = false;
                    permDeniedPermanently = true;
                    setState(STATES.ERROR);
                    try { recognition.stop(); } catch (e) {}
                }
            };
        }).catch(() => setState(STATES.PERMISSION_REQUIRED));
    } else {
        setState(STATES.PERMISSION_REQUIRED);
    }

    // Automatic first-interaction unlock in capture phase (fires even if child buttons stopPropagation)
    let gestureHandled = false;
    const autoUnlockOnFirstGesture = (e) => {
        if (e.target?.closest?.('#sound-toggle')) return;
        if (!welcomeSpoken && !isSpeaking) {
            playWelcomeGreeting(true);
        }
        if (!gestureHandled && !permDeniedPermanently && !isRecognizing && state !== STATES.ERROR) {
            gestureHandled = true;
            startRecognitionSafe();
        }
    };
    document.addEventListener('pointerdown', autoUnlockOnFirstGesture, { capture: true, passive: true });
    document.addEventListener('keydown', autoUnlockOnFirstGesture, { capture: true, passive: true });
})();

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

            const visibleCards = [];
            projectCards.forEach(card => {
                const text = card.textContent.toLowerCase();
                let match = filter === 'all';
                if (filter === 'ai') match = text.includes('ai') || text.includes('tensorflow') || text.includes('llm');
                if (filter === 'webgl') match = text.includes('webgl') || text.includes('three.js');
                if (filter === 'fullstack') match = text.includes('firebase') || text.includes('react') || text.includes('java') || text.includes('spring');
                card.classList.toggle('is-hidden', !match);
                if (match) visibleCards.push(card);
            });

            if (typeof gsap !== 'undefined' && !prefersReducedMotion && visibleCards.length) {
                gsap.fromTo(
                    visibleCards,
                    { y: 18, opacity: 0, scale: 0.97 },
                    { y: 0, opacity: 1, scale: 1, duration: 0.4, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity' }
                );
            }
            if (typeof ScrollTrigger !== 'undefined') {
                setTimeout(() => ScrollTrigger.refresh(), 60);
            }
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
    let previousFocus = null;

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
        previousFocus = document.activeElement;
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
        input.value = '';
        renderList('');
        setTimeout(() => input.focus(), 10);
    }

    function closePalette() {
        overlay.classList.remove('active');
        overlay.setAttribute('aria-hidden', 'true');
        previousFocus?.focus?.();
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
        window.location.href = `mailto:naveenkota68@gmail.com?subject=${subject}&body=${body}`;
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
    let lastResumeFocus = null;
    const closeResumeModal = () => {
        resumeModal.classList.remove('active');
        resumeModal.setAttribute('aria-hidden', 'true');
        lastResumeFocus?.focus?.();
    };
    resumeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            lastResumeFocus = document.activeElement;
            resumeModal.classList.add('active');
            resumeModal.setAttribute('aria-hidden', 'false');
            closeResumeModalBtn?.focus?.();
        });
    });
    if (closeResumeModalBtn) {
        closeResumeModalBtn.addEventListener('click', closeResumeModal);
    }
    resumeModal.addEventListener('click', (e) => {
        if (e.target === resumeModal) closeResumeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && resumeModal.classList.contains('active')) {
            closeResumeModal();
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
    !prefersReducedMotion
) {
    const projectGrid = document.querySelector('.projects-grid');
    if (projectGrid) {
        gsap.from('.projects-grid .project-card', {
            scrollTrigger: {
                trigger: projectGrid,
                start: 'top 82%',
                once: true
            },
            y: 44,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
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
            y: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity'
        });
    }

    const terminalWin = document.querySelector('.terminal-window');
    if (terminalWin) {
        gsap.from(terminalWin, {
            scrollTrigger: {
                trigger: terminalWin,
                start: 'top 85%',
                once: true
            },
            y: 34,
            scale: 0.96,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
        });
    }

    const contactCards = document.querySelector('.contact-cards');
    if (contactCards) {
        gsap.from('.contact-cards .contact-card', {
            scrollTrigger: {
                trigger: contactCards,
                start: 'top 86%',
                once: true
            },
            y: 26,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
        });
    }

    // Contact Form Fields & Footer Micro-Reveals
    const contactFormEl = document.querySelector('#contact-form');
    if (contactFormEl) {
        gsap.from('#contact-form .input-group, #contact-form .form-actions', {
            scrollTrigger: {
                trigger: contactFormEl,
                start: 'top 86%',
                once: true
            },
            y: 20,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity'
        });
    }

    const footerEl = document.querySelector('footer');
    if (footerEl) {
        gsap.from('footer .footer-logo, footer .copyright', {
            scrollTrigger: {
                trigger: footerEl,
                start: 'top 95%',
                once: true
            },
            y: 16,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,opacity'
        });
    }

    // Layered About Portrait Parallax
    const aboutImgWrap = document.querySelector('#about .about-image-wrapper');
    if (aboutImgWrap) {
        gsap.fromTo(
            '#about .about-image-inner',
            { y: -18 },
            {
                y: 18,
                ease: 'none',
                scrollTrigger: {
                    trigger: aboutImgWrap,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.6
                }
            }
        );
    }

    // Scroll-Velocity Skew on Tech Marquee Wrapper (keeps inner CSS marquee running smoothly)
    const marqueeWrapper = document.querySelector('.tech-marquee-wrapper');
    if (marqueeWrapper) {
        const skewTo = gsap.quickTo(marqueeWrapper, 'skewX', { duration: 0.35, ease: 'power3.out' });
        let skewResetTimer = null;
        ScrollTrigger.create({
            onUpdate: (self) => {
                const v = Math.max(-4, Math.min(4, self.getVelocity() / -450));
                skewTo(v);
                clearTimeout(skewResetTimer);
                skewResetTimer = setTimeout(() => skewTo(0), 120);
            }
        });
    }

    // Hero Orbit Scroll-Driven Rotation Boost
    const heroOrbit = document.querySelector('#home .hero-orbit');
    if (heroOrbit) {
        gsap.to(heroOrbit, {
            rotation: 95,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
                trigger: '#home',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.8
            }
        });
    }

    // About Portrait Clip-Path Curtain Reveal (motion-primitives media-reveal style)
    const aboutInner = document.querySelector('#about .about-image-inner');
    if (aboutInner) {
        gsap.fromTo(
            aboutInner,
            { clipPath: 'inset(12% 0% 12% 0% round 20px)' },
            {
                clipPath: 'inset(0% 0% 0% 0% round 20px)',
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '#about',
                    start: 'top 80%',
                    end: 'center 55%',
                    scrub: 0.5
                }
            }
        );
    }

    // Subtle Scroll-Scrubbed Scale Depth on Section Titles
    gsap.utils.toArray('.section-title').forEach((title) => {
        gsap.fromTo(
            title,
            { letterSpacing: '0.18em', opacity: 0.65 },
            {
                letterSpacing: '0.06em',
                opacity: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: title,
                    start: 'top 90%',
                    end: 'top 58%',
                    scrub: 0.5
                }
            }
        );
    });
}

// --- 31. Motion-Primitives Upgrades: Lenis Smooth Scroll, Spotlight Cards & Logo Scramble ---
(function initMotionPrimitives() {
    const isReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // 1) Lenis Smooth Scroll synced with GSAP ScrollTrigger
    let lenisInstance = null;
    if (typeof Lenis !== 'undefined' && !isReduced) {
        lenisInstance = new Lenis({
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            touchMultiplier: 1.2
        });
        window.__lenis = lenisInstance;

        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            lenisInstance.on('scroll', ScrollTrigger.update);
            gsap.ticker.add((time) => {
                lenisInstance.raf(time * 1000);
            });
            gsap.ticker.lagSmoothing(0);
        } else {
            const raf = (time) => {
                lenisInstance.raf(time);
                requestAnimationFrame(raf);
            };
            requestAnimationFrame(raf);
        }

        // Route in-page hash anchors through Lenis for buttery transitions
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const targetId = anchor.getAttribute('href');
                if (!targetId || targetId === '#') return;
                const targetEl = document.querySelector(targetId);
                if (!targetEl) return;
                e.preventDefault();
                lenisInstance.scrollTo(targetEl, { offset: -72, duration: 1.0 });
            });
        });
    }

    // 2) Spotlight Glow Cards (mouse-tracking radial glow, desktop fine pointer only)
    if (hasFinePointer && !isReduced) {
        const cards = document.querySelectorAll('.stat-card, .skill-card, .project-card, .timeline-content, .contact-card, .masonry-item');
        cards.forEach((card) => {
            card.classList.add('spotlight-card');
            let spotRaf = null;
            let sx = 0, sy = 0;
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                sx = e.clientX - rect.left;
                sy = e.clientY - rect.top;
                if (!spotRaf) {
                    spotRaf = requestAnimationFrame(() => {
                        card.style.setProperty('--spot-x', sx + 'px');
                        card.style.setProperty('--spot-y', sy + 'px');
                        spotRaf = null;
                    });
                }
            }, { passive: true });
        });
    }

    // 3) Cyber Text-Scramble Decode on Navbar Logo Hover
    const logoText = document.querySelector('#navbar .logo .gradient-text');
    if (logoText && hasFinePointer && !isReduced) {
        const original = logoText.textContent.trim();
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let scrambleTimer = null;
        logoText.parentElement?.addEventListener('mouseenter', () => {
            let iter = 0;
            clearInterval(scrambleTimer);
            scrambleTimer = setInterval(() => {
                logoText.textContent = original
                    .split('')
                    .map((c, idx) => (idx < iter ? original[idx] : chars[Math.floor(Math.random() * chars.length)]))
                    .join('');
                if (iter >= original.length) {
                    clearInterval(scrambleTimer);
                    logoText.textContent = original;
                }
                iter += 0.5;
            }, 30);
        });
    }
})();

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
    let lastTopic = '';
    fetch('./chatbot_model.json')
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => { trainedModel = data; })
        .catch(() => {});

    function predictWithModel(query) {
        if (!trainedModel || !trainedModel.idf || !trainedModel.intents) return null;
        const q = (query.toLowerCase().includes('more') || query.toLowerCase().includes('it')) && lastTopic
            ? `${query} ${lastTopic}`
            : query;
        const tokens = (q.toLowerCase().match(/[a-z0-9]+/g) || []);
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
        let bestIntent = '';
        let bestScore = 0;
        for (const item of trainedModel.intents) {
            let dot = 0;
            for (const [tok, w] of Object.entries(vec)) {
                if (item.vector[tok]) dot += (w / norm) * item.vector[tok];
            }
            if (dot > bestScore) {
                bestScore = dot;
                bestReply = item.response;
                bestIntent = item.intent;
            }
        }
        if (bestScore >= 0.12) {
            lastTopic = bestIntent.replace(/_/g, ' ');
            return bestReply;
        }
        return null;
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
    window.askPortfolioAI = findBestReply;

    function appendMsg(text, role) {
        const div = document.createElement('div');
        div.className = `ai-msg ${role}`;
        div.textContent = text;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }

    // Add quick-reply suggestion chips for one-click recruiter queries
    if (!widget.querySelector('.ai-quick-chips')) {
        const chipsWrap = document.createElement('div');
        chipsWrap.className = 'ai-quick-chips';
        chipsWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;padding:6px 12px;border-top:1px solid rgba(255,255,255,0.08);';
        ['Skills', 'Projects', 'Resume', 'Contact'].forEach((label) => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.textContent = label;
            chip.style.cssText = 'padding:4px 10px;border-radius:999px;border:1px solid rgba(0,242,254,0.35);background:rgba(0,242,254,0.08);color:inherit;font-size:0.75rem;cursor:pointer;';
            chip.addEventListener('click', () => {
                appendMsg(label, 'user');
                setTimeout(() => appendMsg(findBestReply(label), 'bot'), 200);
            });
            chipsWrap.appendChild(chip);
        });
        form.parentNode.insertBefore(chipsWrap, form);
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
        setTimeout(() => appendMsg(findBestReply(q), 'bot'), 200);
    });
})();
