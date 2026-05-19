function svgIcon(id, cls = '') {
  return `<svg class="svg-icon ${cls}"><use href="assets/icons.svg#${id}"/></svg>`;
}

const langStats = {
  Java: { count: 12, color: '#e76f00', icon: 'coffee' },
  HTML: { count: 7, color: '#e34c26', icon: 'globe' },
  TypeScript: { count: 2, color: '#3178c6', icon: 'book' },
  JavaScript: { count: 1, color: '#f7df1e', icon: 'jsdiamond' },
  Python: { count: 1, color: '#3776AB', icon: 'snake' }
};
const totalLangs = Object.values(langStats).reduce((s, l) => s + l.count, 0);

const projects = [
  {
    name: 'Chat Encriptado',
    repo: 'MP09_Chat-Encriptado',
    desc: 'Sistema de chat con encriptación de mensajes en Java.',
    lang: 'Java',
    icon: 'lock'
  },
  {
    name: 'Wordle Game TCP',
    repo: 'WordleGameTCP',
    desc: 'Wordle multijugador con conexión TCP/IP en Java.',
    lang: 'Java',
    icon: 'gamepad'
  },
  {
    name: 'FlappyBird Mejoras',
    repo: 'FlappyBird_Mejoras',
    desc: 'Versión mejorada del clásico con nuevas mecánicas.',
    lang: 'Java',
    icon: 'bird'
  },
  {
    name: "Monroy's Recipes",
    repo: 'MonroysRecipes',
    desc: 'App de recetas con interfaz interactiva.',
    lang: 'Java',
    icon: 'cooking'
  },
  {
    name: 'Lista de Tareas',
    repo: 'lista-tareas',
    desc: 'To-do list interactiva con JavaScript vanilla.',
    lang: 'JavaScript',
    icon: 'check'
  },
  {
    name: 'Maravillas del Mundo',
    repo: 'maravillas-del-mundo',
    desc: 'Página web de las maravillas del mundo.',
    lang: 'HTML',
    icon: 'monument'
  },
  {
    name: 'Clientes',
    repo: 'clientes',
    desc: 'Sistema de gestión con TypeScript.',
    lang: 'TypeScript',
    icon: 'users'
  },
  {
    name: 'Flexbox Practice',
    repo: 'practicaFlex',
    desc: 'Práctica de CSS Flexbox con layouts modernos.',
    lang: 'HTML',
    icon: 'ruler'
  }
];

const phrases = [
  'Aprendiz de desarrollo de software',
  'HTML · CSS · JavaScript · Java',
  '「コードの旅」 — El viaje del código',
  'Explorando el lado tech desde Barcelona',
  'Java · TypeScript · Python',
  '「初心忘るべからず」 — Nunca olvides tu principiante',
  'Cute code & cat person',
  'Barcelona based developer'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.querySelector('.typing-text');
let activeSection = 'home';
let scrollTicking = false;
let lastScrollY = 0;
let navVisible = true;
const SCROLL_THRESHOLD = 80;

/* ── Typing ── */
function typeEffect() {
  const current = phrases[phraseIndex];
  if (!isDeleting) {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeEffect, 2200);
      return;
    }
  } else {
    typingEl.textContent = current.substring(0, charIndex);
    charIndex--;
    if (charIndex < 0) {
      isDeleting = false;
      charIndex = 0;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeEffect, isDeleting ? 35 : 75);
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(typeEffect, 1000);
  renderLangBars();
  renderProjects();
  initParticles();
  initStaggerReveal();
  initNavbar();
  initScrollManager();
  initCursorGlow();
  initRippleEffect();
  initSkillBars();
  initCatPaws();
  initCardEffects();
});

