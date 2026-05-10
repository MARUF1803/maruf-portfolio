// Custom Cursor Follower
const cursor = document.querySelector('.cursor-follower');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Cursor follower styles
Object.assign(cursor.style, {
    position: 'fixed',
    width: '20px',
    height: '20px',
    background: 'rgba(14, 165, 233, 0.3)',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: '9999',
    transform: 'translate(-50%, -50%)',
    transition: 'transform 0.1s ease-out, width 0.3s, height 0.3s',
    backdropFilter: 'blur(2px)'
});

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.glass-card, .section-header, .tech-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Dynamic Navbar Background
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.glass-nav');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(5, 7, 10, 0.95)';
        nav.style.padding = '0.8rem 0';
    } else {
        nav.style.background = 'rgba(5, 7, 10, 0.8)';
        nav.style.padding = '1.2rem 0';
    }
});
