/* ============================================
   SERVICE CARDS INTERACTIONS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    const ctaButton = document.querySelector('.cta-button');
    
    // Enhanced card interactions with ripple effect
    serviceCards.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            // Add slight stagger effect
            serviceCards.forEach((c, i) => {
                if (i !== index) {
                    c.style.opacity = '0.8';
                    c.style.filter = 'blur(0.5px)';
                }
            });
        });

        card.addEventListener('mouseleave', function() {
            serviceCards.forEach((c) => {
                c.style.opacity = '1';
                c.style.filter = 'blur(0)';
            });
        });

        // Add ripple effect on click
        card.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            const rect = card.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            // Add ripple styles dynamically
            if (!document.querySelector('style[data-ripple]')) {
                const style = document.createElement('style');
                style.setAttribute('data-ripple', 'true');
                style.textContent = `
                    .ripple {
                        position: absolute;
                        border-radius: 50%;
                        background: rgba(245, 130, 31, 0.6);
                        transform: scale(0);
                        animation: rippleAnimation 0.6s ease-out;
                        pointer-events: none;
                    }
                    @keyframes rippleAnimation {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }

            card.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // CTA Button hover ripple
    if (ctaButton) {
        ctaButton.addEventListener('mousemove', function(e) {
            const rect = ctaButton.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            ctaButton.style.setProperty('--mouse-x', x + 'px');
            ctaButton.style.setProperty('--mouse-y', y + 'px');
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'none';
                setTimeout(() => {
                    entry.target.style.animation = '';
                }, 10);
            }
        });
    }, observerOptions);

    serviceCards.forEach(card => {
        observer.observe(card);
    });

    // Add keyboard navigation support
    serviceCards.forEach(card => {
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                const link = this.querySelector('.card-link');
                if (link) {
                    link.click();
                }
            }
        });
    });
});

/* ============================================
   PERFORMANCE OPTIMIZATION
   ============================================ */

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

// Handle responsive behavior
window.addEventListener('resize', debounce(function() {
    const cards = document.querySelectorAll('.service-card');
    if (window.innerWidth < 768) {
        cards.forEach(card => {
            card.style.opacity = '1';
            card.style.filter = 'blur(0)';
        });
    }
}, 250));

/* ============================================
   ACCESSIBILITY ENHANCEMENTS
   ============================================ */

// Focus management for cards
const cards = document.querySelectorAll('.service-card');
cards.forEach((card, index) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Service card ${index + 1}`);
    
    card.addEventListener('focus', function() {
        this.style.outline = '3px solid #F5821F';
        this.style.outlineOffset = '2px';
    });

    card.addEventListener('blur', function() {
        this.style.outline = 'none';
    });
});
