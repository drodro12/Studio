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
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* =============================================
   SHOWCASE SLIDER
   ============================================= */
const track    = document.getElementById('track');
const prevBtn  = document.getElementById('prevBtn');
const nextBtn  = document.getElementById('nextBtn');
const dots     = document.querySelectorAll('.dot');
const slides   = document.querySelectorAll('.slide');
const total    = slides.length;
let current    = 0;
let isDragging = false;
let startX     = 0;
let scrollStart = 0;

function getSlideWidth() {
  const slide = slides[0];
  const gap   = 24;
  return slide.offsetWidth + gap;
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

/* Keyboard */
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') goTo(current + 1);
  if (e.key === 'ArrowLeft')  goTo(current - 1);
});

/* Drag to scroll */
const wrap = document.querySelector('.showcase__track-wrap');

wrap.addEventListener('mousedown', e => {
  isDragging = true;
  startX     = e.clientX;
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

/* Touch */
let touchStartX = 0;
wrap.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
wrap.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) goTo(dx < 0 ? current + 1 : current - 1);
});

/* Auto-play */
let autoPlay = setInterval(() => goTo(current < total - 1 ? current + 1 : 0), 5000);
wrap.addEventListener('mouseenter', () => clearInterval(autoPlay));
wrap.addEventListener('mouseleave', () => {
  autoPlay = setInterval(() => goTo(current < total - 1 ? current + 1 : 0), 5000);
});

/* Resize recalculate */
window.addEventListener('resize', () => goTo(current), { passive: true });

/* Init */
goTo(0);

/* =============================================
   HERO HEADLINE — staggered word reveal
   ============================================= */
function wrapWords(el) {
  if (!el) return;
  const html = el.innerHTML;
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

/* Word styles injected once */
const wordStyle = document.createElement('style');
wordStyle.textContent = `
  .word-wrap { display: inline-block; overflow: hidden; vertical-align: bottom; }
  .word {
    display: inline-block;
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.8s cubic-bezier(0.16,1,0.3,1), opacity 0.8s ease;
  }
  .word-in { transform: translateY(0); opacity: 1; }
`;
document.head.appendChild(wordStyle);
