/* =================================================================
   STUDIO. — site behaviour (vanilla JS, no dependencies)
   ================================================================= */

/* -----------------------------------------------------------------
   CONTACT — fill these in to show the contact buttons.
   Leave a value empty ('') and its button stays hidden.
   email:    'hola@tudominio.es'
   whatsapp: international format, digits only, e.g. '34600000000'
   ----------------------------------------------------------------- */
const CONTACT = {
  email: '',
  whatsapp: ''
};

/* =================================================================
   TRANSLATIONS — Spanish lives in index.html, English lives here.
   ================================================================= */
const EN = {
  'meta.title': 'Studio. — Custom web design in Alicante & the Costa Blanca',
  'meta.desc': 'Custom websites for restaurants, hotels, estate agents and local businesses in Alicante and the Costa Blanca. An independent studio with a direct, personal approach.',

  'skip': 'Skip to content',
  'aria.home': 'Studio. — home',
  'aria.mainnav': 'Main',
  'aria.mobilenav': 'Mobile',
  'aria.footnav': 'Footer',
  'aria.menu': 'Open menu',
  'aria.menuClose': 'Close menu',
  'aria.prev': 'Previous project',
  'aria.next': 'Next project',
  'aria.prevscreen': 'Previous screen',
  'aria.nextscreen': 'Next screen',
  'aria.close': 'Close',

  'nav.work': 'Work',
  'nav.services': 'Services',
  'nav.about': 'About',
  'nav.process': 'Process',
  'nav.contact': 'Contact',
  'cta.discuss': 'Discuss a project',

  'hero.meta1': 'Web design & development',
  'hero.meta2': 'Alicante · Costa Blanca',
  'hero.meta3': 'Independent studio',
  'hero.title': 'Your business is already good.<br /> Your website should <em>prove it.</em>',
  'hero.lead': 'I design and build custom websites for restaurants, hotels, estate agents and local businesses across Alicante and the Costa Blanca. One person responsible for your project, from the first conversation to launch day.',
  'hero.seework': 'See the work',

  'plan.ref': 'Plan no. 01',
  'plan.scale': 'Mobile + desktop',
  'plan.b1': 'Navigation',
  'plan.b2': 'What you offer, and to whom',
  'plan.b3': 'Services',
  'plan.b4': 'Work',
  'plan.b5': 'Contact',
  'plan.goal': '1 goal: getting you enquiries',
  'plan.caption': 'Every website starts as a plan: structure before decoration.',

  'work.title': 'Concept <em>projects</em>',
  'work.note': 'Design concepts created to show how I would approach the website for different kinds of business. They are not commissioned client work.',
  'work.open': 'View project',
  'p.rest.sector': 'Restaurant · Concept',
  'p.home.sector': 'Estate agency · Concept',
  'p.barb.sector': 'Barbershop · Concept',

  'serv.title': 'What I can do for <em>your business</em>',
  'serv.intro': 'Every project is designed from scratch around your business and your customers. No bought templates, no fixed packages.',
  's1.t': 'Custom business websites',
  's1.d': 'A website built around your business: what you offer, who you offer it to, and what you want visitors to do next.',
  's2.t': 'Website redesign',
  's2.d': 'If your current site looks dated, loads slowly or doesn’t work well on phones, I rebuild it while keeping what already works.',
  's3.t': 'Landing pages',
  's3.d': 'Single-purpose pages for a campaign, a new service, a season or a specific event.',
  's4.t': 'Restaurants & hospitality',
  's4.d': 'Websites for restaurants, bars and hotels: menu, bookings, location and photography that conveys the atmosphere before guests arrive.',
  's5.t': 'Business presentation sites',
  's5.d': 'A clear, professional presence that introduces your business, your services and how to get in touch.',
  's6.t': 'Responsive development',
  's6.d': 'Every site is designed for mobile first, then carefully adapted for tablets and desktops.',

  'sec.label': 'Who I work with',
  'sec.list': 'Restaurants <span>/</span> Hotels <span>/</span> Estate agents <span>/</span> Beauty salons <span>/</span> Barbershops <span>/</span> Construction <span>/</span> Local shops',
  'sec.note': 'Small and medium-sized businesses where the first impression matters as much as the service itself.',

  'about.quote': 'You talk to the person who designs and builds your website. <em>No middlemen.</em>',
  'about.p1': 'I’m an independent web designer and developer. I work with businesses in Alicante and the Costa Blanca that need a website as good as what they offer.',
  'about.p2': 'Studio. is a one-person studio. I handle the whole project, from structure and design to code and launch, so you always know who you’re talking to.',
  'pr1.t': 'Clarity',
  'pr1.d': 'Anyone should understand within seconds what you do and how to reach you.',
  'pr2.t': 'Detail',
  'pr2.d': 'Typography, spacing and copy checked on every screen.',
  'pr3.t': 'Lightness',
  'pr3.d': 'Clean, fast code with no unnecessary plugins.',

  'proc.title': 'From the first conversation to a <em>live website.</em>',
  'st1.t': 'Conversation',
  'st1.d': 'You tell me about your business, who your customers are and what the website needs to achieve. No obligation.',
  'st2.t': 'Proposal',
  'st2.d': 'I send you the scope, page structure, timeline and price in writing.',
  'st3.t': 'Design & build',
  'st3.d': 'I design the screens, we review them together and, once you’re happy, I build the site and test it on phones and desktops.',
  'st4.t': 'Launch',
  'st4.d': 'We publish the site on your domain, check everything works and I show you how to keep it up to date.',

  'contact.title': 'Have a project <em>in mind?</em>',
  'contact.lead': 'Tell me what you need and where your business is at. I reply to every message personally.',
  'contact.pending': 'Contact details will be available very soon.',
  'contact.owner': 'Note for the owner (only visible in the preview): add your email and WhatsApp in the CONTACT block at the top of script.js.',
  'ch.email': 'Email',
  'ch.whatsapp': 'WhatsApp',
  'ch.subject': 'Website project enquiry',
  'ch.waText': 'Hi, I’d like to talk about a website project.',

  'footer.tag': 'Custom web design & development · Alicante and the Costa Blanca',
  'footer.nav': 'Navigation',
  'footer.legal': 'Legal',
  'footer.lang': 'Language',
  'footer.note': 'This website uses no tracking cookies.',
  'legal.privacy': 'Privacy policy',
  'legal.notice': 'Legal notice',

  'pm.goals': 'Design goals',
  'pm.includes': 'Includes',
  'pm.cta': 'I want a site like this',

  'legal.privacyBody': `
    <h2 id="privTitle">Privacy policy</h2>
    <p class="pending">Draft pending review. Complete the marked details and have it checked by a professional before publishing the website.</p>
    <h3>Data controller</h3>
    <p><span class="pending">[Pending: name or company name, tax ID (NIF) and address]</span><br />Email: <span class="pending" data-fill="email">[Pending: contact email]</span></p>
    <h3>What data this website collects</h3>
    <p>This website has no forms, uses no analytics or advertising cookies and loads no third-party services. It only stores the language you choose in your browser (local storage) so it is remembered on your next visit. This is never sent to any server.</p>
    <h3>If you contact me</h3>
    <p>If you write to me by email or WhatsApp, I will use your details only to reply to your enquiry and, if we agree to work together, to manage the project. WhatsApp is a Meta Platforms service subject to its own privacy policy.</p>
    <h3>Hosting</h3>
    <p>The website’s hosting provider may log technical data, such as IP addresses, for security and operational purposes.</p>
    <h3>Your rights</h3>
    <p>You can request access to, correction or deletion of your data by writing to the email above. You can also file a complaint with the Spanish Data Protection Agency (www.aepd.es).</p>`,
  'legal.noticeBody': `
    <h2 id="legalTitle">Legal notice</h2>
    <p class="pending">Draft pending review. Spanish Law 34/2002 (LSSI) requires the owner’s identifying details to be shown.</p>
    <h3>Owner</h3>
    <p>Name: <span class="pending">[Pending]</span><br />Tax ID (NIF): <span class="pending">[Pending]</span><br />Address: <span class="pending">[Pending]</span><br />Email: <span class="pending" data-fill="email">[Pending]</span></p>
    <h3>Activity</h3>
    <p>Website design and development.</p>
    <h3>Intellectual property</h3>
    <p>The portfolio projects are original design concepts created for demonstration purposes. The business names shown in them are fictitious.</p>`
};

