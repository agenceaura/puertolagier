document.addEventListener('DOMContentLoaded', () => {
    
    // ==================================
    // IMAGES DATABASE (AUTO-GENERATED)
    // ==================================
    const imagesDb = {
        "cabana 1": [
            "cabana 1/1.jpg",
            "cabana 1/2.jpg",
            "cabana 1/3.jpg",
            "cabana 1/4.jpg",
            "cabana 1/5.jpg",
            "cabana 1/6.jpg",
            "cabana 1/7.jpg"
        ],
        "cabana 2": [
            "cabana 2/1.jpg",
            "cabana 2/2.jpg",
            "cabana 2/3.jpg",
            "cabana 2/4.jpg",
            "cabana 2/5.jpg",
            "cabana 2/6.jpg",
            "cabana 2/7.jpg",
            "cabana 2/8.jpg",
            "cabana 2/9.jpg",
            "cabana 2/10.jpg"
        ],
        "cabana3": [
            "cabana3/1.jpg",
            "cabana3/2.jpg",
            "cabana3/3.jpg",
            "cabana3/4.jpg",
            "cabana3/5.jpg",
            "cabana3/6.jpg",
            "cabana3/7.jpg",
            "cabana3/8.jpg",
            "cabana3/9.jpg",
            "cabana3/10.jpg",
            "cabana3/11.jpg",
            "cabana3/12.jpg",
            "cabana3/13.jpg"
        ],
        "cabana 4": [
            "cabana 4/1.jpg",
            "cabana 4/2.jpg",
            "cabana 4/3.jpg",
            "cabana 4/4.jpg",
            "cabana 4/5.jpg",
            "cabana 4/6.jpg",
            "cabana 4/7.jpg",
            "cabana 4/8.jpg",
            "cabana 4/9.jpg",
            "cabana 4/10.jpg",
            "cabana 4/11.jpg",
            "cabana 4/12.jpg",
            "cabana 4/13.jpg"
        ],
        "casa VIP": [
            "casa VIP/1.jpg",
            "casa VIP/2.jpg",
            "casa VIP/3.jpg",
            "casa VIP/4.jpg",
            "casa VIP/5.jpg",
            "casa VIP/6.jpg",
            "casa VIP/7.jpg",
            "casa VIP/8.jpg",
            "casa VIP/9.jpg",
            "casa VIP/10.jpg",
            "casa VIP/11.jpg",
            "casa VIP/12.jpg",
            "casa VIP/13.jpg",
            "casa VIP/14.jpg",
            "casa VIP/15.jpg",
            "casa VIP/16.jpg",
            "casa VIP/17.jpg",
            "casa VIP/18.jpg",
            "casa VIP/19.jpg",
            "casa VIP/20.jpg",
            "casa VIP/21.jpg",
            "casa VIP/22.jpg"
        ],
        "galeria": [
            "cabana 4/13.jpg",
            "cabana3/6.jpg",
            "cabana 4/4.jpg",
            "casa VIP/5.jpg",
            "cabana 1/3.jpg"
        ]
    };

    // ==================================
    // NAVBAR MOBILE TOGGLE
    // ==================================
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.className = 'ph ph-x';
                } else {
                    icon.className = 'ph ph-list';
                }
            }
        });
        
        // Close menu when clicking link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) icon.className = 'ph ph-list';
            });
        });
    }

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // ==================================
    // LIGHTBOX GALLERY SYSTEM
    // ==================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    const lightboxCounter = document.querySelector('.lightbox-counter');
    
    let currentCabinKey = '';
    let currentImageIndex = 0;

    const openLightbox = (cabinKey) => {
        if (!imagesDb[cabinKey] || imagesDb[cabinKey].length === 0) return;
        
        currentCabinKey = cabinKey;
        currentImageIndex = 0;
        
        updateLightboxContent();
        lightbox.classList.add('active');
        document.body.classList.add('lightbox-open');
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.classList.remove('lightbox-open');
        setTimeout(() => {
            lightboxImg.src = '';
        }, 300); // Clear source after fade out
    };

    const navigateLightbox = (direction) => {
        const images = imagesDb[currentCabinKey];
        if (!images) return;
        
        currentImageIndex += direction;
        
        if (currentImageIndex < 0) {
            currentImageIndex = images.length - 1; // loop to end
        } else if (currentImageIndex >= images.length) {
            currentImageIndex = 0; // loop to start
        }
        
        // Add subtle scale out animation before changing source
        lightboxImg.style.opacity = '0';
        lightboxImg.style.transform = 'scale(0.97)';
        
        setTimeout(() => {
            updateLightboxContent();
        }, 150);
    };

    const updateLightboxContent = () => {
        const images = imagesDb[currentCabinKey];
        const src = images[currentImageIndex];
        
        lightboxImg.src = src;
        lightboxCounter.textContent = `${currentImageIndex + 1} / ${images.length}`;
        
        // Fade in
        lightboxImg.onload = () => {
            lightboxImg.style.opacity = '1';
            lightboxImg.style.transform = 'scale(1)';
        };
    };

    // Attach click listeners to cabins & VIP card
    document.querySelectorAll('.cabin-card').forEach(card => {
        const key = card.getAttribute('data-cabin');
        
        // Clicking wrapper image or gallery button triggers lightbox
        const triggerElements = card.querySelectorAll('.card-image-wrapper, .vip-image-wrapper, .btn, button');
        
        triggerElements.forEach(trigger => {
            // Avoid triggering WhatsApp button
            if (trigger.tagName === 'A' && trigger.href.includes('wa.me')) return;
            
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                openLightbox(key);
            });
        });
    });

    // Attach click listeners to main gallery images
    document.querySelectorAll('.gallery-grid img').forEach((img, index) => {
        img.addEventListener('click', () => {
            currentCabinKey = 'galeria';
            currentImageIndex = index;
            updateLightboxContent();
            lightbox.classList.add('active');
            document.body.classList.add('lightbox-open');
        });
    });
 
    // Lightbox Control Listeners
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => navigateLightbox(1));
    
    // Close on clicking overlay background
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
                closeLightbox();
            }
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            navigateLightbox(1);
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox(-1);
        }
    });

    // Swipe support for touch screens
    let touchStartX = 0;
    let touchEndX = 0;
    
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    const handleSwipe = () => {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
            navigateLightbox(1); // swipe left = next
        }
        if (touchEndX > touchStartX + swipeThreshold) {
            navigateLightbox(-1); // swipe right = prev
        }
    };

    // ==================================
    // FORM SUBMISSION SIMULATION
    // ==================================
    const form = document.getElementById('reservationForm');
    const formStatus = document.getElementById('formStatus');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = "Enviando...";
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                form.reset();
                formStatus.classList.remove('hidden');
                
                setTimeout(() => {
                    formStatus.classList.add('hidden');
                }, 4000);
            }, 1500);
        });
    }

    // ==================================
    // SCROLL REVEAL ANIMATIONS
    // ==================================
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 80;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Run once on load
});