/* ── Lang Bars ── */
function renderLangBars() {
  const container = document.getElementById('lang-bars');
  const sorted = Object.entries(langStats).sort((a, b) => b[1].count - a[1].count);
  container.innerHTML = sorted.map(([name, data]) => {
    const pct = Math.round(data.count / totalLangs * 100);
    return `
      <div class="skill-item">
        <div class="skill-header">
          <span class="skill-name">${svgIcon(data.icon)} ${name}</span>
          <span class="skill-pct">${pct}%</span>
        </div>
        <div class="bar">
          <div class="fill" data-width="${pct}" style="background: linear-gradient(90deg, ${data.color}, ${data.color}cc)"></div>
        </div>
      </div>
    `;
  }).join('');
}

/* ── Projects ── */
function renderProjects() {
  const grid = document.getElementById('projects-grid');
  grid.innerHTML = projects.map(p => `
    <div class="project-card stagger-child" data-delay="0">
      <div class="project-icon">${svgIcon(p.icon)}</div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="project-tags"><span>${p.lang}</span></div>
      <a href="https://github.com/mina-45b/${p.repo}" target="_blank" class="project-link">
        Ver repositorio <i class="fas fa-arrow-right"></i>
      </a>
    </div>
  `).join('');
}

/* ── Particles ── */
function initParticles() {
  if (typeof particlesJS === 'undefined') return;
  particlesJS('particles-js', {
    particles: {
      number: { value: 50, density: { enable: true } },
      color: { value: ['#ff6b9d', '#c44dff', '#00d4ff'] },
      shape: { type: ['circle', 'triangle'] },
      opacity: { value: 0.25, random: true },
      size: { value: 3, random: true },
      line_linked: { enable: true, distance: 150, color: '#c44dff', opacity: 0.08, width: 1 },
      move: { enable: true, speed: 1.2, direction: 'none', random: true, straight: false, out_mode: 'out' }
    },
    interactivity: {
      detect_on: 'canvas',
      events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' }, resize: true },
      modes: { grab: { distance: 140, line_linked: { opacity: 0.25 } }, push: { particles_nb: 2 } }
    },
    retina_detect: true
  });
}

/* ── Stagger Reveal ── */
function initStaggerReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.dataset.delay) || 0;
        setTimeout(() => el.classList.add('revealed'), delay * 120);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.stagger-item, .stagger-child').forEach(el => observer.observe(el));
}

/* ── Navbar ── */
function initNavbar() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  const navLinks = document.querySelectorAll('.nav-links a');
  const navbar = document.querySelector('.navbar');

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    links.classList.toggle('open');
  });

  navLinks.forEach(a => {
    a.addEventListener('click', () => {
      toggle.classList.remove('active');
      links.classList.remove('open');
    });
  });

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  /* ── CV Download Placeholder ── */
  const cvBtn = document.getElementById('cv-download-btn');
  if (cvBtn) {
    cvBtn.addEventListener('click', (e) => {
      e.preventDefault();
      cvBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generando...';
      setTimeout(() => {
        cvBtn.innerHTML = '<i class="fas fa-check"></i> Próximamente';
        setTimeout(() => {
          cvBtn.innerHTML = '<i class="fas fa-download"></i> Descargar CV (PDF)';
        }, 2000);
      }, 1500);
    });
  }
}

/* ── Core Scroll Manager ── */
function initScrollManager() {
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        handleScroll();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  handleScroll();
}