const ES_EXTRA = {
  'meta.title': document.title,
  'meta.desc': document.querySelector('meta[name="description"]').content,
  'aria.menuClose': 'Cerrar menú',
  'ch.email': 'Email',
  'ch.whatsapp': 'WhatsApp',
  'ch.subject': 'Consulta sobre un proyecto web',
  'ch.waText': 'Hola, me gustaría hablar sobre un proyecto web.'
};

/* Capture the Spanish originals straight from the markup */
const ES = { ...ES_EXTRA };
document.querySelectorAll('[data-i18n]').forEach(el => {
  const k = el.dataset.i18n;
  if (!(k in ES)) ES[k] = el.innerHTML;
});
document.querySelectorAll('[data-i18n-aria]').forEach(el => {
  const k = el.dataset.i18nAria;
  if (!(k in ES)) ES[k] = el.getAttribute('aria-label');
});

let lang = 'es';
const t = key => (lang === 'en' ? EN[key] : ES[key]) ?? ES[key] ?? '';

/* =================================================================
   PROJECTS (concept work — clearly labelled, no invented results)
   ================================================================= */
const PROJECTS = {
  rest: {
    title: 'Casa Brisa',
    es: {
      eyebrow: 'Proyecto conceptual · Restaurante',
      desc: 'Concepto de web para un restaurante de cocina mediterránea en la costa. La carta y la reserva están siempre a un toque, y la fotografía del local marca el tono desde la primera pantalla.',
      goals: ['Que reservar mesa sea la acción más visible en cada página', 'Carta legible en el móvil, sin archivos PDF', 'Transmitir el ambiente del local antes de la visita'],
      tags: ['Carta digital', 'Reservas', 'Ubicación y horarios', 'Versión en inglés'],
      pages: ['Inicio', 'Carta', 'Móvil']
    },
    en: {
      eyebrow: 'Concept project · Restaurant',
      desc: 'A website concept for a Mediterranean restaurant on the coast. The menu and bookings are always one tap away, and photography of the venue sets the tone from the first screen.',
      goals: ['Make booking a table the most visible action on every page', 'A menu that reads well on phones, no PDFs', 'Convey the atmosphere before guests arrive'],
      tags: ['Digital menu', 'Bookings', 'Location & opening hours', 'Spanish/English'],
      pages: ['Home', 'Menu', 'Mobile']
    },
    page: `
      <div class="s-nav"><b>Casa Brisa</b><span>Carta</span><span>Reservas</span><span>Contacto</span></div>
      <strong class="s-page-title">La carta</strong>
      <ul class="s-menu">
        <li><span>Arroz del senyoret</span><span>18</span></li>
        <li><span>Pescado del día a la brasa</span><span>24</span></li>
        <li><span>Arroz negro</span><span>17</span></li>
        <li><span>Gamba roja de Dénia</span><span>s/m</span></li>
        <li><span>Fideuà</span><span>16</span></li>
        <li><span>Ensalada de tomate y salazones</span><span>12</span></li>
        <li><span>Coca de verduras</span><span>9</span></li>
        <li><span>Flan de la casa</span><span>6</span></li>
      </ul>`,
    mobile: `
      <div class="s-nav"><b>Casa Brisa</b><span>☰</span></div>
      <strong class="s-m-title">Cocina de mercado frente al mar.</strong>
      <p class="s-m-text">Arroces, pescado del día y producto local.</p>
      <div class="s-photo s-photo--sea"></div>
      <em class="s-btn">Reservar mesa</em>`
  },
  home: {
    title: 'Mirador',
    es: {
      eyebrow: 'Proyecto conceptual · Inmobiliaria',
      desc: 'Concepto de web para una inmobiliaria de la Costa Blanca. Búsqueda sencilla, fichas de vivienda claras y contacto directo con el agente desde cada propiedad.',
      goals: ['Encontrar una vivienda en pocos pasos', 'Fichas con la información que el comprador busca primero', 'Contacto directo con el agente desde cada ficha'],
      tags: ['Buscador', 'Fichas de propiedad', 'Captación de vendedores', 'Multidioma'],
      pages: ['Inicio', 'Ficha de vivienda', 'Móvil']
    },
    en: {
      eyebrow: 'Concept project · Estate agency',
      desc: 'A website concept for a Costa Blanca estate agency. Simple search, clear property pages and a direct line to the agent from every listing.',
      goals: ['Find a property in just a few steps', 'Listings that show what buyers look for first', 'Contact the agent directly from every listing'],
      tags: ['Property search', 'Listing pages', 'Seller enquiries', 'Multilingual'],
      pages: ['Home', 'Property page', 'Mobile']
    },
    page: `
      <div class="s-nav"><b>Mirador</b><span>Viviendas</span><span>Vender</span><span>Contacto</span></div>
      <strong class="s-page-title">Villa en Jávea</strong>
      <div class="s-detail">
        <div class="s-photo s-photo--villa"></div>
        <ul class="s-facts">
          <li><span>Habitaciones</span><span>4</span></li>
          <li><span>Baños</span><span>3</span></li>
          <li><span>Superficie</span><span>220 m²</span></li>
          <li><span>Parcela</span><span>900 m²</span></li>
          <li><span>Vistas</span><span>Mar</span></li>
          <em class="s-btn">Contactar con el agente</em>
        </ul>
      </div>`,
    mobile: `
      <div class="s-nav"><b>Mirador</b><span>☰</span></div>
      <strong class="s-m-title">Viviendas con vistas en la Costa Blanca.</strong>
      <div class="s-photo s-photo--villa"></div>
      <p class="s-m-text">Villa · Jávea — 4 hab · 220 m²</p>
      <em class="s-btn">Buscar vivienda</em>`
  },
  barb: {
    title: 'Navaja',
    es: {
      eyebrow: 'Proyecto conceptual · Barbería',
      desc: 'Concepto de web para una barbería de barrio. Servicios y duración a la vista, y una cita que se pide en segundos desde el móvil.',
      goals: ['Pedir cita en menos de un minuto', 'Servicios y duraciones claros, sin letra pequeña', 'Una identidad reconocible a primera vista'],
      tags: ['Cita online', 'Servicios', 'Equipo', 'Horarios'],
      pages: ['Inicio', 'Pedir cita', 'Móvil']
    },
    en: {
      eyebrow: 'Concept project · Barbershop',
      desc: 'A website concept for a neighbourhood barbershop. Services and timings in plain sight, and an appointment that takes seconds to book from a phone.',
      goals: ['Book an appointment in under a minute', 'Clear services and timings, no small print', 'An identity you recognise at first glance'],
      tags: ['Online booking', 'Services', 'Team', 'Opening hours'],
      pages: ['Home', 'Book', 'Mobile']
    },
    page: `
      <div class="s-nav"><b>Navaja</b><span>Servicios</span><span>Equipo</span><span>Cita</span></div>
      <strong class="s-page-title">PIDE TU CITA</strong>
      <div class="s-slots">
        <span>Lun 10:00</span><span>Lun 11:30</span><span class="on">Mar 10:30</span><span>Mar 17:00</span>
        <span>Mié 12:00</span><span>Jue 18:30</span><span>Vie 16:00</span><span>Sáb 10:00</span>
      </div>
      <ul class="s-list">
        <li><span>Corte clásico</span><span>30 min</span></li>
        <li><span>Corte + barba</span><span>50 min</span></li>
      </ul>`,
    mobile: `
      <div class="s-nav"><b>Navaja</b><span>☰</span></div>
      <strong class="s-m-title">Corte, barba y calma.</strong>
      <ul class="s-list">
        <li><span>Corte clásico</span><span>30 min</span></li>
        <li><span>Arreglo de barba</span><span>20 min</span></li>
        <li><span>Afeitado a navaja</span><span>40 min</span></li>
      </ul>
      <em class="s-btn">Pedir cita</em>`
  }
};

