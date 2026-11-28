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

// Lightbox galería por proyecto
const galleries = {
  'invasion51': { title: 'Invasion 51', count: 7 },
  'ama-manchakuychu': { title: 'Ama_Manchakuychu', count: 7 },
  'war-of-the-depins': { title: 'War_of_The_Depins', count: 9 },
  'reaction-domino': { title: 'Reaction Domino', count: 6 },
};

function imagesFor(project) {
  const g = galleries[project];
  const arr = [];
  for (let i = 1; i <= g.count; i++) arr.push(`images/${project}/img${i}.png`);
  return arr;
}

const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCounter = document.getElementById('lbCounter');
const lbThumbs = document.getElementById('lbThumbs');
let currentImages = [];
let currentIndex = 0;

function openLightbox(project) {
  currentImages = imagesFor(project);
  currentIndex = 0;
  renderLightbox();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
function renderLightbox() {
  lbImg.src = currentImages[currentIndex];
  lbCounter.textContent = `${currentIndex + 1} / ${currentImages.length}`;
  lbThumbs.innerHTML = '';
  currentImages.forEach((src, i) => {
    const t = document.createElement('img');
    t.src = src;
    if (i === currentIndex) t.classList.add('active');
    t.addEventListener('click', () => { currentIndex = i; renderLightbox(); });
    lbThumbs.appendChild(t);
  });
}
function nextImg() { currentIndex = (currentIndex + 1) % currentImages.length; renderLightbox(); }
function prevImg() { currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length; renderLightbox(); }

document.querySelectorAll('.gallery-trigger').forEach(el => {
  el.addEventListener('click', () => openLightbox(el.dataset.project));
});
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbNext').addEventListener('click', nextImg);
document.getElementById('lbPrev').addEventListener('click', prevImg);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') nextImg();
  if (e.key === 'ArrowLeft') prevImg();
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
