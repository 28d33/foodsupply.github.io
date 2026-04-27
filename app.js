// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => { navLinks.classList.remove('open'); hamburger.classList.remove('open'); });
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.step-card, .feature-card, .benefit-list li, .impact-metric, .perks-list li'
).forEach(el => { el.classList.add('reveal'); revealObserver.observe(el); });

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1800;
  const start = performance.now();
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat-number').forEach(animateCounter);
      statsObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ===== FORM VALIDATION & SUBMIT =====
const form = document.getElementById('earlyAccessForm');
const successState = document.getElementById('success-state');

function validateField(id, errorId, validator, msg) {
  const el = document.getElementById(id);
  const err = document.getElementById(errorId);
  const val = el ? el.value.trim() : '';
  if (!validator(val)) { if (err) err.textContent = msg; if (el) el.style.borderColor = '#f87171'; return false; }
  if (err) err.textContent = '';
  if (el) el.style.borderColor = '';
  return true;
}

function generateAccessId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = 'FL-';
  for (let i = 0; i < 12; i++) {
    if (i === 4 || i === 8) id += '-';
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
}

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let valid = true;

    valid &= validateField('full-name', 'error-name', v => v.length >= 2, 'Please enter your full name.');
    valid &= validateField('email', 'error-email', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Please enter a valid email.');
    valid &= validateField('phone', 'error-phone', v => v.replace(/\D/g,'').length >= 7, 'Please enter a valid phone number.');
    valid &= validateField('business-type', 'error-type', v => v !== '', 'Please select your business type.');
    valid &= validateField('business-name', 'error-biz', v => v.length >= 2, 'Please enter your business name.');
    valid &= validateField('city', 'error-city', v => v.length >= 2, 'Please enter your city.');

    const agreeCheck = document.getElementById('agree');
    const agreeErr = document.getElementById('error-agree');
    if (!agreeCheck.checked) {
      agreeErr.textContent = 'Please agree to the terms.';
      valid = false;
    } else { agreeErr.textContent = ''; }

    if (!valid) return;

    // Show loading
    const btnText = document.getElementById('btn-text');
    const btnArrow = document.getElementById('btn-arrow');
    const btnSpinner = document.getElementById('btn-spinner');
    const submitBtn = document.getElementById('submit-btn');
    btnText.textContent = 'Submitting…';
    btnArrow.style.display = 'none';
    btnSpinner.style.display = 'inline-block';
    submitBtn.disabled = true;

    // Simulate API call
    await new Promise(r => setTimeout(r, 1800));

    // Show success
    const accessId = generateAccessId();
    document.getElementById('access-id').textContent = accessId;
    form.style.display = 'none';
    successState.style.display = 'block';

    // Also store locally
    const submission = {
      name: document.getElementById('full-name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      businessType: document.getElementById('business-type').value,
      businessName: document.getElementById('business-name').value,
      city: document.getElementById('city').value,
      message: document.getElementById('message').value,
      accessId,
      timestamp: new Date().toISOString()
    };
    try {
      const existing = JSON.parse(localStorage.getItem('freshlink_submissions') || '[]');
      existing.push(submission);
      localStorage.setItem('freshlink_submissions', JSON.stringify(existing));
    } catch {}
  });

  // Live validation on blur
  ['full-name', 'email', 'phone', 'business-name', 'city'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('blur', () => el.style.borderColor = '');
  });
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== PARALLAX ORBS =====
window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  document.querySelectorAll('.orb').forEach((orb, i) => {
    const factor = (i + 1) * 0.5;
    orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});