/* =================================================================
   HELPERS
   ================================================================= */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
const validEmail = v => typeof v === 'string' && v.length <= 254 && EMAIL_RE.test(v.trim());
const cleanPhone = v => String(v || '').replace(/[^\d]/g, '');
const validPhone = v => /^\d{8,15}$/.test(cleanPhone(v));

let scrollLocks = 0;
function lockScroll()   { scrollLocks++; document.body.classList.add('locked'); }
function unlockScroll() { scrollLocks = Math.max(0, scrollLocks - 1); if (!scrollLocks) document.body.classList.remove('locked'); }

/* =================================================================
   NAV — scroll state & mobile drawer
   ================================================================= */
const nav    = $('#nav');
const burger = $('#burger');
const drawer = $('#drawer');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });
nav.classList.toggle('scrolled', window.scrollY > 24);

function setDrawer(open) {
  const isOpen = drawer.classList.contains('open');
  if (open === isOpen) return;
  drawer.classList.toggle('open', open);
  nav.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', t(open ? 'aria.menuClose' : 'aria.menu'));
  open ? lockScroll() : unlockScroll();
}
burger.addEventListener('click', () => setDrawer(!drawer.classList.contains('open')));
$$('a', drawer).forEach(a => a.addEventListener('click', () => setDrawer(false)));
window.addEventListener('resize', () => { if (window.innerWidth > 900) setDrawer(false); }, { passive: true });

