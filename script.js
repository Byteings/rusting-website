// Simple script for the Rusting website
// Can add interactive features later

// Check for theme preference
document.addEventListener('DOMContentLoaded', function() {
    // Initialize any interactive elements here
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Simple smooth scroll behavior
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});