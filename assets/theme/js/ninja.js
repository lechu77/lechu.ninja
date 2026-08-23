/* ══════════════════════════════════════════════════════════════
   lechu.ninja — NINJA.JS  (v1.2)
   Defaults: EN / dark. Reduced-motion respected.
   ══════════════════════════════════════════════════════════════ */
'use strict';

/* ── i18n STRINGS ────────────────────────────────────────────── */
const STRINGS = {
  es: {
    'nav.ops':'OPERACIONES','nav.intel':'INTEL','nav.arsenal':'ARSENAL',
    'nav.certguide':'GUÍA CERTS','nav.comms':'COMMS',
    'hero.role':'Principal Enterprise Cybersecurity Architect',
    'hero.geo':'MADRID',
    'hero.stat.years':'AÑOS','hero.stat.roles':'ROLES',
    'hero.stat.certs':'CERTS','hero.stat.regions':'REGIONES',
    'footer.current':'Principal Enterprise Cybersecurity Architect @ Siemens',
    'footer.prev':'Anteriormente: Sr. Cloud Optimization Specialist SA @ Amazon Web Services (2018–2024)',
    'footer.disclaimer':'opiniones personales',
    'footer.tag':'SysAdmin4ever · Cloud Ninja · AWS 2018–2024',
    'ops.title':'REGISTRO DE MISIÓN AWS',
    'ops.sub':'25+ años · Ciberseguridad y Arquitectura Cloud',
    'ops.role1.tag':'ROL 01 · ENTERPRISE',
    'ops.role1.body':'Acompañé a clientes enterprise estratégicos en adopción cloud, excelencia operacional y respuesta a incidentes. Construí relaciones de confianza con las principales cuentas de LATAM como la voz técnica de AWS.',
    'ops.role2.tag':'ROL 02 · PARTNERS',
    'ops.role2.body':'Habilité a partners de AWS en LATAM para diseñar y entregar soluciones cloud. Foco profundo en Well-Architected — revisiones de workloads en los seis pilares — más seguridad y transformación cloud para el ecosistema de partners.',
    'ops.role3.tag':'ROL 03 · OPTIMIZACIÓN',
    'ops.role4.tag':'ROL 04 · CIBERSEGURIDAD',
    'ops.role4.body':'Responsable de definir y evolucionar la arquitectura de ciberseguridad empresarial en un entorno industrial global, enfocado en Gestión de Vulnerabilidades y Exposición, gobernanza de ciberseguridad y reducción de riesgos a escala.',
    'ops.role3.body':'Lideré engagements de optimización cloud en EMEA — reduciendo costos, mejorando eficiencia y alineando workloads con el AWS Well-Architected Framework a escala. También Area-of-Depth expert en Threat Detection & Incident Response (GuardDuty, Security Hub, Detective).',
    'intel.title':'DESPACHOS DESDE EL CAMPO',
    'intel.sub':'Blog posts, artículos y contenido de comunidad AWS',
    'intel.post1.body':'Co-escrito con Sean MacDonald. Cómo Review Templates permite a los equipos estandarizar y escalar revisiones Well-Architected en múltiples workloads.',
    'intel.post2.body':'Co-escrito con Matthew Bunce. Cómo el Consolidated Report ayuda a las organizaciones a priorizar riesgos y construir estrategias de mejora.',
    'intel.post3.title':'Traduciendo al español una serie clave sobre revisiones Well-Architected — ¿y valió la pena?',
    'intel.post3.body':'Reflexión sobre el proceso de traducir contenido técnico clave de Well-Architected al español para la comunidad LATAM.',
    'intel.post4.title':'Mi paso por Cloud Optimization en AWS — anunciando una nueva funcionalidad',
    'intel.post4.body':'Experiencia personal en el equipo de Cloud Optimization y el anuncio de una nueva funcionalidad del servicio.',
    'intel.post5.title':'Seminario con AADECA — IoT Core, Node-RED y eventos críticos en AWS',
    'intel.post5.body':'Charla técnica presentada en el seminario de AADECA sobre AWS IoT Core, integración con Node-RED y manejo de eventos críticos.',
    'intel.post6.title':'Hablando de MQTT y AWS IoT Core en el podcast oficial de AWS LATAM',
    'intel.post6.body':'Participación en el podcast oficial de AWS LATAM explicando MQTT y AWS IoT Core para la comunidad hispanohablante.',
    'intel.post7.title':'Mi experiencia como revisor técnico en blogs de AWS en español',
    'intel.post7.body':'Cómo fue el proceso de revisión técnica de contenido oficial de AWS en español y qué aprendizajes dejó.',
    'intel.post8.title':'Mi granito de arena en un workshop oficial de AWS IoT LoRaWAN',
    'intel.post8.body':'Contribución al workshop oficial de AWS sobre IoT LoRaWAN y el impacto de participar en contenido educativo oficial.',
    'intel.author.title':'Todos los posts de Matias "Lechu" Siri',
    'intel.author.body':'Perfil de autor completo en el AWS Cloud Operations Blog.',
    'arsenal.title':'CERTIFICACIONES','arsenal.sub':'Certificado AWS — verificar en Credly',
    'arsenal.credly':'Verificar todos los badges en Credly →',
    'cert.specialty':'ESPECIALIDAD','cert.pro':'PROFESIONAL','cert.assoc':'ASSOCIATE',
    'cert.recognition':'RECONOCIMIENTO AWS',
    'cg.title':'GUÍA DE CERTIFICACIONES',
    'cg.sub':'Recomendaciones personales · no oficiales · usá bajo tu propio riesgo',
    'cg.s1.title':'01. LO PRIMERO: la estrategia',
    'cg.s1.lead':'"No existe un recurso único que asegure la aprobación. Esta guía es extensa — si querés aprobar, leé TODO."',
    'cg.step1.title':'PRACTICAR','cg.step1.body':'Hacé exámenes de práctica (tantas veces como puedas) para entrenar la experiencia y detectar áreas de mejora. No pierdas tiempo con dumps.',
    'cg.step2.title':'REFORZAR','cg.step2.body':'Enfocate en los puntos de mejora detectados. Usá un recurso diferente al que usaste para el estudio inicial.',
    'cg.step3.title':'DESCARTAR','cg.step3.body':'Si un tema no te interesa o es demasiado complicado, estudiá cómo se acopla a otros servicios y descartá lo demás.',
    'cg.step4.title':'REPETIR','cg.step4.body':'El training del curso se hace una vez. Luego repetí práctica y refuerzo hasta sentirte cómodo.',
    'cg.s2.title':'02. TIPS EXTRA',
    'cg.tip1':'30 minutos extras por no hablar inglés nativo. Pedilo al registrarte.',
    'cg.tip2':'Si ya aprobaste uno, tenés descuento para el siguiente examen.',
    'cg.tip3':'Consultá con tu empresa si tienen acceso a e-learning o vouchers.',
    'cg.s3.title':'03. RECURSOS RECOMENDADOS',
    'cg.th.type':'TIPO','cg.th.name':'NOMBRE','cg.th.link':'LINK','cg.th.rate':'RATING',
    'cg.training':'Training','cg.practice':'Practice','cg.official':'Official',
    'comms.title':'ESTABLECER CONTACTO','comms.sub':'Links, perfiles y recursos',
  },
  en: {
    'nav.ops':'FIELD OPS','nav.intel':'INTEL','nav.arsenal':'ARSENAL',
    'nav.certguide':'CERT GUIDE','nav.comms':'COMMS',
    'hero.role':'Principal Enterprise Cybersecurity Architect',
    'hero.geo':'MADRID',
    'hero.stat.years':'YEARS','hero.stat.roles':'ROLES',
    'hero.stat.certs':'CERTS','hero.stat.regions':'REGIONS',
    'footer.current':'Principal Enterprise Cybersecurity Architect @ Siemens',
    'footer.prev':'Previously: Sr. Cloud Optimization Specialist SA @ Amazon Web Services (2018–2024)',
    'footer.disclaimer':'opinions my own',
    'footer.tag':'SysAdmin4ever · Cloud Ninja · AWS 2018–2024',
    'ops.title':'AWS MISSION LOG',
    'ops.sub':'25+ years · Cybersecurity & Cloud Architecture',
    'ops.role1.tag':'ROLE 01 · ENTERPRISE',
    'ops.role1.body':'Guided strategic enterprise customers through cloud adoption, operational excellence, and incident response. Built deep relationships across LATAM accounts and served as the trusted technical voice of AWS.',
    'ops.role2.tag':'ROLE 02 · PARTNERS',
    'ops.role2.body':'Enabled AWS partners across LATAM to design and deliver cloud solutions. Deep focus on the Well-Architected Framework — conducting workload reviews across the six pillars — plus security best practices and cloud transformation for the partner ecosystem.',
    'ops.role3.tag':'ROLE 03 · OPTIMIZATION',
    'ops.role4.tag':'ROLE 04 · CYBERSECURITY',
    'ops.role4.body':'Responsible for defining and evolving enterprise cybersecurity architecture capabilities within a global industrial environment, with a focus on Vulnerability & Exposure Management, cybersecurity governance, and cyber risk reduction at scale.',
    'ops.role3.body':'Led cloud optimization engagements across EMEA — reducing costs, improving efficiency and aligning workloads with the AWS Well-Architected Framework at scale. Also served as Area-of-Depth expert on Threat Detection & Incident Response (GuardDuty, Security Hub, Detective).',
    'intel.title':'DISPATCHES FROM THE FIELD',
    'intel.sub':'AWS blog posts, articles & community content',
    'intel.post1.body':'Co-authored with Sean MacDonald. How Review Templates enable teams to standardize and scale Well-Architected reviews across multiple workloads.',
    'intel.post2.body':'Co-authored with Matthew Bunce. How the Consolidated Report helps organizations prioritize risks and build improvement strategies.',
    'intel.post3.title':'Translating a key Well-Architected review series into Spanish — was it worth it?',
    'intel.post3.body':'Reflection on the process of translating key Well-Architected technical content into Spanish for the LATAM community.',
    'intel.post4.title':'My time in Cloud Optimization at AWS — announcing a new feature',
    'intel.post4.body':'Personal experience in the Cloud Optimization team and the announcement of a new service feature.',
    'intel.post5.title':'AADECA Seminar — IoT Core, Node-RED and critical events on AWS',
    'intel.post5.body':'Technical talk presented at the AADECA seminar on AWS IoT Core, Node-RED integration and critical event handling.',
    'intel.post6.title':'Talking MQTT and AWS IoT Core on the official AWS LATAM podcast',
    'intel.post6.body':'Appearance on the official AWS LATAM podcast explaining MQTT and AWS IoT Core to the Spanish-speaking community.',
    'intel.post7.title':'My experience as a technical reviewer for AWS blogs in Spanish',
    'intel.post7.body':'What the technical review process for official AWS content in Spanish was like and what I learned.',
    'intel.post8.title':'My contribution to an official AWS IoT LoRaWAN workshop',
    'intel.post8.body':'Contribution to the official AWS IoT LoRaWAN workshop and the impact of participating in official educational content.',
    'intel.author.title':'All posts by Matias "Lechu" Siri',
    'intel.author.body':'Full author profile on the AWS Cloud Operations Blog.',
    'arsenal.title':'CERTIFICATIONS','arsenal.sub':'AWS certified — verify on Credly',
    'arsenal.credly':'Verify all badges on Credly →',
    'cert.specialty':'SPECIALTY','cert.pro':'PROFESSIONAL','cert.assoc':'ASSOCIATE',
    'cert.recognition':'AWS RECOGNITION',
    'cg.title':'CERTIFICATION GUIDE',
    'cg.sub':'Personal recommendations · unofficial · use at your own risk',
    'cg.s1.title':'01. FIRST: the strategy',
    'cg.s1.lead':'"There is no single resource that guarantees passing. This guide is long — if you want to pass, read EVERYTHING."',
    'cg.step1.title':'PRACTICE','cg.step1.body':'Take practice exams (as many times as you can) to train for the experience and detect areas for improvement. Don\'t waste time with dumps.',
    'cg.step2.title':'REINFORCE','cg.step2.body':'Focus on the weak areas you detected. Use a different resource than the one you used for initial study.',
    'cg.step3.title':'DISCARD','cg.step3.body':'If a topic doesn\'t interest you or is too complex, study how it connects to other services and discard the rest.',
    'cg.step4.title':'REPEAT','cg.step4.body':'The training course is done once. Then repeat practice and reinforcement until you feel comfortable.',
    'cg.s2.title':'02. EXTRA TIPS',
    'cg.tip1':'30 extra minutes for non-native English speakers. Request it when registering.',
    'cg.tip2':'If you\'ve already passed one, you get a discount on your next exam.',
    'cg.tip3':'Check with your company if they have access to e-learning or vouchers.',
    'cg.s3.title':'03. RECOMMENDED RESOURCES',
    'cg.th.type':'TYPE','cg.th.name':'NAME','cg.th.link':'LINK','cg.th.rate':'RATING',
    'cg.training':'Training','cg.practice':'Practice','cg.official':'Official',
    'comms.title':'ESTABLISH CONTACT','comms.sub':'Links, profiles & resources',
  }
};