/* =================================================================
   REVEAL ON SCROLL
   ================================================================= */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach(el => revealObs.observe(el));

/* =================================================================
   HERO HEADLINE — word-by-word reveal (DOM-based, CSP-safe)
   ================================================================= */
const heroTitle = $('#heroTitle');
let heroShown = false;

function splitWords(root) {
  let i = 0;
  (function walk(node) {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const outer = document.createElement('span');
          const inner = document.createElement('span');
          outer.className = 'w';
          inner.textContent = part;
          inner.style.transitionDelay = `${i++ * 55}ms`;
          outer.appendChild(inner);
          frag.appendChild(outer);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  })(root);
}

function showHero() {
  heroShown = true;
  requestAnimationFrame(() => requestAnimationFrame(() => heroTitle.classList.add('words-in')));
}

/* =================================================================
   CONTACT CHANNELS
   ================================================================= */
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

function contactLinks() {
  const out = [];
  if (validEmail(CONTACT.email)) {
    const email = CONTACT.email.trim();
    out.push({
      label: t('ch.email'),
      value: email,
      href: `mailto:${email}?subject=${encodeURIComponent(t('ch.subject'))}`,
      external: false
    });
  }
  if (validPhone(CONTACT.whatsapp)) {
    const digits = cleanPhone(CONTACT.whatsapp);
    out.push({
      label: t('ch.whatsapp'),
      value: `+${digits}`,
      href: `https://wa.me/${digits}?text=${encodeURIComponent(t('ch.waText'))}`,
      external: true
    });
  }
  return out;
}

