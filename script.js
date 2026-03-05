// ==========================================
// PRELOADER
// ==========================================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1500);
});

// ==========================================
// PARTICLES.JS CONFIGURATION
// ==========================================
particlesJS('particles-js', {
    particles: {
        number: {
            value: 100,
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: ['#2563EB', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4']
        },
        shape: {
            type: ['circle', 'triangle', 'edge'],
            stroke: {
                width: 0,
                color: '#000000'
            }
        },
        opacity: {
            value: 0.4,
            random: true,
            anim: {
                enable: true,
                speed: 1,
                opacity_min: 0.1,
                sync: false
            }
        },
        size: {
            value: 4,
            random: true,
            anim: {
                enable: true,
                speed: 2,
                size_min: 0.1,
                sync: false
            }
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#2563EB',
            opacity: 0.3,
            width: 1.5
        },
        move: {
            enable: true,
            speed: 2.5,
            direction: 'none',
            random: true,
            straight: false,
            out_mode: 'out',
            bounce: false,
            attract: {
                enable: true,
                rotateX: 600,
                rotateY: 1200
            }
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: {
                enable: true,
                mode: 'grab'
            },
            onclick: {
                enable: true,
                mode: 'push'
            },
            resize: true
        },
        modes: {
            grab: {
                distance: 180,
                line_linked: {
                    opacity: 0.6
                }
            },
            push: {
                particles_nb: 6
            }
        }
    },
    retina_detect: true
});

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ==========================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            navMenu.classList.remove('active');

            // Update active link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// ==========================================
// MOBILE NAVIGATION TOGGLE
// ==========================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animate toggle button
    const spans = navToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// ==========================================
// TYPING EFFECT FOR HERO SECTION
// ==========================================
const typingText = document.querySelector('.typing-text');
const titles = [
    'Your Tax Savings Architect',
    'GST Optimization Specialist',
    'Strategic CFO Advisor',
    'Compliance Perfectionist',
    'Financial Growth Partner',
    'International Tax Expert'
];

let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
        typingText.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typingText.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentTitle.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        typingSpeed = 500; // Pause before next word
    }

    setTimeout(typeEffect, typingSpeed);
}

// Start typing effect
setTimeout(typeEffect, 1000);

