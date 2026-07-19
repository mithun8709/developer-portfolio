/**
 * Timeline Scroll Animations
 * Intersection Observer for scroll-triggered reveals
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Intersection Observer
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    // Observe all timeline steps
    const timelineSteps = document.querySelectorAll('.timeline-step');
    timelineSteps.forEach((step) => {
        step.classList.add('scroll-reveal');
        observer.observe(step);
    });

    // Parallax effect on scroll
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const illustrations = document.querySelectorAll('.timeline-illustration img');
        
        illustrations.forEach((img, index) => {
            const speed = 0.5 + (index * 0.05);
            img.style.transform = `translateY(${scrollY * speed * 0.05}px)`;
        });
    });

    // Smooth scroll to CTA sections
    const ctaLinks = document.querySelectorAll('.step-cta');
    ctaLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // Can be connected to actual pages or sections
            console.log('CTA clicked:', e.target.textContent);
        });
    });

    // Add ripple effect on button hover
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach((btn) => {
        btn.addEventListener('mouseenter', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: radial-gradient(circle, rgba(255, 255, 255, 0.5), transparent);
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                animation: rippleAnimation 0.6s ease-out;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add animation for ripple effect
    if (!document.querySelector('style[data-ripple-animation]')) {
        const style = document.createElement('style');
        style.setAttribute('data-ripple-animation', '');
        style.textContent = `
            @keyframes rippleAnimation {
                from {
                    opacity: 1;
                    transform: scale(0);
                }
                to {
                    opacity: 0;
                    transform: scale(1);
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Counter animation on scroll (if needed for stats)
    function animateCounter(element, target, duration = 2000) {
        let current = 0;
        const increment = target / (duration / 16);
        const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(counter);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    // Observe counters if they exist
    const counterElements = document.querySelectorAll('[data-counter]');
    if (counterElements.length > 0) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
                    const target = parseInt(entry.target.getAttribute('data-counter'));
                    animateCounter(entry.target, target);
                    entry.target.setAttribute('data-animated', 'true');
                }
            });
        }, { threshold: 0.5 });

        counterElements.forEach((el) => counterObserver.observe(el));
    }

    // Log when all steps are visible
    console.log('[v0] Timeline initialized with ' + timelineSteps.length + ' steps');
});

// Smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';
