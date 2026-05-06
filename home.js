// AOS init
AOS.init({ duration: 800, once: true, offset: 100 });

// Smooth scroll to top
const scrollBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
    if (window.scrollY > 400) scrollBtn.classList.add('show');
    else scrollBtn.classList.remove('show');
});
scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Count-up animation on stats
const counters = document.querySelectorAll('.count-up');
const countUp = (counter) => {
    const target = +counter.getAttribute('data-target');
    let current = 0;
    const increment = target / 50;
    const update = () => {
        current += increment;
        if (current < target) {
            counter.innerText = Math.ceil(current);
            requestAnimationFrame(update);
        } else {
            counter.innerText = target;
        }
    };
    update();
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            countUp(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });
counters.forEach(counter => observer.observe(counter));