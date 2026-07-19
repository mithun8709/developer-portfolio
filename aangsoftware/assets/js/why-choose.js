// ============================================
// GLASS ECOSYSTEM - Premium Interactions
// ============================================

class GlassEcosystem {
    constructor() {
        this.cards = document.querySelectorAll('.glass-card');
        this.orb = document.querySelector('.center-orb-wrapper');
        this.container = document.querySelector('.ecosystem-container');
        this.connectionLines = document.querySelectorAll('.connection-line');
        this.init();
    }

    init() {
        this.setupCardHovers();
        this.setupMouseParallax();
        this.setupScrollAnimation();
        this.setupConnectionPulse();
    }

    setupCardHovers() {
        this.cards.forEach((card, index) => {
            card.addEventListener('mouseenter', () => {
                this.onCardEnter(card, index);
            });

            card.addEventListener('mouseleave', () => {
                this.onCardLeave(card);
            });
        });
    }

    onCardEnter(card, index) {
        // Card hover state
        card.style.transform = card.style.transform.replace(/translateY\([^)]*\)/, '');
        
        // Pulse the orb
        this.orb.style.animation = 'none';
        setTimeout(() => {
            this.orb.style.animation = 'orbPulse 0.6s ease-out';
        }, 10);

        // Glow the connection nodes
        const nodes = document.querySelectorAll('.node');
        nodes.forEach((node, i) => {
            if (i === index) {
                node.style.filter = 'drop-shadow(0 0 8px #F5821F)';
                node.style.transform = 'scale(1.5)';
            }
        });
    }

    onCardLeave(card) {
        // Reset connection nodes
        const nodes = document.querySelectorAll('.node');
        nodes.forEach((node) => {
            node.style.filter = 'drop-shadow(0 0 4px #F5821F)';
            node.style.transform = 'scale(1)';
        });
    }

    setupMouseParallax() {
        if (window.innerWidth < 768) return; // Disable on mobile
        
        document.addEventListener('mousemove', (e) => {
            const rect = this.container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            // Subtle parallax on cards
            this.cards.forEach((card) => {
                const offsetX = x * 8;
                const offsetY = y * 8;
                card.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
            });

            // Subtle parallax on orb
            const orbOffsetX = -x * 4;
            const orbOffsetY = -y * 4;
            this.orb.style.transform = `translate(calc(-50% + ${orbOffsetX}px), calc(-50% + ${orbOffsetY}px))`;
        });
    }

    setupScrollAnimation() {
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                }
            });
        }, observerOptions);

        this.cards.forEach((card) => {
            observer.observe(card);
        });
    }

    setupConnectionPulse() {
        // Animate data pulse along connections
        this.animateConnectionPulse();
    }

    animateConnectionPulse() {
        let pulsePosition = 0;
        const pulseSpeed = 0.02;

        const animate = () => {
            pulsePosition = (pulsePosition + pulseSpeed) % 1;

            this.connectionLines.forEach((line) => {
                // Calculate pulse position along line
                const x1 = parseFloat(line.getAttribute('x1'));
                const y1 = parseFloat(line.getAttribute('y1'));
                const x2 = parseFloat(line.getAttribute('x2'));
                const y2 = parseFloat(line.getAttribute('y2'));

                const pulseX = x1 + (x2 - x1) * pulsePosition;
                const pulseY = y1 + (y2 - y1) * pulsePosition;

                // Update line opacity for pulsing effect
                const opacity = 0.3 + Math.sin(pulsePosition * Math.PI * 2) * 0.2;
                line.style.opacity = opacity;
            });

            requestAnimationFrame(animate);
        };

        animate();
    }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    new GlassEcosystem();
});

// CTA Button ripple effect
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
}

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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
