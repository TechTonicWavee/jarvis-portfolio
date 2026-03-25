/* =============================================
   JARVIS PORTFOLIO — COMPLETE JAVASCRIPT
   ============================================= */

'use strict';

// ─── CONSOLE MESSAGES ─────────────────────────
console.log('%c JARVIS: All systems nominal.', 'color:#00d4ff;font-family:monospace;font-size:14px;');
console.log('%c JARVIS: Portfolio interface loaded successfully.', 'color:#f39c12;font-family:monospace;font-size:14px;');
console.log('%c JARVIS: Welcome back, Mr. Raj.', 'color:#00d4ff;font-family:monospace;font-size:14px;');

// ─── HELPERS ──────────────────────────────────
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ─── TYPING ANIMATION ─────────────────────────
const roles = [
  'ML Engineer',
  'AI Developer',
  'NLP Specialist',
  'Agentic AI Builder',
  'RAG Pipeline Engineer'
];
let roleIdx = 0, charIdx = 0, isDeleting = false;
const typedEl = $('#typed-role');

function typeLoop() {
  if (!typedEl) return;
  const current = roles[roleIdx];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIdx--);
  } else {
    typedEl.textContent = current.substring(0, charIdx++);
  }
  let delay = isDeleting ? 60 : 110;
  if (!isDeleting && charIdx > current.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx < 0) {
    isDeleting = false;
    charIdx = 0;
    roleIdx = (roleIdx + 1) % roles.length;
    delay = 400;
  }
  setTimeout(typeLoop, delay);
}

