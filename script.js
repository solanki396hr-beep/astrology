/**
 * AURA ASTROLOGY - Core Interactive Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    initCosmicBackground();
    initNavigation();
    initScrollAnimations();
    initAstrologyTools();
});

// ==========================================
// 1. Cosmic Background Generation
// ==========================================
function initCosmicBackground() {
    const starsContainer = document.getElementById('stars-container');
    const starCount = 150; // Number of stars

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random positioning
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Random size (0.5px to 2.5px)
        const size = Math.random() * 2 + 0.5;
        
        // Random animation duration and delay
        const duration = Math.random() * 3 + 2; // 2s to 5s
        const delay = Math.random() * 5; // 0s to 5s
        
        // Random opacity max
        const opacity = Math.random() * 0.8 + 0.2;

        star.style.left = `${x}vw`;
        star.style.top = `${y}vh`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDuration = `${duration}s`;
        star.style.animationDelay = `${delay}s`;
        
        starsContainer.appendChild(star);
    }
}

// ==========================================
// 2. Navigation & Smooth Scrolling
// ==========================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    // Sticky Navbar on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }

    // Smooth Scroll & Active State
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            // Close mobile menu on click
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.querySelector('i').classList.replace('fa-times', 'fa-bars');
            }

            // Let anchor tags to external links or just # fall through naturally
            if (link.getAttribute('href').startsWith('#') && link.getAttribute('href').length > 1) {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 80, // Offset for fixed header
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ==========================================
// 3. Scroll Reveal Animations
// ==========================================
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% visible
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-scroll');
    revealElements.forEach(el => revealObserver.observe(el));
}

// ==========================================
// 4. Interactive Astrology Tools
// ==========================================
function initAstrologyTools() {
    // 4.1 Daily Horoscope Mock Responses
    const horoscopeForm = document.getElementById('daily-horoscope-form');
    const horoscopeResult = document.getElementById('horoscope-result');

    const horoscopes = {
        fire: "Today's cosmic alignment fuels your natural ambition. Take that bold step you've been considering. The universe supports your courageous heart.",
        earth: "Grounding energy surrounds you today. Focus on practical matters and trust the slow, steady process. Financial stability is highlighted.",
        air: "Your mind is a vortex of brilliant ideas today. Communicate openly and collaborate. A significant message may arrive through an unexpected channel.",
        water: "Intuition is heightened under the current moon phase. Trust your gut feelings over logic today. Emotional healing takes center stage."
    };

    if (horoscopeForm) {
        horoscopeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const sign = document.getElementById('zodiac-select').value;
            if (!sign) return;

            // Simplified element mapping for demo
            let element = 'fire';
            if (['Taurus', 'Virgo', 'Capricorn'].includes(sign)) element = 'earth';
            if (['Gemini', 'Libra', 'Aquarius'].includes(sign)) element = 'air';
            if (['Cancer', 'Scorpio', 'Pisces'].includes(sign)) element = 'water';

            horoscopeResult.style.display = 'block';
            horoscopeResult.innerHTML = `<strong>${sign} Daily Insight:</strong> <br> ${horoscopes[element]}`;
            horoscopeResult.style.opacity = '0';
            setTimeout(() => {
                horoscopeResult.style.transition = 'opacity 0.5s ease';
                horoscopeResult.style.opacity = '1';
            }, 50);
        });
    }

    // 4.2 Zodiac Sign Finder
    const findSignBtn = document.getElementById('find-sign-btn');
    const birthDateInput = document.getElementById('birth-date');
    const signResult = document.getElementById('sign-result');

    if (findSignBtn && birthDateInput) {
        findSignBtn.addEventListener('click', () => {
            const dateVal = birthDateInput.value;
            if (!dateVal) {
                alert("Please enter your birth date.");
                return;
            }

            const date = new Date(dateVal);
            const month = date.getMonth() + 1; // 1-12
            const day = date.getDate();
            
            const sign = getZodiacSign(day, month);
            
            signResult.style.display = 'block';
            signResult.innerHTML = `Your cosmic signature is <strong>${sign}</strong>.`;
            signResult.style.opacity = '0';
            setTimeout(() => {
                signResult.style.transition = 'opacity 0.5s ease';
                signResult.style.opacity = '1';
            }, 50);
        });
    }

    // 4.3 Booking Form Interception
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // In a real app, this would integrate with Stripe/PayPal or a booking calendar
            const btn = bookingForm.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Aligning Cosmos...';
            btn.style.opacity = '0.8';
            
            setTimeout(() => {
                btn.innerHTML = 'Booking Confirmed! <i class="fa-solid fa-check"></i>';
                btn.style.background = '#25D366'; // WhatsApp Green for success
                btn.style.color = '#fff';
                
                setTimeout(() => {
                    alert("Demo: Booking request received successfully. In production, this would redirect to a secure payment gateway.");
                    bookingForm.reset();
                    btn.innerHTML = originalText;
                    btn.style = ''; // Reset inline styles
                }, 2000);
            }, 1500);
        });
    }
}

// Utility function to get zodiac sign
function getZodiacSign(day, month) {
    if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) return "Aquarius ♒";
    if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) return "Pisces ♓";
    if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return "Aries ♈";
    if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return "Taurus ♉";
    if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) return "Gemini ♊";
    if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) return "Cancer ♋";
    if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return "Leo ♌";
    if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return "Virgo ♍";
    if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) return "Libra ♎";
    if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) return "Scorpio ♏";
    if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) return "Sagittarius ♐";
    if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) return "Capricorn ♑";
    return "Unknown";
}
