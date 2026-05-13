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
  const footerTop = footer ? footer.getBoundingClientRect().top : Infinity;
  const nearBottom = footerTop < window.innerHeight + 80;
  stickyCta.style.opacity      = nearBottom ? '0' : '1';
  stickyCta.style.pointerEvents = nearBottom ? 'none' : 'auto';
}
handleStickyCta();

/* =============================================
   STAT COUNT-UP ANIMATION
   ============================================= */
function countUp(el) {
  const raw     = el.textContent.trim();
  const hasPlus = raw.includes('+');
  const hasStar = raw.includes('★');
  const hasK    = raw.toLowerCase().includes('k');
  const num     = parseFloat(raw.replace(/[^0-9.]/g, ''));
  if (isNaN(num) || hasStar) return;

  const duration = 1800;
  const start    = performance.now();

  requestAnimationFrame(function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = Math.round(eased * num);
    el.textContent = (hasPlus ? '' : '') + current + (hasK ? 'k+' : hasPlus ? '+' : '');
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = raw;
  });
}

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      countUp(entry.target);
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.7 });

document.querySelectorAll('.trust-item strong').forEach(el => countObserver.observe(el));

/* =============================================
   ACTIVE NAV LINK ON SCROLL
   ============================================= */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        const isActive = link.getAttribute('href') === '#' + entry.target.id;
        link.style.color = isActive ? '#ffffff' : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* =============================================
   CONTACT FORM — validation & submit
   ============================================= */
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    const fname   = form.querySelector('#fname');
    const lname   = form.querySelector('#lname');
    const email   = form.querySelector('#email');
    const phone   = form.querySelector('#phone');
    const service = form.querySelector('#service');

    let valid = true;

    if (!fname.value.trim()) { showError(fname, 'First name is required.'); valid = false; }
    if (!lname.value.trim()) { showError(lname, 'Last name is required.'); valid = false; }
    if (!email.value.trim() || !validEmail(email.value)) { showError(email, 'Enter a valid email address.'); valid = false; }
    if (!phone.value.trim()) { showError(phone, 'Phone number is required.'); valid = false; }
    if (!service.value) { showError(service, 'Please select a service.'); valid = false; }

    if (!valid) return;

    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:18px;height:18px"><path d="M5 12h14M12 5l7 7-7 7"/></svg> Request My Free Estimate';
      btn.disabled = false;
      formSuccess.classList.add('visible');
      setTimeout(() => formSuccess.classList.remove('visible'), 6000);
    }, 1400);
  });
}

function validEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

function showError(input, msg) {
  input.style.borderColor = '#f87171';
  const err = document.createElement('span');
  err.className = 'field-error';
  err.textContent = msg;
  err.style.cssText = 'font-size:0.76rem;color:#f87171;margin-top:4px;display:block;';
  input.parentNode.appendChild(err);
}

function clearErrors() {
  form.querySelectorAll('.field-error').forEach(el => el.remove());
  form.querySelectorAll('input, textarea, select').forEach(el => {
    el.style.borderColor = '';
  });
}

/* =============================================
   SERVICE CARD IMAGE PATTERNS (CSS grid lines)
   ============================================= */
document.querySelectorAll('.service-card__img').forEach(el => {
  el.style.backgroundImage =
    `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='none'/%3E%3Cpath d='M0 40 L20 0 L40 40' fill='rgba(255,255,255,0.04)' stroke='none'/%3E%3C/svg%3E"), ` +
    getComputedStyle(el).backgroundImage;
});
