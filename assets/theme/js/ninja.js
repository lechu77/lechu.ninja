/* ══════════════════════════════════════════════════════════════
   lechu.ninja — NINJA.JS
   Counter animation · Language toggle · Theme toggle · Glitch
   ══════════════════════════════════════════════════════════════ */

'use strict';

/* ── i18n strings ─────────────────────────────────────────────── */
const STRINGS = {
  es: {
    'nav.ops':           'OPERACIONES',
    'nav.intel':         'INTEL',
    'nav.arsenal':       'ARSENAL',
    'nav.certguide':     'GUÍA CERTS',
    'nav.comms':         'COMMS',
    'hero.pre':          'PERFIL DE AGENTE · DIVISIÓN CLOUD',
    'hero.role':         'Sr. Cloud Optimization Specialist SA',
    'hero.geo':          'BUENOS AIRES & MADRID',
    'hero.stat.years':   'AÑOS',
    'hero.stat.roles':   'ROLES',
    'hero.stat.certs':   'CERTS',
    'hero.stat.regions': 'REGIONES',
    'hero.cta.primary':  'VER MISIÓN',
    'hero.cta.secondary':'GUÍA DE CERTS',
    'hero.scroll':       'SCROLL',
    'footer.current':    'Lead Cybersecurity Architect @ Siemens',
    'footer.prev':       'Anteriormente: Sr. Cloud Optimization Specialist SA @ Amazon Web Services (2018–2024)',
    'footer.disclaimer': 'opiniones personales',
  },
  en: {
    'nav.ops':           'FIELD OPS',
    'nav.intel':         'INTEL',
    'nav.arsenal':       'ARSENAL',
    'nav.certguide':     'CERT GUIDE',
    'nav.comms':         'COMMS',
    'hero.pre':          'AGENT PROFILE · CLOUD DIVISION',
    'hero.role':         'Sr. Cloud Optimization Specialist SA',
    'hero.geo':          'BUENOS AIRES & MADRID',
    'hero.stat.years':   'YEARS',
    'hero.stat.roles':   'ROLES',
    'hero.stat.certs':   'CERTS',
    'hero.stat.regions': 'REGIONS',
    'hero.cta.primary':  'VIEW MISSION LOG',
    'hero.cta.secondary':'CERT GUIDE',
    'hero.scroll':       'SCROLL',
    'footer.current':    'Lead Cybersecurity Architect @ Siemens',
    'footer.prev':       'Previously: Sr. Cloud Optimization Specialist SA @ Amazon Web Services (2018–2024)',
    'footer.disclaimer': 'opinions my own',
  }
};

/* ── State ────────────────────────────────────────────────────── */
let currentLang  = localStorage.getItem('ninja-lang')  || 'es';
let currentTheme = localStorage.getItem('ninja-theme') || 'dark';

/* ── Apply language ───────────────────────────────────────────── */
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('ninja-lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (STRINGS[lang][key] !== undefined) el.textContent = STRINGS[lang][key];
  });

  const btn = document.getElementById('lang-toggle');
  if (btn) btn.textContent = lang === 'es' ? '🌐 EN' : '🌐 ES';
}

/* ── Apply theme ──────────────────────────────────────────────── */
function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem('ninja-theme', theme);
  document.documentElement.setAttribute('data-theme', theme);

  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '◐ LIGHT' : '◑ DARK';
}

/* ── Web Audio — flap tick sound ─────────────────────────────── */
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playFlapTick() {
  try {
    const ctx = getAudioCtx();
    // Short noise burst — mechanical click feel
    const bufLen = ctx.sampleRate * 0.012; // 12ms
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data   = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      // White noise that decays very fast
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufLen, 6);
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    // Band-pass to make it sound more like plastic/metal click
    const filter = ctx.createBiquadFilter();
    filter.type            = 'bandpass';
    filter.frequency.value = 1800;
    filter.Q.value         = 0.8;

    const gain = ctx.createGain();
    gain.gain.value = 0.35;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
  } catch (e) {
    // AudioContext blocked (e.g. no user interaction yet) — silently skip
  }
}

