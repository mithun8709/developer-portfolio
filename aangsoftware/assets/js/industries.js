document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.industry-card');
    
    // Staggered animation on load
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animation = `slideInUp 0.6s ease ${index * 0.1}s forwards`;
    });

    // Interactive card animations
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.animation = 'none';
            void this.offsetWidth;
            this.style.animation = 'hover 0.4s ease forwards';
        });
    });

    // Intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);

    cards.forEach(card => observer.observe(card));
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(40px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes hover {
        from {
            transform: translateY(0);
        }
        to {
            transform: translateY(-8px);
        }
    }
    
    .industry-card.in-view {
        animation: slideInUp 0.6s ease forwards;
    }
`;
document.head.appendChild(style);