/* ── Reduced motion ──────────────────────────────────────────── */
const REDUCE_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Language ────────────────────────────────────────────────── */
// Default = 'en'. Only fall back to 'es' if the user explicitly picked it.
let currentLang = localStorage.getItem('ninja-lang') || 'en';
if (!STRINGS[currentLang]) currentLang = 'en';

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('ninja-lang', lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = STRINGS[lang][el.dataset.i18n];
    if (v !== undefined) el.textContent = v;
  });
  const btn = document.getElementById('lang-toggle');
  if (btn) {
    // Button shows the OTHER language (what you'd switch to).
    btn.textContent = lang === 'es' ? '🌐 EN' : '🌐 ES';
    btn.setAttribute('aria-pressed', String(lang === 'es'));
  }
}

/* ── Theme ───────────────────────────────────────────────────── */
function setTheme(dark) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.textContent = dark ? '◐ LIGHT' : '◑ DARK';
    btn.setAttribute('aria-pressed', String(dark));
  }
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

/* ── Font size ───────────────────────────────────────────────── */
const SIZES = [12, 13, 14, 15, 16, 17, 18, 20];
let sizeIdx = SIZES.indexOf(parseInt(localStorage.getItem('fontSize'), 10) || 14);
if (sizeIdx === -1) sizeIdx = 2;

