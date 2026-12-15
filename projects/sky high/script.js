/* 
    Sky-High Academy - Interactive Logic
*/

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Initialize AOS (Animate on Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }

    // 3. Remove Page Loader (safe if load already fired)
    const hideLoader = () => {
        const loader = document.getElementById('loader');
        if (!loader) return;
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1200);
    };
    if (document.readyState === 'complete') hideLoader();
    else window.addEventListener('load', hideLoader);

    // 4. Counter Animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const runCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Trigger counters when in view
    const observerOptions = {
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                runCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        counterObserver.observe(statsSection);
    }

    // 6. Sticky Header Scroll Effect
    const header = document.querySelector('.main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                header.style.height = '70px';
            } else {
                header.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
                header.style.height = '80px';
            }
        });
    }

    // 7. WhatsApp Form Inquiry Logic
    const inquiryForm = document.getElementById('inquiryForm');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent standard form submission

            // Get field values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const course = document.getElementById('course').value;
            const message = document.getElementById('message').value;

            // Construct WhatsApp message
            let whatsappText = `*New Inquiry via Website*\n\n`;
            whatsappText += `*Name:* ${name}\n`;
            whatsappText += `*Email:* ${email}\n`;
            whatsappText += `*Course:* ${course}\n`;
            whatsappText += `*Message:* ${message}`;

            // URL encode the message
            const encodedText = encodeURIComponent(whatsappText);

            // Give subtle feedback before opening new tab
            const btn = inquiryForm.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = "Redirecting... 🚀";
            
            setTimeout(() => {
                const phoneNumber = "919908826264";
                window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');
                
                // Reset form button after redirect
                btn.innerHTML = originalText;
                inquiryForm.reset();
            }, 800);
        });
    }

    // 8. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // 9. Demo Modal Logic
    const modal = document.getElementById("demoModal");
    const demoBtns = document.querySelectorAll('.btn-outline, .btn-glow'); 
    const closeBtn = document.querySelector(".close-modal");

    demoBtns.forEach(btn => {
        if (btn.innerText.includes("Demo") || btn.innerText.includes("Join") || btn.innerText.includes("Book")) {
            btn.addEventListener('click', (e) => {
                if (btn.getAttribute('href') === '#courses' || btn.getAttribute('href') === '#contact' || btn.getAttribute('href') === '#demoModal') {
                    // Open Modal for Demo/Book actions
                    if (btn.innerText.includes("Demo") || btn.innerText.includes("Book")) {
                        e.preventDefault();
                        modal.style.display = "block";
                    }
                }
            });
        }
    });

    if (closeBtn) {
        closeBtn.onclick = () => modal.style.display = "none";
    }

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    });

    const demoForm = document.getElementById('demoForm');
    if (demoForm) {
        demoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('demoName').value;
            const phone = document.getElementById('demoPhone').value;
            const stream = document.getElementById('demoStream').value;
            
            let whatsappText = `*New Slot/Demo Booking*\n\n`;
            whatsappText += `*Student Name:* ${name}\n`;
            whatsappText += `*Phone Number:* ${phone}\n`;
            whatsappText += `*Stream:* ${stream}`;

            const encodedText = encodeURIComponent(whatsappText);
            const phoneNumber = "919908826264";
            
            const btn = demoForm.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = "Redirecting... 🚀";
            
            setTimeout(() => {
                window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');
                modal.style.display = "none";
                btn.innerHTML = originalText;
                demoForm.reset();
            }, 800);
        });
    }

    // 10. Exit Intent Popup
    let exitTriggered = false;
    document.addEventListener("mouseleave", (e) => {
        if (e.clientY < 0 && !exitTriggered) {
            const modal = document.getElementById("demoModal");
            const modalContent = modal.querySelector('.modal-content');
            
            // Add Special Offer text
            modalContent.classList.add('exit-intent');
            modalContent.querySelector('h2').innerHTML = "<span class='offer-badge'>Wait! Special Offer</span><br>Get 20% Discount If You Join Today!";
            
            modal.style.display = "block";
            exitTriggered = true;
        }
    });

    // 11. Custom Cursor Logic
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (cursorDot && cursorOutline && !isTouchDevice) {
        window.addEventListener("mousemove", (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Smoothing the outline
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Hover Effect
        const interactiveElements = document.querySelectorAll('a, button, .success-slide, .course-card, .faculty-card');
        interactiveElements.forEach(el => {
            el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
            el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
        });
    }

    // 12. Rankers Carousel Seamless Loop
    const track = document.querySelector('.rankers-track');
    if (track) {
        // Clone all items for a seamless infinite scroll
        const items = Array.from(track.children);
        items.forEach(item => {
            const clone = item.cloneNode(true);
            track.appendChild(clone);
        });
    }

    // 14. Dynamic Reviews Logic
    const initialReviews = [
        { name: "K.Naveen", text: "Sky-High Academy completely changed my approach to studying. The faculty's focus on concepts made JEE prep much easier." },
        { name: "T. Navadeep", text: "The mock tests and grand exams gave me the exact feel of the real EAMCET. Highly recommended for serious students!" },
        { name: "N. Vamsi", text: "Joining this academy was the best decision. The personal mentorship and doubt-clearing sessions are unmatched." },
        { name: "Rahil", text: "I used to struggle with Physics, but Suresh sir's teaching methods simplified the toughest topics for me." },
        { name: "Roshan", text: "The study materials and daily practice papers (DPPs) are top-notch. They cover every possible question pattern." },
        { name: "Nikhil", text: "What I love most is the peaceful and competitive environment. The facilities and limited batch size ensure personal attention." },
        { name: "Varma", text: "The faculty here treats every student with care. They don't just teach; they motivate us to push our limits." },
        { name: "Nagendra", text: "From basic IPE to advanced NEET preparation, the curriculum is perfectly aligned. The progress tracking is excellent." },
        { name: "TPV Karthik", text: "Excellent coaching center! The shortcuts and tricks taught here helped me manage my time perfectly in the final exam." },
        { name: "Hema Chandra sai", text: "A truly premium academy with strict discipline and high academic standards. Proud to be an alumnus!" }
    ];

    const reviewGrid = document.getElementById('reviewGrid');
    const addReviewForm = document.getElementById('addReviewForm');

    if (reviewGrid && addReviewForm) {
        // Load reviews from localStorage or use initial set
        let savedReviews = null;
        try {
            savedReviews = JSON.parse(localStorage.getItem('skyhigh_reviews'));
        } catch (e) {
            savedReviews = null;
        }
        if (!Array.isArray(savedReviews) || savedReviews.length === 0) {
            savedReviews = initialReviews;
            try {
                localStorage.setItem('skyhigh_reviews', JSON.stringify(savedReviews));
            } catch (e) {
                // Ignore storage errors
            }
        }

        const renderReviews = () => {
            reviewGrid.innerHTML = '';
            // Display reviews (newest first)
            [...savedReviews].reverse().forEach(rev => {
                const nameStr = String(rev.name || '');
                const textStr = String(rev.text || '');
                const initial = nameStr.charAt(0).toUpperCase();

                const card = document.createElement('div');
                card.className = 'review-card';

                const headerEl = document.createElement('div');
                headerEl.className = 'review-header';

                const avatar = document.createElement('div');
                avatar.className = 'review-avatar';
                avatar.textContent = initial;

                const info = document.createElement('div');
                info.className = 'review-info';

                const h4 = document.createElement('h4');
                h4.textContent = nameStr;

                const stars = document.createElement('div');
                stars.className = 'review-stars';
                stars.textContent = '★★★★★';

                info.appendChild(h4);
                info.appendChild(stars);
                headerEl.appendChild(avatar);
                headerEl.appendChild(info);

                const p = document.createElement('p');
                p.className = 'review-text';
                p.textContent = `"${textStr}"`;

                card.appendChild(headerEl);
                card.appendChild(p);
                reviewGrid.appendChild(card);
            });
        };

        renderReviews();

        addReviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('reviewerName').value;
            const textInput = document.getElementById('reviewText').value;

            if (nameInput.trim() && textInput.trim()) {
                const newReview = { name: nameInput.trim(), text: textInput.trim() };
                savedReviews.push(newReview);
                try {
                    localStorage.setItem('skyhigh_reviews', JSON.stringify(savedReviews));
                } catch (e) {}
                
                renderReviews();
                addReviewForm.reset();

                let statusMsg = document.getElementById('reviewStatusMsg');
                if (!statusMsg) {
                    statusMsg = document.createElement('p');
                    statusMsg.id = 'reviewStatusMsg';
                    statusMsg.style.cssText = 'margin-top:10px;color:#10b981;font-weight:600;';
                    addReviewForm.appendChild(statusMsg);
                }
                statusMsg.textContent = 'Thank you! Your review has been submitted and is now displayed on the website!';
                setTimeout(() => { statusMsg.textContent = ''; }, 4000);
            }
        });
    }

    // 15. Image Lightbox Logic
    const slides = document.querySelectorAll('.success-slide');
    const lightbox = document.getElementById('imageLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeLightbox = document.querySelector('.close-lightbox');

    if (lightbox) {
        slides.forEach(slide => {
            slide.style.cursor = 'pointer';
            slide.addEventListener('click', () => {
                const img = slide.querySelector('img');
                const title = slide.querySelector('.slide-caption h3');
                
                if (img && title) {
                    lightboxImg.src = img.src;
                    lightboxCaption.innerText = title.innerText;
                    lightbox.style.display = 'flex';
                }
            });
        });

        if (closeLightbox) {
            closeLightbox.addEventListener('click', () => {
                lightbox.style.display = 'none';
            });
        }

        // Close when clicking outside the image or pressing Escape
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
                lightbox.style.display = 'none';
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (lightbox) lightbox.style.display = 'none';
                if (modal) modal.style.display = 'none';
            }
        });
    }

});