function makeLink(c, className) {
  const a = document.createElement('a');
  a.href = c.href;
  a.className = className;
  if (c.external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  return a;
}

function renderContact() {
  const links = contactLinks();
  const list  = $('#channels');
  list.textContent = '';

  links.forEach(c => {
    const li = document.createElement('li');
    const a  = makeLink(c, 'channel');
    const l  = document.createElement('span'); l.className = 'channel__label'; l.textContent = c.label;
    const v  = document.createElement('span'); v.className = 'channel__value'; v.textContent = c.value;
    a.append(l, v);
    a.insertAdjacentHTML('beforeend', ARROW);
    li.appendChild(a);
    list.appendChild(li);
  });

  const fc = $('#footerChannels');
  fc.textContent = '';
  links.forEach(c => {
    const a = makeLink(c, '');
    a.textContent = c.value;
    fc.appendChild(a);
  });
  $('#footerContact').hidden = links.length === 0;

  const isPreview = /(\.replit\.dev|\.repl\.co|localhost|127\.0\.0\.1)$/.test(location.hostname);
  list.hidden = links.length === 0;
  $('#contactPending').hidden = links.length > 0;
  $('#ownerNote').hidden = links.length > 0 || !isPreview;

  /* Fill the email into the legal texts once it is configured */
  if (validEmail(CONTACT.email)) {
    $$('[data-fill="email"]').forEach(el => {
      el.textContent = CONTACT.email.trim();
      el.classList.remove('pending');
    });
  }
}

/* =================================================================
   LANGUAGE SWITCHING
   ================================================================= */
function applyLang(next, persist) {
  lang = next === 'en' ? 'en' : 'es';
  document.documentElement.lang = lang;

  $$('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  burger.setAttribute('aria-label', t(drawer.classList.contains('open') ? 'aria.menuClose' : 'aria.menu'));

  document.title = t('meta.title');
  $('meta[name="description"]').content = t('meta.desc');
  $('meta[property="og:title"]').content = t('meta.title');
  $('meta[property="og:locale"]').content = lang === 'en' ? 'en_GB' : 'es_ES';

  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));

  splitWords(heroTitle);
  if (heroShown) heroTitle.classList.add('words-in');

  renderContact();
  if (openKey) fillModal(openKey);

  if (persist) { try { localStorage.setItem('lang', lang); } catch (_) { /* storage unavailable */ } }
}

