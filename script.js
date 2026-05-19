/* =============================
   PARTICLES
   ============================= */
const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');
let particles = [];

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

function mkParticle() {
  const palette = ['#00d4ff', '#7c3aed', '#ffffff'];
  return {
    x:  Math.random() * canvas.width,
    y:  Math.random() * canvas.height,
    r:  Math.random() * 1.4 + 0.4,
    dx: (Math.random() - 0.5) * 0.28,
    dy: (Math.random() - 0.5) * 0.28,
    a:  Math.random() * 0.45 + 0.08,
    c:  palette[Math.floor(Math.random() * palette.length)],
  };
}

function initParticles() {
  particles = [];
  const n = Math.min(160, Math.floor(canvas.width * canvas.height / 7500));
  for (let i = 0; i < n; i++) particles.push(mkParticle());
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width)  p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.c;
    ctx.globalAlpha = p.a;
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 110) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = '#00d4ff';
        ctx.globalAlpha  = (1 - d / 110) * 0.07;
        ctx.lineWidth    = 0.5;
        ctx.stroke();
      }
    }
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawParticles);
}

resize();
initParticles();
drawParticles();
window.addEventListener('resize', () => { resize(); initParticles(); });

/* =============================
   TYPING ANIMATION
   ============================= */
const phrases = [
  'Flutter Apps',
  'AI Solutions',
  'Web Experiences',
  'Data Pipelines',
  'RAG Systems',
  'MERN Projects',
  'Smart Scrapers',
];

let pIdx = 0, cIdx = 0, deleting = false;
const typingEl = document.getElementById('typing-text');

function type() {
  const cur = phrases[pIdx];
  if (deleting) {
    typingEl.textContent = cur.slice(0, --cIdx);
  } else {
    typingEl.textContent = cur.slice(0, ++cIdx);
  }

  let delay = deleting ? 55 : 95;
  if (!deleting && cIdx === cur.length) { delay = 2200; deleting = true; }
  else if (deleting && cIdx === 0)      { deleting = false; pIdx = (pIdx + 1) % phrases.length; delay = 420; }
  setTimeout(type, delay);
}
type();

/* =============================
   NAVBAR SCROLL EFFECT
   ============================= */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 48);
});

/* =============================
   MOBILE MENU
   ============================= */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
let menuOpen = false;

function toggleMenu(open) {
  menuOpen = open;
  mobileMenu.classList.toggle('open', open);
  const [s1, s2, s3] = hamburger.querySelectorAll('span');
  if (open) {
    s1.style.transform = 'rotate(45deg) translate(5px,5px)';
    s2.style.opacity   = '0';
    s3.style.transform = 'rotate(-45deg) translate(5px,-5px)';
  } else {
    s1.style.transform = s3.style.transform = '';
    s2.style.opacity   = '';
  }
}

hamburger.addEventListener('click', () => toggleMenu(!menuOpen));

function closeMobileMenu() { toggleMenu(false); }

/* =============================
   SCROLL REVEAL
   ============================= */
const revealTargets = document.querySelectorAll(
  '.proj-card, .skill-col, .mini-card, .contact-item, .about-bio, .about-cards, .section-head, .contact-form, .contact-links'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealTargets.forEach(el => revealObserver.observe(el));

/* =============================
   STAT COUNTER
   ============================= */
const statEls = document.querySelectorAll('.stat-num');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const target = +entry.target.dataset.target;
    let cur = 0;
    const step = target / 50;
    const t = setInterval(() => {
      cur = Math.min(cur + step, target);
      entry.target.textContent = Math.floor(cur);
      if (cur >= target) clearInterval(t);
    }, 38);
    counterObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });

statEls.forEach(el => counterObserver.observe(el));

/* =============================
   SKILL BAR ANIMATION
   ============================= */
const barFills = document.querySelectorAll('.bar-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const w = entry.target.dataset.w;
    setTimeout(() => { entry.target.style.width = w + '%'; }, 300);
    barObserver.unobserve(entry.target);
  });
}, { threshold: 0.3 });

barFills.forEach(el => barObserver.observe(el));

/* =============================
   ACTIVE NAV LINK
   ============================= */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => navObserver.observe(s));

/* =============================
   CONTACT FORM
   ============================= */
const form   = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name    = document.getElementById('f-name').value.trim();
  const email   = document.getElementById('f-email').value.trim();
  const subject = document.getElementById('f-subject').value.trim();
  const msg     = document.getElementById('f-msg').value.trim();

  const body = `Hi Shaiq,\n\nMy name is ${name} (${email}).\n\n${msg}`;
  window.location.href = `mailto:shaiqparacha123@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  status.textContent = 'Opening your email client...';
  setTimeout(() => { status.textContent = ''; }, 4000);
});
