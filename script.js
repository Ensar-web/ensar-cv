// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Reveal Elements on Scroll
const revealElements = document.querySelectorAll('section, .skill-card, .project-card, .timeline-item');

// Initially add reveal class
revealElements.forEach(el => {
    el.classList.add('reveal');
});

function reveal() {
    var windowHeight = window.innerHeight;
    var elementVisible = 150;

    revealElements.forEach(el => {
        var elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', reveal);
// Trigger once on load
reveal();

// Active Nav Link highlight
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 300)) {
            current = section.getAttribute('id');
        }
    });

    // Sayfanın en altına gelindiğinde iletişim sekmesini aktif yap
    if ((window.innerHeight + Math.round(window.scrollY)) >= document.body.offsetHeight - 50) {
        current = 'contact';
    }

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Mobile menu toggle (simple version for now)
const hamburger = document.querySelector('.hamburger');
const navLinksContainer = document.querySelector('.nav-links');

if(hamburger) {
    hamburger.addEventListener('click', () => {
        if(navLinksContainer.style.display === 'flex') {
            navLinksContainer.style.display = 'none';
        } else {
            navLinksContainer.style.display = 'flex';
            navLinksContainer.style.flexDirection = 'column';
            navLinksContainer.style.position = 'absolute';
            navLinksContainer.style.top = '100%';
            navLinksContainer.style.left = '0';
            navLinksContainer.style.width = '100%';
            navLinksContainer.style.background = 'rgba(10, 10, 15, 0.95)';
            navLinksContainer.style.padding = '2rem';
            navLinksContainer.style.borderBottom = '1px solid rgba(255, 255, 255, 0.08)';
        }
    });
}