function handleScroll() {
  const scrollY = window.scrollY;
  const wh = window.innerHeight;
  const dh = document.documentElement.scrollHeight;

  /* ── Progress bar ── */
  const progress = Math.min((scrollY) / (dh - wh) * 100, 100);
  document.querySelector('.progress-fill').style.width = progress + '%';

  /* ── Navbar auto-hide ── */
  const navbar = document.querySelector('.navbar');
  if (scrollY > SCROLL_THRESHOLD) {
    if (scrollY > lastScrollY && navVisible) {
      navVisible = false;
      navbar.classList.add('hidden');
    } else if (scrollY < lastScrollY && !navVisible) {
      navVisible = true;
      navbar.classList.remove('hidden');
    }
  } else {
    navbar.classList.remove('hidden');
    navVisible = true;
  }
  lastScrollY = scrollY;

  /* ── Section detection + Nav pill + Counter + Brand ── */
  let current = 'home';
  const sections = document.querySelectorAll('section[id]');

  sections.forEach(s => {
    const top = s.offsetTop - wh * 0.35;
    const bot = top + s.offsetHeight;
    if (scrollY >= top && scrollY < bot) current = s.id;
  });
  if (scrollY + wh >= dh - 10) current = sections[sections.length - 1].id;

  if (current !== activeSection) {
    activeSection = current;
    updateNavPill(current);
    updateBrand(current);
  }

  /* ── Scroll-based parallax on section headers ── */
  sections.forEach(s => {
    const rect = s.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const viewCenter = wh / 2;
    const dist = (center - viewCenter) / wh;
    const header = s.querySelector('.section-header');
    if (header) {
      const y = dist * 15;
      header.style.transform = `translateY(${y}px)`;
      header.style.opacity = 1 - Math.abs(dist) * 0.5;
    }
  });
}

/* ── Nav Pill ── */
function updateNavPill(section) {
  const links = document.querySelectorAll('.nav-links a');
  const pill = document.querySelector('.nav-pill');

  links.forEach(link => {
    link.classList.toggle('active', link.dataset.section === section);
  });

  const active = document.querySelector(`.nav-links a[data-section="${section}"]`);
  if (active && pill) {
    const wrapper = active.closest('.nav-links-wrapper');
    if (!wrapper) return;
    const wrapperRect = wrapper.getBoundingClientRect();
    const linkRect = active.getBoundingClientRect();
    const left = linkRect.left - wrapperRect.left;
    const width = linkRect.width;
    document.documentElement.style.setProperty('--nav-pill-left', left + 'px');
    document.documentElement.style.setProperty('--nav-pill-width', width + 'px');
  }
}

/* ── Brand Text Update ── */
function updateBrand(section) {
  document.querySelectorAll('.brand-section').forEach(el => {
    el.classList.toggle('active', el.dataset.section === section);
  });
  const brandText = document.querySelector('.brand-text');
  if (brandText) {
    brandText.classList.toggle('hidden', section !== 'home');
  }
}

/* ── Card Effects ── */
function initCardEffects() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', x + '%');
      card.style.setProperty('--mouse-y', y + '%');
    });
  });
}

/* ── Cursor Glow ── */
function initCursorGlow() {
  const glow = document.querySelector('.cursor-glow');
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
  document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { glow.style.opacity = '1'; });
}

/* ── Ripple ── */
function initRippleEffect() {
  document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.className = 'ripple-effect';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';
    document.querySelector('.click-ripple').appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
}

/* ── Skill Bars ── */
function initSkillBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.fill').forEach(el => observer.observe(el));
}

/* ── Cat Paws ── */
function initCatPaws() {
  document.addEventListener('click', (e) => {
    const wrapper = document.createElement('div');
    wrapper.style.cssText = `position:fixed;pointer-events:none;z-index:9998;animation:pawFade 0.8s ease-out forwards;left:${e.clientX}px;top:${e.clientY}px`;
    wrapper.innerHTML = `<svg class="svg-icon" style="width:1.2rem;height:1.2rem;color:#ff6b9d"><use href="assets/icons.svg#paw"/></svg>`;
    document.body.appendChild(wrapper);
    setTimeout(() => wrapper.remove(), 900);
  });
}

/* ── Dynamic pawFade keyframe ── */
const style = document.createElement('style');
style.textContent = `
  @keyframes pawFade {
    0% { opacity: 1; transform: translateY(0) scale(0.5); }
    100% { opacity: 0; transform: translateY(-30px) scale(1.2); }
  }
`;
document.head.appendChild(style);
