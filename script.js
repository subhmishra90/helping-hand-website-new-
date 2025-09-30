// Helper: throttle
function throttle(fn, wait) {
    let last = 0;
    return function (...args) {
        const now = Date.now();
        if (now - last >= wait) {
            last = now;
            fn.apply(this, args);
        }
    };
}

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#navMenu');
if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });
}

// Smooth scroll for anchor links
document.addEventListener('click', (e) => {
    const target = e.target;
    if (target.matches('a[href^="#"]')) {
        e.preventDefault();
        const id = target.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});

// Animated counters when visible
const counterEls = document.querySelectorAll('[data-count-to], .count');
if (counterEls.length) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const to = Number(el.getAttribute('data-count-to') || el.textContent || 0);
            const duration = 1400;
            const start = performance.now();
            function animate(now) {
                const progress = Math.min((now - start) / duration, 1);
                const value = Math.floor(progress * to);
                el.textContent = value.toLocaleString();
                if (progress < 1) requestAnimationFrame(animate);
            }
            requestAnimationFrame(animate);
            obs.unobserve(el);
        });
    }, { threshold: 0.3 });
    counterEls.forEach(el => observer.observe(el));
}

// Carousel
const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.slide');
const prev = document.querySelector('.carousel-nav.prev');
const next = document.querySelector('.carousel-nav.next');
let index = 0;

function updateCarousel(i) {
    index = (i + slides.length) % slides.length;
    const active = slides[index];
    slides.forEach(s => s.classList.remove('active'));
    active.classList.add('active');
    active.scrollIntoView({ inline: 'center', behavior: 'smooth', block: 'nearest' });
}
if (prev && next && slides.length) {
    prev.addEventListener('click', () => updateCarousel(index - 1));
    next.addEventListener('click', () => updateCarousel(index + 1));
    setInterval(() => updateCarousel(index + 1), 6000);
}

// Contact form (demo only)
const form = document.querySelector('.form');
if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const status = form.querySelector('.form-status');
        status.textContent = 'Sending...';
        await new Promise(r => setTimeout(r, 900));
        status.textContent = 'Thanks! We will reach out shortly.';
        form.reset();
    });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();