// ─── BOOT SEQUENCE ────────────────────────────
function runBootSequence() {
  const overlay  = $('#boot-overlay');
  const statusEl = $('#boot-status');
  const welcomeEl = $('#boot-welcome');
  const bars = [
    { fill: $('#bar1'), pct: $('#pct1') },
    { fill: $('#bar2'), pct: $('#pct2') },
    { fill: $('#bar3'), pct: $('#pct3') },
    { fill: $('#bar4'), pct: $('#pct4') }
  ];

  const messages = [
    'JARVIS SYSTEM INITIALIZING...',
    'LOADING NEURAL NETWORKS...',
    'CALIBRATING AI MODULES...',
    'ESTABLISHING DATA LINKS...',
    'INTERFACE ONLINE.'
  ];

  let msgIdx = 0;
  let barProgress = [0, 0, 0, 0];
  let barTargets = [100, 100, 100, 100];

  // Type message letter by letter
  function typeMessage(msg, cb) {
    if (!statusEl) return cb && cb();
    statusEl.textContent = '';
    let i = 0;
    const t = setInterval(() => {
      statusEl.textContent += msg[i++];
      if (i >= msg.length) { clearInterval(t); setTimeout(cb, 300); }
    }, 40);
  }

  // Animate bars
  function animateBars(cb) {
    const interval = setInterval(() => {
      let allDone = true;
      bars.forEach((b, i) => {
        if (barProgress[i] < barTargets[i]) {
          barProgress[i] = Math.min(barProgress[i] + Math.random() * 4 + 2, barTargets[i]);
          allDone = false;
        }
        const pct = Math.floor(barProgress[i]);
        if (b.fill) b.fill.style.width = pct + '%';
        if (b.pct) b.pct.textContent = pct + '%';
      });
      if (allDone) { clearInterval(interval); cb && cb(); }
    }, 30);
  }

  function step1() { typeMessage(messages[0], step2); }
  function step2() { typeMessage(messages[1], step3); }
  function step3() {
    animateBars(() => typeMessage(messages[2], step4));
  }
  function step4() { typeMessage(messages[3], step5); }
  function step5() {
    typeMessage(messages[4], () => {
      if (welcomeEl) {
        setTimeout(() => {
          welcomeEl.textContent = 'WELCOME, PRIYANSHU RAJ';
          welcomeEl.style.animation = 'welcomeFlash 1.5s ease-in-out';
        }, 300);
      }
      setTimeout(finishBoot, 1800);
    });
  }

  function finishBoot() {
    if (overlay) {
      overlay.classList.add('hidden');
      setTimeout(() => { overlay.style.display = 'none'; }, 900);
    }
    initMain();
  }

  // Boot canvas — radial lines effect
  const canvas = $('#boot-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    function resizeBootCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeBootCanvas();
    window.addEventListener('resize', resizeBootCanvas);
    let frame = 0;
    function drawBootBg() {
      if (!overlay || overlay.classList.contains('hidden')) return;
      const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2;
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      for (let i = 0; i < 40; i++) {
        const angle = (i / 40) * Math.PI * 2 + frame * 0.005;
        const len = 80 + Math.sin(frame * 0.02 + i) * 30;
        const x1 = cx + Math.cos(angle) * 180;
        const y1 = cy + Math.sin(angle) * 180;
        const x2 = cx + Math.cos(angle) * (180 + len);
        const y2 = cy + Math.sin(angle) * (180 + len);
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0,212,255,${0.05 + Math.sin(frame * 0.03 + i) * 0.03})`;
        ctx.lineWidth = 1;
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.restore();
      frame++;
      requestAnimationFrame(drawBootBg);
    }
    drawBootBg();
  }

  step1();
}

// ─── PARTICLE SYSTEM ──────────────────────────
function initParticles() {
  const canvas = $('#particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  let mouse = { x: -9999, y: -9999 };

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : (Math.random() > 0.5 ? -5 : H + 5);
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r  = Math.random() * 1.8 + 0.4;
      this.alpha = Math.random() * 0.5 + 0.2;
      this.color = Math.random() > 0.2 ? '#00d4ff' : '#f39c12';
    }
    update() {
      const dx = this.x - mouse.x, dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        const force = (100 - dist) / 100;
        this.x += (dx / dist) * force * 2;
        this.y += (dy / dist) * force * 2;
      }
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset(false);
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;
      ctx.shadowColor = this.color;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const COUNT = Math.min(Math.floor(W * H / 12000), 120);
  for (let i = 0; i < COUNT; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.save();
          ctx.globalAlpha = (1 - dist / 120) * 0.25;
          ctx.strokeStyle = '#00d4ff';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();
}

// ─── HEX GRID ─────────────────────────────────
function initHexGrid() {
  const canvas = $('#hex-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  const hexSize = 36;
  let hexes = [];
  let glowTimers = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildHexes();
  }

  function buildHexes() {
    hexes = [];
    const w = hexSize * 2;
    const h = Math.sqrt(3) * hexSize;
    const cols = Math.ceil(W / (w * 0.75)) + 2;
    const rows = Math.ceil(H / h) + 2;
    for (let r = -1; r < rows; r++) {
      for (let c = -1; c < cols; c++) {
        const x = c * w * 0.75;
        const y = r * h + (c % 2 === 0 ? 0 : h / 2);
        hexes.push({ x, y, glow: 0 });
      }
    }
    // Random glow timers
    glowTimers = hexes.map(() => Math.random() * 8000);
  }

  function drawHex(cx, cy, size, alpha) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 3 * i - Math.PI / 6;
      const x = cx + size * Math.cos(a);
      const y = cy + size * Math.sin(a);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  let lastTime = 0;
  function animate(ts) {
    const dt = ts - lastTime;
    lastTime = ts;
    ctx.clearRect(0, 0, W, H);

    hexes.forEach((h, i) => {
      glowTimers[i] -= dt;
      if (glowTimers[i] <= 0) {
        h.glow = 1;
        glowTimers[i] = 3000 + Math.random() * 8000;
      }
      if (h.glow > 0) h.glow -= 0.008;
      const baseAlpha = 0.08;
      const glowAlpha = baseAlpha + h.glow * 0.35;
      drawHex(h.x, h.y, hexSize - 3, glowAlpha);
      if (h.glow > 0.1) {
        ctx.save();
        ctx.shadowColor = '#00d4ff';
        ctx.shadowBlur = 12 * h.glow;
        drawHex(h.x, h.y, hexSize - 3, h.glow * 0.6);
        ctx.restore();
      }
    });
    requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(animate);
}

// ─── CUSTOM CURSOR ────────────────────────────
function initCursor() {
  const dot  = $('#cursor-dot');
  const ring = $('#cursor-ring');
  if (!dot || !ring) return;
  let rx = 0, ry = 0, tx = 0, ty = 0;

  document.addEventListener('mousemove', (e) => {
    tx = e.clientX; ty = e.clientY;
    dot.style.left  = tx + 'px';
    dot.style.top   = ty + 'px';
  });

  function lerpRing() {
    rx += (tx - rx) * 0.12;
    ry += (ty - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(lerpRing);
  }
  lerpRing();

  const clickables = 'a, button, input, textarea, [tabindex]';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(clickables)) ring.classList.add('expanded');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(clickables)) ring.classList.remove('expanded');
  });
}

// ─── NAVBAR ───────────────────────────────────
function initNavbar() {
  const navbar = $('#navbar');
  const hamburger = $('#hamburger');
  const mobileMenu = $('#mobile-menu');
  const navLinks = $$('.nav-link');
  const sections = $$('section[id]');
  const indicator = $('#nav-indicator');

  // Scroll effects
  let scrolling = false;
  window.addEventListener('scroll', () => { if (!scrolling) { scrolling = true; requestAnimationFrame(onScroll); } });

  function onScroll() {
    scrolling = false;
    const scrollY = window.scrollY;

    // Shrink navbar
    if (navbar) { scrollY > 80 ? navbar.classList.add('scrolled') : navbar.classList.remove('scrolled'); }

    // Active section highlight
    let current = '';
    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop - 200) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('data-section') === current);
    });

    // Move indicator dot
    if (indicator) {
      const activeLink = $(`a[data-section="${current}"]`);
      if (activeLink) {
        const rect = activeLink.getBoundingClientRect();
        const navRect = navbar.getBoundingClientRect();
        indicator.style.left = (rect.left - navRect.left + rect.width / 2 - 4) + 'px';
      }
    }
  }

  // Hamburger
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      mobileMenu.setAttribute('aria-hidden', !isOpen);
    });
    $$('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }
}

// ─── SCROLL REVEAL ────────────────────────────
function initScrollReveal() {
  const items = $$('.reveal-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Stagger within containers
        const siblings = entry.target.closest('section')
          ? $$('.reveal-item', entry.target.closest('section'))
          : [];
        const delay = [...siblings].indexOf(entry.target) * 100;
        setTimeout(() => entry.target.classList.add('visible'), Math.min(delay, 600));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach(item => observer.observe(item));
}

// ─── SKILL BARS ───────────────────────────────
function initSkillBars() {
  const bars = $$('.skill-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width') || '0';
        setTimeout(() => { bar.style.width = width + '%'; }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => observer.observe(b));
}

// ─── COUNTER ANIMATION ────────────────────────
function initCounters() {
  const counters = $$('[data-counter]');
  const statNums = $$('.stat-num[data-target]');

  function animateNum(el, target, decimals = 0, duration = 1800) {
    let start = null;
    function step(ts) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      const val = target * ease;
      el.textContent = decimals > 0 ? val.toFixed(decimals) : Math.floor(val);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // HUD panel counters
  const obs1 = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseFloat(entry.target.getAttribute('data-counter'));
        const decimals = Number.isInteger(target) ? 0 : 2;
        animateNum(entry.target, target, decimals);
        obs1.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => obs1.observe(el));

  // Stat numbers in hero
  const obs2 = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        animateNum(entry.target, target, 0, 1200);
        obs2.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => obs2.observe(el));
}

// ─── CONTACT FORM ─────────────────────────────
function initContactForm() {
  const form   = $('#contact-form');
  const status = $('#form-status');
  const fireBtn = $('#fire-btn');
  const fireFill = $('#fire-fill');
  const fireText = $('#fire-text');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!fireBtn || !fireFill || !fireText) return;

    // Charging animation
    fireBtn.classList.add('charging');
    fireText.textContent = 'CHARGING...';
    if (status) { status.textContent = ''; status.className = 'form-status'; }

    await new Promise(r => setTimeout(r, 850));

    const name    = $('#name')?.value.trim();
    const email   = $('#email')?.value.trim();
    const message = $('#message')?.value.trim();

    if (!name || !email || !message) {
      fireBtn.classList.remove('charging');
      fireText.textContent = 'TRANSMIT MESSAGE';
      if (status) { status.textContent = '✗ ALL FIELDS REQUIRED'; status.className = 'form-status error'; }
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      const data = await res.json();

      if (res.ok) {
        fireBtn.classList.remove('charging');
        fireBtn.classList.add('fired');
        fireText.textContent = 'MESSAGE TRANSMITTED ✓';
        if (status) { status.textContent = '✓ TRANSMISSION SUCCESSFUL — Mr. Raj has been notified.'; status.className = 'form-status success'; }
        form.reset();
        setTimeout(() => {
          fireBtn.classList.remove('fired');
          fireText.textContent = 'TRANSMIT MESSAGE';
        }, 4000);
      } else {
        throw new Error(data.error || 'Transmission failed');
      }
    } catch (err) {
      fireBtn.classList.remove('charging');
      fireText.textContent = 'TRANSMIT MESSAGE';
      if (status) {
        const msg = err.message && err.message !== 'Failed to fetch'
          ? err.message
          : 'SERVER OFFLINE — try emailing directly: iworkwithpriyanshu@gmail.com';
        status.textContent = '✗ ' + msg.toUpperCase();
        status.className = 'form-status error';
      }
    }
  });
}

// ─── WELCOME FLASH KEYFRAME (injected) ────────
function injectKeyframes() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes welcomeFlash {
      0%   { opacity:0; transform:scale(0.95); }
      30%  { opacity:1; transform:scale(1.02); }
      60%  { opacity:0.6; }
      80%  { opacity:1; }
      100% { opacity:1; transform:scale(1); }
    }
  `;
  document.head.appendChild(style);
}

// ─── MAIN INIT (called after boot) ────────────
function initMain() {
  initParticles();
  initHexGrid();
  initCursor();
  initNavbar();
  initScrollReveal();
  initSkillBars();
  initCounters();
  initContactForm();
  typeLoop();

  // Smooth scroll for internal links
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = $(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  console.log('%c JARVIS: All modules initialized.', 'color:#2ecc71;font-family:monospace;font-size:12px;');
}

// ─── ENTRY POINT ──────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  injectKeyframes();
  runBootSequence();
});
