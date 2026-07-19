document.addEventListener('DOMContentLoaded', () => {
    const productCards = document.querySelectorAll('.product-card');
    
    // Staggered entrance animation
    productCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animation = `fadeInScale 0.6s ease ${index * 0.08}s forwards`;
    });

    // Intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `fadeInScale 0.6s ease ${index * 0.08}s forwards`;
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    productCards.forEach(card => observer.observe(card));

    // Interactive animations
    productCards.forEach(card => {
        const icon = card.querySelector('.product-icon');
        
        card.addEventListener('mouseenter', () => {
            if (icon) {
                icon.style.animation = 'iconBounce 0.6s ease infinite';
            }
        });

        card.addEventListener('mouseleave', () => {
            if (icon) {
                icon.style.animation = 'none';
            }
        });
    });

    // CTA link interactions
    const ctaLinks = document.querySelectorAll('.cta-link, .btn-primary');
    
    ctaLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Create ripple effect
            const rect = link.getBoundingClientRect();
            const ripple = document.createElement('span');
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            link.style.position = 'relative';
            link.style.overflow = 'hidden';
            link.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInScale {
        from {
            opacity: 0;
            transform: scale(0.95);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    @keyframes iconBounce {
        0%, 100% {
            transform: scale(1.15) translateY(0);
        }
        50% {
            transform: scale(1.15) translateY(-8px);
        }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: rippleExpand 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleExpand {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