// ==========================================
// COUNTERS ANIMATION
// ==========================================
const counters = document.querySelectorAll('.stat-number');
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const animateCounter = (counter) => {
    const target = parseInt(counter.getAttribute('data-count'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            counter.textContent = Math.ceil(current) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target + '+';
        }
    };

    updateCounter();
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

counters.forEach(counter => {
    counterObserver.observe(counter);
});

// ==========================================
// GSAP ANIMATIONS
// ==========================================
gsap.registerPlugin(ScrollTrigger);

// Hero Section Animations
gsap.from('.hero-content', {
    opacity: 0,
    x: -100,
    duration: 1,
    delay: 0.5,
    ease: 'power3.out'
});

gsap.from('.hero-image', {
    opacity: 0,
    x: 100,
    duration: 1,
    delay: 0.7,
    ease: 'power3.out'
});

// Floating badges animation
gsap.to('.floating-badge', {
    y: -20,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
    stagger: 0.3
});

// Service Cards Hover Effect
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, {
            y: -10,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Scroll Trigger Animations
gsap.utils.toArray('section').forEach((section, index) => {
    const heading = section.querySelector('.section-header');

    if (heading) {
        gsap.from(heading, {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power3.out'
        });
    }
});

// Timeline animation
gsap.from('.timeline-item', {
    scrollTrigger: {
        trigger: '.timeline',
        start: 'top 80%'
    },
    opacity: 0,
    x: -50,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
});

// Education cards animation
gsap.from('.education-card', {
    scrollTrigger: {
        trigger: '.education-grid',
        start: 'top 80%'
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.2,
    ease: 'back.out(1.7)'
});

// Skill tags animation
gsap.from('.skill-tag', {
    scrollTrigger: {
        trigger: '.skills-categories',
        start: 'top 80%'
    },
    opacity: 0,
    scale: 0.8,
    duration: 0.5,
    stagger: 0.05,
    ease: 'back.out(1.7)'
});

// Parallax effect for sections
gsap.utils.toArray('.service-card, .education-card, .skill-category').forEach(element => {
    gsap.to(element, {
        scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        y: -30,
        ease: 'none'
    });
});

// ==========================================
// AOS (Animate On Scroll) INITIALIZATION
// ==========================================
AOS.init({
    duration: 1000,
    once: false,
    mirror: true,
    offset: 100,
    easing: 'ease-in-out'
});

// ==========================================
// CONTACT FORM HANDLING (with Web3Forms Integration)
// ==========================================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;

        // Show loading state
        submitButton.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
        submitButton.disabled = true;

        try {
            // Submit to Web3Forms
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                // Success message
                formMessage.style.display = 'block';
                formMessage.className = 'form-message success';
                formMessage.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been sent successfully. I will get back to you soon.';

                // Reset form
                contactForm.reset();

                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            } else {
                // Error from Web3Forms API
                formMessage.style.display = 'block';
                formMessage.className = 'form-message error';
                formMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> Error: ' + (data.message || 'Form submission failed');
            }
        } catch (error) {
            // Network error or other issues
            const name = formData.get('name') || '';
            const email = formData.get('email') || '';
            const service = formData.get('service') || '';
            const message = formData.get('message') || '';
            const phone = formData.get('phone') || '';

            const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\nMessage:\n${message}`);
            const mailtoLink = `mailto:sonali_acc@outlook.com?subject=${encodeURIComponent('Portfolio Contact from ' + name)}&body=${mailtoBody}`;

            formMessage.style.display = 'block';
            formMessage.className = 'form-message error';
            formMessage.innerHTML = `
                <div style="margin-bottom: 15px;">
                    <i class="fas fa-exclamation-circle"></i> <strong>Something went wrong. Please try again.</strong>
                </div>
                <div style="font-size: 0.9rem; line-height: 1.6;">
                    <p style="margin-top: 15px;"><strong>Alternative ways to contact:</strong></p>
                    <div style="margin-top: 10px; display: flex; gap: 10px; flex-wrap: wrap;">
                        <a href="${mailtoLink}" style="background: var(--gradient-primary); color: white; padding: 10px 20px; border-radius: 6px; text-decoration: none; display: inline-flex; align-items: center; gap: 8px;">
                            <i class="fas fa-envelope"></i> Email Directly
                        </a>
                    </div>
                </div>
            `;
        } finally {
            // Reset button
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }
    });
}

// ==========================================
// BACK TO TOP BUTTON
// ==========================================
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==========================================
// ACTIVE NAVIGATION HIGHLIGHT ON SCROLL
// ==========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNavigation() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ==========================================
// CURSOR EFFECT (Optional - for desktop)
// ==========================================
if (window.innerWidth > 768) {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        width: 20px;
        height: 20px;
        border: 2px solid #6C63FF;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.1s ease;
        display: none;
    `;
    document.body.appendChild(cursor);

    const cursorFollower = document.createElement('div');
    cursorFollower.className = 'cursor-follower';
    cursorFollower.style.cssText = `
        width: 8px;
        height: 8px;
        background: #6C63FF;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.15s ease;
        display: none;
    `;
    document.body.appendChild(cursorFollower);

    document.addEventListener('mousemove', (e) => {
        cursor.style.display = 'block';
        cursorFollower.style.display = 'block';

        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });

        gsap.to(cursorFollower, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3
        });
    });

    // Cursor hover effects
    document.querySelectorAll('a, button, .service-card, .skill-tag').forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursor.style.borderColor = '#FF6584';
            cursorFollower.style.transform = 'scale(1.5)';
            cursorFollower.style.background = '#FF6584';
        });

        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.borderColor = '#6C63FF';
            cursorFollower.style.transform = 'scale(1)';
            cursorFollower.style.background = '#6C63FF';
        });
    });
}

// ==========================================
// IMAGE LAZY LOADING
// ==========================================
const images = document.querySelectorAll('img');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

images.forEach(img => {
    imageObserver.observe(img);
});

// ==========================================
// PREVENT SCROLL JANK
// ==========================================
let ticking = false;
let lastKnownScrollPosition = 0;

function handleScroll(scrollPos) {
    // Your scroll handling code here
}

document.addEventListener('scroll', () => {
    lastKnownScrollPosition = window.scrollY;

    if (!ticking) {
        window.requestAnimationFrame(() => {
            handleScroll(lastKnownScrollPosition);
            ticking = false;
        });

        ticking = true;
    }
});

// ==========================================
// CONSOLE MESSAGE (Easter Egg)
// ==========================================
console.log('%c👋 Hello Developer!', 'font-size: 20px; font-weight: bold; color: #6C63FF;');
console.log('%cLooking for someone skilled in accounting and business consulting?', 'font-size: 14px; color: #B8B8D1;');
console.log('%cContact Sonali at: sonali_acc@outlook.com', 'font-size: 14px; color: #4ECDC4; font-weight: bold;');

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================
// Debounce function for resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle window resize
const handleResize = debounce(() => {
    // Refresh AOS
    AOS.refresh();

    // Refresh ScrollTrigger
    ScrollTrigger.refresh();
}, 250);

