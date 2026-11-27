// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form (front-end only; wire to a backend or service like Formspree)
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  status.textContent = `¡Gracias ${data.name}! Tu mensaje fue recibido (demo).`;
  form.reset();
});

// Animate skill bars on scroll
const bars = document.querySelectorAll('.bar-fill');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const w = el.style.width;
      el.style.width = '0%';
      requestAnimationFrame(() => { el.style.width = w; });
      observer.unobserve(el);
    }
  });
}, { threshold: 0.4 });
bars.forEach(b => observer.observe(b));
