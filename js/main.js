// ─── SCROLL REVEAL ───
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => observer.observe(el));

// ─── MARQUEE DUPLICATION ───
const track = document.querySelector('.marquee-track');
track.innerHTML += track.innerHTML;

// ─── SUBTLE CURSOR GLOW EFFECT ───
const hero = document.querySelector('.hero');

hero.addEventListener('mousemove', (e) => {
  const rect = hero.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  hero.style.setProperty('--mx', x + 'px');
  hero.style.setProperty('--my', y + 'px');
});
