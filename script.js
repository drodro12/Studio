/* =============================================
   NAV — scroll state & mobile drawer
   ============================================= */
const nav    = document.getElementById('nav');
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  drawer.classList.toggle('open');
  document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
});

drawer.querySelectorAll('.drawer-link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* =============================================
   SMOOTH SCROLL
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const id = this.getAttribute('href');
    if (id === '#') return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
    window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - navH, behavior: 'smooth' });
  });
});

/* =============================================
   REVEAL ON SCROLL
   ============================================= */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* =============================================
   SHOWCASE SLIDER
   ============================================= */
const track     = document.getElementById('track');
const prevBtn   = document.getElementById('prevBtn');
const nextBtn   = document.getElementById('nextBtn');
const dots      = document.querySelectorAll('.dot');
const slides    = document.querySelectorAll('.slide');
const total     = slides.length;
let current     = 0;
let isDragging  = false;
let startX      = 0;
let scrollStart = 0;

function getSlideWidth() {
  return slides[0].offsetWidth + 24;
}

function goTo(index) {
  current = Math.max(0, Math.min(index, total - 1));
  track.style.transform = `translateX(-${current * getSlideWidth()}px)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === current));
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === total - 1;
}

prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn.addEventListener('click', () => goTo(current + 1));
dots.forEach(d => d.addEventListener('click', () => goTo(+d.dataset.i)));

const wrap = document.querySelector('.showcase__track-wrap');

wrap.addEventListener('mousedown', e => {
  isDragging  = true;
  startX      = e.clientX;
  scrollStart = current;
  wrap.style.cursor = 'grabbing';
});
window.addEventListener('mousemove', e => {
  if (!isDragging) return;
  const dx = e.clientX - startX;
  if (Math.abs(dx) > 60) {
    isDragging = false;
    wrap.style.cursor = 'grab';
    goTo(dx < 0 ? scrollStart + 1 : scrollStart - 1);
  }
});
window.addEventListener('mouseup', () => {
  isDragging = false;
  wrap.style.cursor = 'grab';
});

let touchStartX = 0;
wrap.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
wrap.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) goTo(dx < 0 ? current + 1 : current - 1);
});

let autoPlay = setInterval(() => goTo(current < total - 1 ? current + 1 : 0), 5000);
wrap.addEventListener('mouseenter', () => clearInterval(autoPlay));
wrap.addEventListener('mouseleave', () => {
  autoPlay = setInterval(() => goTo(current < total - 1 ? current + 1 : 0), 5000);
});

window.addEventListener('resize', () => goTo(current), { passive: true });
goTo(0);

/* Keyboard — showcase (blocked when modal open) */
document.addEventListener('keydown', e => {
  const modalOpen = document.getElementById('pmOverlay').classList.contains('open');
  if (!modalOpen) {
    if (e.key === 'ArrowRight') goTo(current + 1);
    if (e.key === 'ArrowLeft')  goTo(current - 1);
  }
});

/* =============================================
   HERO HEADLINE — staggered word reveal
   ============================================= */
function wrapWords(el) {
  if (!el) return;
  const html  = el.innerHTML;
  const parts = html.split(/(<[^>]+>|&[^;]+;)/g);
  let out = '';
  parts.forEach(part => {
    if (part.startsWith('<') || part.startsWith('&')) {
      out += part;
    } else {
      out += part.split(/\s+/).filter(Boolean).map((w, i) =>
        `<span class="word-wrap"><span class="word" style="transition-delay:${i * 60}ms">${w}</span></span>`
      ).join(' ');
    }
  });
  el.innerHTML = out;
}

const wordStyle = document.createElement('style');
wordStyle.textContent = `
  .word-wrap { display: inline-block; overflow: hidden; vertical-align: bottom; }
  .word { display: inline-block; transform: translateY(110%); opacity: 0;
    transition: transform 0.8s cubic-bezier(0.16,1,0.3,1), opacity 0.8s ease; }
  .word-in { transform: translateY(0); opacity: 1; }
`;
document.head.appendChild(wordStyle);

const headline = document.querySelector('.hero__headline');
wrapWords(headline);

const headlineObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.word').forEach(w => w.classList.add('word-in'));
      headlineObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

if (headline) headlineObserver.observe(headline);

/* =============================================
   PORTFOLIO MODAL
   ============================================= */
const PROJECTS = {
  auto: {
    eyebrow: 'Auto Detailing · Project 01',
    title:   'AutoShine Detailing',
    desc:    'A conversion-focused booking site for a premium mobile auto detailing company. Designed to build trust fast and drive online reservations — with a clear service menu, before/after gallery, and a sticky booking CTA.',
    stats: [
      { num: '60+', label: 'Reservations / month' },
      { num: '3×',  label: 'More leads vs old site' },
      { num: '7d',  label: 'Delivery time' }
    ],
    features: [
      'Mobile-first booking flow',
      'Before & after photo gallery',
      'Google Reviews integration',
      'Click-to-call emergency button'
    ],
    url: 'autoshine.com',
    frames: [
      { page: 'Homepage', heroClass: 'pm-f-hero--warm',  layout: 'hero-grid-section' },
      { page: 'Services', heroClass: 'pm-f-hero--warm2', layout: 'grid-text' },
      { page: 'Booking',  heroClass: 'pm-f-hero--cool',  layout: 'form-side' }
    ]
  },
  dental: {
    eyebrow: 'Dental Clinic · Project 02',
    title:   'BrightSmile Dental',
    desc:    'A trust-first website for a growing dental practice. Soft, clinical color palette with clear service categories, patient testimonials, and an online appointment booking system that reduced no-shows by 40%.',
    stats: [
      { num: '65%',  label: 'More online bookings' },
      { num: '40%',  label: 'Fewer no-shows' },
      { num: '4.9★', label: 'Patient satisfaction' }
    ],
    features: [
      'Online appointment booking',
      'Service & pricing pages',
      'Patient testimonials carousel',
      'Insurance accepted section'
    ],
    url: 'brightsmiledental.com',
    frames: [
      { page: 'Homepage',     heroClass: 'pm-f-hero--cool',  layout: 'hero-grid-section' },
      { page: 'Appointments', heroClass: 'pm-f-hero--cool2', layout: 'form-side' },
      { page: 'Services',     heroClass: 'pm-f-hero--warm',  layout: 'grid-text' }
    ]
  },
  plumb: {
    eyebrow: 'Plumbing Co. · Project 03',
    title:   'Metro Plumbing',
    desc:    'An emergency-first website for a 24/7 plumbing company. Bold, high-contrast design with a prominent emergency call button, fast-load performance, and a review-driven trust section that doubled inbound calls.',
    stats: [
      { num: '2×', label: 'More inbound calls' },
      { num: '#1', label: 'Google rank — local area' },
      { num: '98', label: 'PageSpeed score' }
    ],
    features: [
      '24/7 emergency call button',
      'Service area map section',
      'Star-rated review showcase',
      'Sub-2s page load time'
    ],
    url: 'metroplumbing.com',
    frames: [
      { page: 'Homepage', heroClass: 'pm-f-hero--blue',  layout: 'hero-grid-section' },
      { page: 'Services', heroClass: 'pm-f-hero--blue2', layout: 'grid-text' },
      { page: 'Reviews',  heroClass: 'pm-f-hero--cool',  layout: 'form-side' }
    ]
  }
};

function buildLayout(frame) {
  const fnav  = `<div class="pm-f-nav"></div>`;
  const hero  = `<div class="pm-f-hero ${frame.heroClass}"></div>`;
  const grid  = `<div class="pm-f-grid">
    <div class="pm-f-block"></div><div class="pm-f-block"></div><div class="pm-f-block"></div>
  </div>`;
  const lines = `<div class="pm-f-lines">
    <div class="pm-f-line" style="width:78%"></div>
    <div class="pm-f-line" style="width:60%"></div>
    <div class="pm-f-line" style="width:44%"></div>
  </div>`;
  const img  = `<div class="pm-f-block pm-f-block--tall"></div>`;
  const row2 = `<div class="pm-f-row"><div class="pm-f-block"></div><div class="pm-f-block"></div></div>`;

  if (frame.layout === 'hero-grid-section') return fnav + hero + grid + row2;
  if (frame.layout === 'grid-text')         return fnav + hero + `<div class="pm-f-row">${lines}${img}</div>` + grid;
  return                                           fnav + hero + `<div class="pm-f-row">${img}${lines}</div>` + row2;
}

function buildFrame(frame, url) {
  const el = document.createElement('div');
  el.className = 'pm-frame';
  el.innerHTML = `
    <div class="pm-frame__chrome">
      <div class="pm-frame__dots"><span></span><span></span><span></span></div>
      <div class="pm-frame__url">${url} — ${frame.page}</div>
    </div>
    <div class="pm-frame__body">${buildLayout(frame)}</div>
  `;
  return el;
}

let gCurrent = 0;
let gTotal   = 0;
let pmPrevFn, pmNextFn;

function openModal(key) {
  const project = PROJECTS[key];
  if (!project) return;

  const overlay = document.getElementById('pmOverlay');
  const pmTrack = document.getElementById('pmTrack');
  const pmDots  = document.getElementById('pmDots');
  const pmPrev  = document.getElementById('pmPrev');
  const pmNext  = document.getElementById('pmNext');

  document.getElementById('pmEyebrow').textContent = project.eyebrow;
  document.getElementById('pmTitle').textContent   = project.title;
  document.getElementById('pmDesc').textContent    = project.desc;

  document.getElementById('pmStats').innerHTML = project.stats.map(s =>
    `<div class="pm-stat">
      <div class="pm-stat__num">${s.num}</div>
      <div class="pm-stat__label">${s.label}</div>
    </div>`
  ).join('');

  document.getElementById('pmTags').innerHTML = project.features.map(f =>
    `<div class="pm-feature">${f}</div>`
  ).join('');

  pmTrack.innerHTML = '';
  project.frames.forEach(f => pmTrack.appendChild(buildFrame(f, project.url)));

  gCurrent = 0;
  gTotal   = project.frames.length;

  pmDots.innerHTML = project.frames.map((_, i) =>
    `<button class="pm-dot${i === 0 ? ' active' : ''}" data-gi="${i}" aria-label="Screen ${i + 1}"></button>`
  ).join('');

  function gGoTo(idx) {
    gCurrent = Math.max(0, Math.min(idx, gTotal - 1));
    pmTrack.style.transform = `translateX(-${gCurrent * 100}%)`;
    pmDots.querySelectorAll('.pm-dot').forEach((d, i) => d.classList.toggle('active', i === gCurrent));
    document.getElementById('pmCounter').textContent = `${gCurrent + 1} / ${gTotal}`;
    pmPrev.disabled = gCurrent === 0;
    pmNext.disabled = gCurrent === gTotal - 1;
  }

  if (pmPrevFn) pmPrev.removeEventListener('click', pmPrevFn);
  if (pmNextFn) pmNext.removeEventListener('click', pmNextFn);
  pmPrevFn = () => gGoTo(gCurrent - 1);
  pmNextFn = () => gGoTo(gCurrent + 1);
  pmPrev.addEventListener('click', pmPrevFn);
  pmNext.addEventListener('click', pmNextFn);

  pmDots.querySelectorAll('.pm-dot').forEach(d => {
    d.addEventListener('click', () => gGoTo(+d.dataset.gi));
  });

  /* Touch swipe inside gallery */
  const gWrap = document.querySelector('.pm-gallery__track-wrap');
  let gTouchX = 0;
  gWrap.addEventListener('touchstart', e => { gTouchX = e.touches[0].clientX; }, { passive: true, once: true });
  gWrap.addEventListener('touchend',   e => {
    const dx = e.changedTouches[0].clientX - gTouchX;
    if (Math.abs(dx) > 40) gGoTo(dx < 0 ? gCurrent + 1 : gCurrent - 1);
  }, { once: true });

  gGoTo(0);
  document.body.style.overflow = 'hidden';
  overlay.classList.add('open');
}

function closeModal() {
  document.getElementById('pmOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('pmClose').addEventListener('click', closeModal);
document.getElementById('pmOverlay').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeModal();
});

document.addEventListener('keydown', e => {
  const isOpen = document.getElementById('pmOverlay').classList.contains('open');
  if (!isOpen) return;
  if (e.key === 'Escape') { closeModal(); return; }
  if (e.key === 'ArrowRight' && !document.getElementById('pmNext').disabled) document.getElementById('pmNext').click();
  if (e.key === 'ArrowLeft'  && !document.getElementById('pmPrev').disabled) document.getElementById('pmPrev').click();
});

document.querySelectorAll('.slide__trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const key = trigger.closest('[data-project]')?.dataset.project;
    if (key) openModal(key);
  });
});
