document.addEventListener('DOMContentLoaded', () => {
    // Reveal elements on scroll using Intersection Observer
    const reveals = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    // Add interactivity to timeline cards
    const timelineCards = document.querySelectorAll('.timeline-content');
    timelineCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'scale(1.02) translateY(-5px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'none';
        });
    });

    // Optional: Dynamic background glow following mouse (subtle effect)
    const body = document.body;
    document.addEventListener('mousemove', (e) => {
        // Calculate percentages
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        // This gives a subtle dynamic shift to the background grid mask based on mouse movement
        const grid = document.querySelector('.bg-grid');
        if (grid) {
            grid.style.maskImage = `radial-gradient(circle at ${x * 100}% ${y * 100}%, black, transparent 80%)`;
            grid.style.webkitMaskImage = `radial-gradient(circle at ${x * 100}% ${y * 100}%, black, transparent 80%)`;
        }
    });

    // Add glitch effect on clicking the main CTA
    const ctaButton = document.querySelector('.hero-cta .btn');
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            // Scroll to target manually if needed, or rely on CSS smooth scrolling
            this.style.filter = 'hue-rotate(90deg)';
            setTimeout(() => {
                this.style.filter = 'hue-rotate(0deg)';
            }, 300);
        });
    }
});