/* ── Audio unlock on first interaction ───────────────────────── */
// Browsers block AudioContext until user gesture. We pre-warm it on
// the first click/key so the flap ticks work when the counters fire.
let audioUnlocked = false;

function unlockAudio() {
  if (audioUnlocked) return;
  try {
    const ctx = getAudioCtx();
    // Resume if suspended (autoplay policy)
    if (ctx.state === 'suspended') ctx.resume();
    audioUnlocked = true;
  } catch (e) { /* ignore */ }
}

document.addEventListener('click',      unlockAudio, { once: false });
document.addEventListener('keydown',    unlockAudio, { once: false });
document.addEventListener('touchstart', unlockAudio, { once: false });

/* ── Split Flap counter — ported from SplitFlapNinjaBoard ────── */
const DIGITS = ['0','1','2','3','4','5','6','7','8','9'];
const FLAP_SPEED = 80; // ms per half-flip — slower than the board for drama

class StatFlap {
  constructor(el) {
    this.el = el;
    this.current = '0';
    this.target  = '0';
    this.flipping = false;
    this._renderSteady();
  }

  _renderSteady() {
    this.el.innerHTML = `
      <div class="flap-half top"><span>${this.current}</span></div>
      <div class="flap-half bottom"><span>${this.current}</span></div>`;
  }

  _next(char) {
    const i = DIGITS.indexOf(char);
    return DIGITS[(i + 1) % DIGITS.length];
  }

  _flip() {
    this.flipping = true;
    const next = this._next(this.current);

    playFlapTick(); // mechanical click on each flip step

    this.el.innerHTML = `
      <div class="flap-half top"><span>${next}</span></div>
      <div class="flap-half bottom"><span>${this.current}</span></div>
      <div class="flap-half top flip-top"><span>${this.current}</span></div>
      <div class="flap-half bottom flip-bottom"><span>${next}</span></div>`;

    setTimeout(() => {
      this.current = next;
      if (this.current === this.target) {
        this.flipping = false;
        this._renderSteady();
      } else {
        this._flip();
      }
    }, FLAP_SPEED * 2);
  }

  setTarget(digit) {
    this.target = String(digit);
    if (!this.flipping && this.current !== this.target) this._flip();
  }
}

function initCounters() {
  const flaps = document.querySelectorAll('.flap[data-target]');
  if (!flaps.length) return;

  const instances = Array.from(flaps).map(el => new StatFlap(el));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const idx = instances.findIndex(f => f.el === entry.target);
      if (idx === -1) return;

      const target = parseInt(entry.target.dataset.target, 10);
      // Stagger each card slightly for a cascade feel
      setTimeout(() => instances[idx].setTarget(target), idx * 180);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  flaps.forEach(el => observer.observe(el));
}

/* ── Glitch trigger ───────────────────────────────────────────── */
function initGlitch() {
  const glitch = document.querySelector('.glitch');
  if (!glitch) return;

  function scheduleGlitch() {
    const delay = 3000 + Math.random() * 4000;
    setTimeout(() => {
      glitch.classList.add('active');
      setTimeout(() => {
        glitch.classList.remove('active');
        scheduleGlitch();
      }, 300);
    }, delay);
  }
  scheduleGlitch();
}

/* ── Nav: smooth scroll + burger ─────────────────────────────── */
function initNav() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const burger = document.getElementById('nav-burger');
  const nav    = document.querySelector('.topnav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', String(open));
      burger.textContent = open ? '✕' : '☰';
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      document.querySelector('.topnav')?.classList.remove('menu-open');
      const b = document.getElementById('nav-burger');
      if (b) { b.setAttribute('aria-expanded', 'false'); b.textContent = '☰'; }
    });
  });
}

/* ── Footer year ──────────────────────────────────────────────── */
function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ── Boot ─────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  applyLang(currentLang);

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLang(currentLang === 'es' ? 'en' : 'es');
  });

  initCounters();
  initGlitch();
  initNav();
  initYear();
});