window.addEventListener('resize', handleResize);

// ==========================================
// ACCESSIBILITY IMPROVEMENTS
// ==========================================
// Skip to main content
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// ==========================================
// EASTER EGG - Konami Code
// ==========================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join('') === konamiSequence.join('')) {
        // Activate special effect
        document.body.style.animation = 'rainbow 2s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
            alert('🎉 You found the secret! Contact Sonali for exclusive consulting rates!');
        }, 2000);
    }
});

// Rainbow animation for easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

console.log('%c🎮 Psst... Try the Konami Code!', 'font-size: 12px; color: #FF6584;');
// ==========================================
// THEME SWITCHER - Jelly Toggle
// ==========================================
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme') || 'dark';
body.classList.add(savedTheme + '-theme');
if (savedTheme === 'light') {
    themeToggle.checked = true;
}

themeToggle.addEventListener('change', () => {
    if (themeToggle.checked) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        localStorage.setItem('theme', 'light');

        // Animate theme transition
        body.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');

        body.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    }

    // Add jelly effect
    const label = document.querySelector('.theme-toggle-label');
    label.style.transform = 'scale(1.1)';
    setTimeout(() => {
        label.style.transform = 'scale(1)';
    }, 200);
});

// ==========================================
// INTERACTIVE STAT SLIDERS
// ==========================================
function createInteractiveStats() {
    const statItems = document.querySelectorAll('.stat-item');

    statItems.forEach((item, index) => {
        const statNumber = item.querySelector('.stat-number');
        const statBar = item.querySelector('.stat-bar-fill');

        // Make stats interactive on hover
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-5px) scale(1.05)';
            if (statBar) {
                statBar.style.width = '100%';
                statBar.style.boxShadow = '0 0 30px rgba(37, 99, 235, 0.8)';
            }
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0) scale(1)';
            if (statBar) {
                statBar.style.boxShadow = '';
            }
        });
    });
}

// Initialize after page load
setTimeout(createInteractiveStats, 2000);

// ==========================================
// 3D CARD FLIP ENHANCEMENTS
// ==========================================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    let isFlipped = false;

    card.addEventListener('click', (e) => {
        // Prevent flip if clicking on link
        if (e.target.closest('.service-link')) {
            return;
        }

        const inner = card.querySelector('.service-card-inner');
        if (inner) {
            isFlipped = !isFlipped;
            if (isFlipped) {
                inner.style.transform = 'rotateY(180deg)';
            } else {
                inner.style.transform = 'rotateY(0deg)';
            }
        }
    });

    // Add touch support for mobile
    card.addEventListener('touchstart', () => {
        card.classList.add('touch-active');
    });
});

// ==========================================
// GLASS MORPHISM SCROLL EFFECT
// ==========================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const glassCards = document.querySelectorAll('.glass-card');

    glassCards.forEach((card, index) => {
        const cardTop = card.offsetTop;
        const cardHeight = card.offsetHeight;

        if (scrolled > cardTop - window.innerHeight + cardHeight / 2) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
});

// ==========================================
// LIQUID GLOW ANIMATION ON SCROLL
// ==========================================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');

            // Add stagger effect
            const delay = Array.from(entry.target.parentElement.children).indexOf(entry.target) * 100;
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }, delay);
        }
    });
}, {
    threshold: 0.1
});

// Observe all service cards
document.querySelectorAll('.service-card').forEach(card => {
    observer.observe(card);
});

// ==========================================
// BLOB BACKGROUND PARALLAX
// ==========================================
const blobs = document.querySelectorAll('.blob');

window.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    blobs.forEach((blob, index) => {
        const speed = (index + 1) * 20;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;

        blob.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ==========================================
// ENHANCED SHIMMER EFFECT
// ==========================================
document.querySelectorAll('.glass-shimmer').forEach(element => {
    element.addEventListener('mouseenter', () => {
        element.style.overflow = 'hidden';
    });
});

// ==========================================
// PERFORMANCE MONITORING
// ==========================================
if (window.performance) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`%c⚡ Page loaded in ${pageLoadTime}ms`, 'color: #10B981; font-weight: bold;');
    });
}

// ==========================================
// SMOOTH INTERACTIONS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);

            // Add smooth scroll with easing
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Add visual feedback
            target.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                target.style.animation = '';
            }, 500);
        }
    });
});

console.log('%c✨ All modern interactive features loaded!', 'color: #F59E0B; font-weight: bold; font-size: 14px;');
console.log('%c🎨 Features: Theme Switcher | 3D Cards | Morphing Blobs | Glass Morphism | Interactive Stats', 'color: #8B5CF6; font-size: 12px;');