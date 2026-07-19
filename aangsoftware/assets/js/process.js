document.addEventListener('DOMContentLoaded', () => {
    const steps = document.querySelectorAll('.process-step');
    
    // Staggered animation on load
    steps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.animation = `slideIn 0.6s ease ${index * 0.12}s forwards`;
    });

    // Timeline animation
    const timelineLine = document.querySelector('.timeline-line');
    if (timelineLine) {
        timelineLine.style.animation = 'drawTimeline 1.5s ease-out forwards';
    }

    // Intersection observer for sequential animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                const delay = index * 0.1;
                entry.target.style.animation = `slideIn 0.6s ease ${delay}s forwards`;
            }
        });
    }, observerOptions);

    steps.forEach(step => observer.observe(step));

    // Interactive hover effects
    steps.forEach(step => {
        const content = step.querySelector('.step-content');
        const indicator = step.querySelector('.step-indicator');

        if (content && indicator) {
            step.addEventListener('mouseenter', () => {
                indicator.style.transform = 'scale(1.15)';
                content.style.transform = 'translateY(-8px)';
            });

            step.addEventListener('mouseleave', () => {
                indicator.style.transform = 'scale(1)';
                content.style.transform = 'translateY(0)';
            });
        }
    });
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes drawTimeline {
        from {
            height: 0;
        }
        to {
            height: calc(100% - 120px);
        }
    }
    
    .step-indicator {
        transition: transform 0.3s ease;
    }
    
    .step-content {
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(style);