$$('[data-lang]').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.lang !== lang) applyLang(b.dataset.lang, true);
}));

/* =================================================================
   PORTFOLIO SLIDER
   ================================================================= */
const stage   = $('.work__stage');
const track   = $('#track');
const slides  = $$('.slide', track);
const prevBtn = $('#prevBtn');
const nextBtn = $('#nextBtn');
const countEl = $('#workCount');
const barEl   = $('#workBar');
const total   = slides.length;
let current   = 0;

const pad = n => String(n).padStart(2, '0');

function slideStep() {
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  return slides[0].getBoundingClientRect().width + gap;
}

function goTo(i) {
  current = Math.max(0, Math.min(i, total - 1));
  track.style.transform = `translateX(${-current * slideStep()}px)`;
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === total - 1;
  countEl.textContent = `${pad(current + 1)} / ${pad(total)}`;
  barEl.style.width = `${100 / total}%`;
  barEl.style.transform = `translateX(${current * 100}%)`;
}

prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn.addEventListener('click', () => goTo(current + 1));
window.addEventListener('resize', () => goTo(current), { passive: true });

/* Drag / swipe with pointer events */
let dragX = null, dragged = false;
stage.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  dragX = e.clientX; dragged = false;
});
window.addEventListener('pointermove', e => {
  if (dragX === null) return;
  const dx = e.clientX - dragX;
  if (Math.abs(dx) > 8) stage.classList.add('dragging');
  if (Math.abs(dx) > 60) {
    dragged = true; dragX = null; stage.classList.remove('dragging');
    goTo(dx < 0 ? current + 1 : current - 1);
  }
});
window.addEventListener('pointerup', () => { dragX = null; stage.classList.remove('dragging'); });
window.addEventListener('pointercancel', () => { dragX = null; stage.classList.remove('dragging'); });

/* Gentle autoplay — only while visible, idle and motion is allowed */
let hovering = false, stageVisible = false;
stage.addEventListener('mouseenter', () => { hovering = true; });
stage.addEventListener('mouseleave', () => { hovering = false; });
stage.addEventListener('focusin',   () => { hovering = true; });
stage.addEventListener('focusout',  () => { hovering = false; });
new IntersectionObserver(([e]) => { stageVisible = e.isIntersecting; }, { threshold: 0.4 }).observe(stage);
if (!reducedMotion) {
  setInterval(() => {
    if (stageVisible && !hovering && !openKey && !document.hidden) goTo(current < total - 1 ? current + 1 : 0);
  }, 6000);
}

/* Keyboard arrows when the portfolio is on screen */
document.addEventListener('keydown', e => {
  if (openKey || $('dialog[open]') || !stageVisible) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)) return;
  if (e.key === 'ArrowRight') goTo(current + 1);
  if (e.key === 'ArrowLeft')  goTo(current - 1);
});

/* =================================================================
   PROJECT MODAL
   ================================================================= */
const overlay  = $('#pmOverlay');
const pmTrack  = $('#pmTrack');
const pmPrev   = $('#pmPrev');
const pmNext   = $('#pmNext');
const pmClose  = $('#pmClose');
let openKey    = null;
let gIndex     = 0;
let gTotal     = 0;
let lastFocus  = null;

function screenEl(key, inner) {
  const s = document.createElement('div');
  s.className = `screen screen--${key}`;
  s.innerHTML = `<div class="screen__bar"><i></i><i></i><i></i><span>${PROJECTS[key].title.toLowerCase()}</span></div><div class="screen__body">${inner}</div>`;
  return s;
}

function buildFrames(key) {
  pmTrack.textContent = '';
  const p = PROJECTS[key];

  const f1 = document.createElement('div');
  f1.className = 'pm-frame';
  const home = $(`.slide[data-project="${key}"] .screen`).cloneNode(true);
  home.classList.remove('slide__trigger');
  f1.appendChild(home);

  const f2 = document.createElement('div');
  f2.className = 'pm-frame';
  f2.appendChild(screenEl(key, p.page));

  const f3 = document.createElement('div');
  f3.className = 'pm-frame pm-frame--mobile';
  f3.appendChild(screenEl(key, p.mobile));

  [f1, f2, f3].forEach(f => { f.setAttribute('aria-hidden', 'true'); pmTrack.appendChild(f); });
  gTotal = 3;
}

