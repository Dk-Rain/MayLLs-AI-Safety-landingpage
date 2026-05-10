// Start script.js
document.addEventListener('DOMContentLoaded', () => {
    // Scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(element => {
        observer.observe(element);
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }));
    }

    // Canvas logic removed because background uses GIF
});
window.openPopup = () => {
    document.getElementById('registration-popup').classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closePopup = () => {
    document.getElementById('registration-popup').classList.remove('active');
    document.body.style.overflow = '';
};

window.closeAdPopup = () => {
    const adPopup = document.getElementById('ad-popup');
    if (adPopup) adPopup.classList.remove('active');
    document.body.style.overflow = '';
};

window.addEventListener('load', () => {
    // Show Ad popup after a short delay on page load
    setTimeout(() => {
        const adPopup = document.getElementById('ad-popup');
        if (adPopup) {
            adPopup.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }, 500); 
});

document.addEventListener('click', (e) => {
    const regPopup = document.getElementById('registration-popup');
    const adPopup = document.getElementById('ad-popup');
    
    if (e.target === regPopup) {
        closePopup();
    }
    if (e.target === adPopup) {
        closeAdPopup();
    }
});
// End script.js
