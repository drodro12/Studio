/* =============================================
   NAV — scroll state & mobile menu
   ============================================= */
const nav        = document.getElementById('nav');
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  handleStickyCta();
}, { passive: true });

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* =============================================
   SMOOTH SCROLL
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const id = this.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--nav-h')
    ) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* =============================================
   REVEAL ON SCROLL
   ============================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* =============================================
   STICKY CTA — hide near footer
   ============================================= */
const stickyCta = document.getElementById('stickyCta');
const footer    = document.querySelector('.footer');

function handleStickyCta() {
  if (!stickyCta) return;
  const footerTop   = footer ? footer.getBoundingClientRect().top : Infinity;
  const nearBottom  = footerTop < window.innerHeight + 80;
  const pastHero    = window.scrollY > 400;
  stickyCta.style.opacity      = (!nearBottom && pastHero) ? '1' : '0';
  stickyCta.style.pointerEvents = (!nearBottom && pastHero) ? 'auto' : 'none';
}
handleStickyCta();

/* =============================================
   ACTIVE NAV LINK ON SCROLL
   ============================================= */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === '#' + entry.target.id
          ? '#ffffff' : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* =============================================
   HERO DEVICE — subtle float animation
   ============================================= */
const laptopScreen = document.querySelector('.device--laptop');
if (laptopScreen) {
  let tick = 0;
  function floatDevice() {
    tick += 0.01;
    const y = Math.sin(tick) * 6;
    laptopScreen.style.transform = `translateY(${y}px)`;
    requestAnimationFrame(floatDevice);
  }
  floatDevice();
}

/* =============================================
   CTA FORM — validation & submit
   ============================================= */
const ctaSubmit  = document.getElementById('ctaSubmit');
const ctaSuccess = document.getElementById('ctaSuccess');

if (ctaSubmit) {
  ctaSubmit.addEventListener('click', function () {
    const name     = document.getElementById('ctaName');
    const business = document.getElementById('ctaBusiness');
    const email    = document.getElementById('ctaEmail');

    clearCtaErrors();

    let valid = true;

    if (!name.value.trim()) { highlightError(name); valid = false; }
    if (!business.value.trim()) { highlightError(business); valid = false; }
    if (!email.value.trim() || !validEmail(email.value)) { highlightError(email); valid = false; }

    if (!valid) return;

    ctaSubmit.textContent = 'Sending…';
    ctaSubmit.disabled = true;

    setTimeout(() => {
      name.value = '';
      business.value = '';
      email.value = '';
      ctaSubmit.innerHTML = 'Get My Free Demo <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:17px;height:17px"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
      ctaSubmit.disabled = false;
      if (ctaSuccess) {
        ctaSuccess.classList.add('visible');
        setTimeout(() => ctaSuccess.classList.remove('visible'), 6000);
      }
    }, 1400);
  });
}

function validEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

function highlightError(input) {
  input.style.borderColor = '#f87171';
  input.style.boxShadow   = '0 0 0 3px rgba(248,113,113,0.12)';
  input.addEventListener('input', () => {
    input.style.borderColor = '';
    input.style.boxShadow   = '';
  }, { once: true });
}

function clearCtaErrors() {
  ['ctaName','ctaBusiness','ctaEmail'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.style.borderColor = ''; el.style.boxShadow = ''; }
  });
}

/* =============================================
   PROCESS STEP — hover accent
   ============================================= */
document.querySelectorAll('.process-step').forEach((step, i) => {
  step.addEventListener('mouseenter', () => {
    step.querySelector('.step-num').style.background = 'var(--blue)';
    step.querySelector('.step-num').style.color      = '#fff';
  });
  step.addEventListener('mouseleave', () => {
    step.querySelector('.step-num').style.background = '';
    step.querySelector('.step-num').style.color      = '';
  });
});

/* =============================================
   WHY CARD — top accent line on hover (CSS handles it)
   Keyboard accessibility — enter triggers link
   ============================================= */
document.querySelectorAll('.project-card').forEach(card => {
  card.setAttribute('tabindex', '0');
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const link = card.querySelector('a');
      if (link) link.click();
    }
  });
});