function fillModal(key) {
  const p = PROJECTS[key];
  const d = p[lang];
  $('#pmEyebrow').textContent = d.eyebrow;
  $('#pmTitle').textContent   = p.title;
  $('#pmDesc').textContent    = d.desc;

  const goals = $('#pmGoals'); goals.textContent = '';
  d.goals.forEach(g => { const li = document.createElement('li'); li.textContent = g; goals.appendChild(li); });
  const tags = $('#pmTags'); tags.textContent = '';
  d.tags.forEach(g => { const li = document.createElement('li'); li.textContent = g; tags.appendChild(li); });

  gGoTo(gIndex);
}

function gGoTo(i) {
  gIndex = Math.max(0, Math.min(i, gTotal - 1));
  pmTrack.style.transform = `translateX(${-gIndex * 100}%)`;
  $('#pmCounter').textContent = `${gIndex + 1} / ${gTotal}`;
  pmPrev.disabled = gIndex === 0;
  pmNext.disabled = gIndex === gTotal - 1;
  if (openKey) $('#pmPage').textContent = PROJECTS[openKey][lang].pages[gIndex];
}

function openModal(key) {
  if (!PROJECTS[key]) return;
  lastFocus = document.activeElement;
  openKey = key;
  gIndex = 0;
  buildFrames(key);
  fillModal(key);
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  lockScroll();
  setTimeout(() => pmClose.focus(), 50);
}

function closeModal() {
  if (!openKey) return;
  openKey = null;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  unlockScroll();
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
}

pmPrev.addEventListener('click', () => gGoTo(gIndex - 1));
pmNext.addEventListener('click', () => gGoTo(gIndex + 1));
pmClose.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
$('#pmCta').addEventListener('click', closeModal);

let pmTouchX = null;
$('#pmWrap').addEventListener('touchstart', e => { pmTouchX = e.touches[0].clientX; }, { passive: true });
$('#pmWrap').addEventListener('touchend', e => {
  if (pmTouchX === null) return;
  const dx = e.changedTouches[0].clientX - pmTouchX;
  if (Math.abs(dx) > 40) gGoTo(dx < 0 ? gIndex + 1 : gIndex - 1);
  pmTouchX = null;
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && drawer.classList.contains('open')) { setDrawer(false); burger.focus(); return; }
  if (!openKey) return;
  if (e.key === 'Escape') { closeModal(); return; }
  if (e.key === 'ArrowRight') gGoTo(gIndex + 1);
  if (e.key === 'ArrowLeft')  gGoTo(gIndex - 1);
  if (e.key === 'Tab') {
    const f = $$('button:not(:disabled), a[href]', $('#pm'));
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

slides.forEach(slide => {
  const key = slide.dataset.project;
  $('.slide__trigger', slide).addEventListener('click', () => { if (!dragged) openModal(key); dragged = false; });
  $('.slide__open', slide).addEventListener('click', () => openModal(key));
});

/* =================================================================
   LEGAL DIALOGS
   ================================================================= */
$$('[data-dialog]').forEach(btn => {
  const dlg = document.getElementById(btn.dataset.dialog);
  if (!dlg || typeof dlg.showModal !== 'function') return;
  btn.addEventListener('click', () => { dlg.showModal(); lockScroll(); });
});
$$('dialog.legal').forEach(dlg => {
  dlg.addEventListener('close', unlockScroll);
  dlg.addEventListener('click', e => {
    if (e.target.closest('[data-close]') || e.target === dlg) dlg.close();
  });
});

/* =================================================================
   MOBILE CTA BAR — visible after the hero, hidden at contact
   ================================================================= */
const sticky = $('#stickyCta');
const seen = { hero: true, contact: false, footer: false };
const syncSticky = () => sticky.classList.toggle('show', !seen.hero && !seen.contact && !seen.footer);
[['hero', '.hero__actions'], ['contact', '#contacto'], ['footer', '.footer']].forEach(([k, sel]) => {
  new IntersectionObserver(([e]) => { seen[k] = e.isIntersecting; syncSticky(); }).observe($(sel));
});

/* =================================================================
   INIT
   ================================================================= */
$('#year').textContent = new Date().getFullYear();

let saved = null;
try { saved = localStorage.getItem('lang'); } catch (_) { /* storage unavailable */ }
applyLang(saved === 'en' ? 'en' : 'es', false);
goTo(0);
showHero();
