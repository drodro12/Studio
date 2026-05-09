/* =============================================
   NAVIGATION — scroll state & mobile menu
   ============================================= */
const nav      = document.getElementById('nav');
const burger   = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  toggleStickyCta();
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
   SMOOTH SCROLL (anchor links)
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h')) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* =============================================
   REVEAL ON SCROLL (IntersectionObserver)
   ============================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* =============================================
   STICKY CTA (mobile — hide near footer)
   ============================================= */
const stickyCta = document.getElementById('stickyCta');
const footer    = document.querySelector('.footer');

function toggleStickyCta() {
  if (!stickyCta) return;
  const footerTop = footer ? footer.getBoundingClientRect().top : Infinity;
  const nearBottom = footerTop < window.innerHeight + 100;
  stickyCta.style.opacity   = nearBottom ? '0' : '1';
  stickyCta.style.pointerEvents = nearBottom ? 'none' : 'auto';
}
toggleStickyCta();

/* =============================================
   CONTACT FORM — validation & submit
   ============================================= */
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name    = form.querySelector('#name');
  const email   = form.querySelector('#email');
  const message = form.querySelector('#message');

  clearErrors();

  let valid = true;

  if (!name.value.trim()) {
    showError(name, 'Please enter your name.');
    valid = false;
  }

  if (!email.value.trim() || !isValidEmail(email.value)) {
    showError(email, 'Please enter a valid email address.');
    valid = false;
  }

  if (!message.value.trim() || message.value.trim().length < 10) {
    showError(message, 'Please enter a message (at least 10 characters).');
    valid = false;
  }

  if (!valid) return;

  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    form.reset();
    btn.textContent = 'Send Message';
    btn.disabled = false;
    formSuccess.classList.add('visible');
    setTimeout(() => formSuccess.classList.remove('visible'), 5000);
  }, 1200);
});

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

function showError(input, msg) {
  input.style.borderColor = '#f87171';
  const err = document.createElement('span');
  err.className = 'field-error';
  err.textContent = msg;
  err.style.cssText = 'font-size:0.78rem;color:#f87171;margin-top:4px;display:block;';
  input.parentNode.appendChild(err);
}

function clearErrors() {
  form.querySelectorAll('.field-error').forEach(el => el.remove());
  form.querySelectorAll('input, textarea').forEach(el => {
    el.style.borderColor = '';
  });
}

/* =============================================
   STAT NUMBER COUNT-UP ANIMATION
   ============================================= */
function animateCountUp(el) {
  const raw   = el.textContent.trim();
  const isPlus = raw.startsWith('+');
  const pct    = raw.endsWith('%');
  const num    = parseFloat(raw.replace(/[^0-9.]/g, ''));
  if (isNaN(num)) return;

  const duration = 1800;
  const start    = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = Math.round(eased * num);
    el.textContent = (isPlus ? '+' : '') + current + (pct ? '%' : (raw.endsWith('+') ? '+' : ''));
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = raw;
  }
  requestAnimationFrame(update);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCountUp(entry.target);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll('.stat__num, .vc__val').forEach(el => {
  statObserver.observe(el);
});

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
          ? '#ffffff'
          : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));