function applySize(i) {
  sizeIdx = Math.max(0, Math.min(SIZES.length - 1, i));
  document.documentElement.style.fontSize = SIZES[sizeIdx] + 'px';
  localStorage.setItem('fontSize', SIZES[sizeIdx]);
}

/* ── Glitch ──────────────────────────────────────────────────── */
function initGlitch() {
  if (REDUCE_MOTION) return;
  const el = document.querySelector('.glitch');
  if (!el) return;
  (function schedule() {
    setTimeout(() => {
      el.classList.add('active');
      setTimeout(() => { el.classList.remove('active'); schedule(); }, 200);
    }, 3000 + Math.random() * 4000);
  })();
}

/* ── Nav & accordion ─────────────────────────────────────────── */
function initNav() {
  document.querySelectorAll('.hero-nav a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const t = document.querySelector(href);
      if (t) {
        e.preventDefault();
        const d = t.querySelector('details');
        if (d && !d.open) {
          d.open = true;
          const s = d.querySelector('summary');
          if (s) s.setAttribute('data-open', 'true');
        }
        t.scrollIntoView({ behavior: REDUCE_MOTION ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });
  const allDetails = Array.from(document.querySelectorAll('details'));
  allDetails.forEach(d => {
    d.addEventListener('toggle', () => {
      const s = d.querySelector('summary');
      if (s) s.setAttribute('data-open', String(d.open));
      // Single-open accordion: closing others when one opens.
      // Sections marked data-always-open are excluded (stay open, don't close others).
      if (d.open && !d.hasAttribute('data-always-open')) {
        allDetails.forEach(other => {
          if (other !== d && other.open && !other.hasAttribute('data-always-open')) {
            other.open = false;
          }
        });
      }
      // Prevent closing an always-open section
      if (!d.open && d.hasAttribute('data-always-open')) {
        d.open = true;
      }
    });
  });
}

/* ── Split-Flap Counter (single-digit) ───────────────────────── */
const DIGITS  = ['0','1','2','3','4','5','6','7','8','9'];
const FLAP_MS = 90;

class StatFlap {
  constructor(el) {
    this.el = el; this.current = '0'; this.target = '0'; this.flipping = false;
    this._steady();
  }
  _steady() {
    this.el.innerHTML =
      `<div class="flap-half top"><span>${this.current}</span></div>` +
      `<div class="flap-half bottom"><span>${this.current}</span></div>`;
  }
  _nextDigit(d) { return DIGITS[(DIGITS.indexOf(d) + 1) % DIGITS.length]; }
  _flip() {
    this.flipping = true;
    const next = this._nextDigit(this.current);
    this.el.innerHTML =
      `<div class="flap-half top"><span>${next}</span></div>` +
      `<div class="flap-half bottom"><span>${this.current}</span></div>` +
      `<div class="flap-half top flip-top"><span>${this.current}</span></div>` +
      `<div class="flap-half bottom flip-bottom"><span>${next}</span></div>`;
    setTimeout(() => {
      this.current = next;
      if (this.current === this.target) { this.flipping = false; this._steady(); }
      else this._flip();
    }, FLAP_MS * 2);
  }
  setTarget(n) {
    this.target = String(n);
    if (!this.flipping && this.current !== this.target) this._flip();
  }
  setInstant(n) {
    this.current = String(n); this.target = String(n); this._steady();
  }
}

function initCounters() {
  const els = document.querySelectorAll('.flap[data-target]');
  if (!els.length) return;
  const flaps = Array.from(els).map(el => new StatFlap(el));
  flaps.forEach((flap, i) => {
    const target = parseInt(flap.el.dataset.target, 10);
    if (REDUCE_MOTION) {
      flap.setInstant(target);
    } else {
      setTimeout(() => flap.setTarget(target), 1600 + i * 200);
    }
  });
}

/* ── Init ────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  // Default = dark.
  setTheme(savedTheme ? savedTheme === 'dark' : true);

  applyLang(currentLang);
  applySize(sizeIdx);

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    setTheme(document.documentElement.getAttribute('data-theme') === 'light');
  });
  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLang(currentLang === 'es' ? 'en' : 'es');
  });
  document.getElementById('font-inc')?.addEventListener('click', () => applySize(sizeIdx + 1));
  document.getElementById('font-dec')?.addEventListener('click', () => applySize(sizeIdx - 1));

  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  initGlitch();
  initNav();
  initCounters();
});
