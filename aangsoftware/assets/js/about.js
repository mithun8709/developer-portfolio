/**
 * About Section - Counter Animations & Interactions
 */

document.addEventListener('DOMContentLoaded', function() {
  // Counter Animation Function
  function animateCounter() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Adjust speed (lower = faster)

    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      let count = 0;
      
      const increment = Math.ceil(target / (speed / 30));

      const updateCount = () => {
        if (count < target) {
          count += increment;
          if (count > target) count = target;
          counter.textContent = count;
          requestAnimationFrame(updateCount);
        } else {
          counter.textContent = target;
        }
      };

      // Use Intersection Observer to trigger animation when in view
      const observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !counter.dataset.animated) {
              counter.dataset.animated = 'true';
              updateCount();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );

      observer.observe(counter);
    });
  }

  // Smooth Scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Load navbar from index
  const navbarPlaceholder = document.getElementById('navbar-placeholder');
  if (navbarPlaceholder) {
    fetch('../index.html')
      .then(response => response.text())
      .then(html => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const navbar = doc.querySelector('nav');
        if (navbar) {
          navbarPlaceholder.innerHTML = navbar.outerHTML;
        }
      })
      .catch(err => console.log('Navbar load info:', err));
  }

  // Initialize counters
  animateCounter();

  // Lazy load images
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.src; // Trigger load
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
      imageObserver.observe(img);
    });
  }

  // Add parallax effect to illustration on scroll
  const illustration = document.querySelector('.about-illustration');
  if (illustration) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const rect = illustration.parentElement.getBoundingClientRect();
      
      // Only apply parallax when element is in view
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const yPos = (scrolled - rect.top) * 0.3;
        illustration.style.transform = `translateY(${yPos}px)`;
      }
    });
  }

  // Add fade-in animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe cards and badges
  document.querySelectorAll('.stat-card, .trust-badge, .tech-box, .mission-vision-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });
});

// Debounce function for performance
function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

// Throttle function for scroll events
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
