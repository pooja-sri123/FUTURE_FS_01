/* =============================================
   FUTURE_FS_01 — Premium Portfolio
   script.js
   ============================================= */

'use strict';

/* ── 1. PRELOADER ── */
(function () {
  const loader = document.getElementById('preloader');
  const fill   = document.getElementById('preloaderFill');
  if (!loader || !fill) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => { loader.classList.add('done'); }, 300);
    }
    fill.style.width = Math.min(progress, 100) + '%';
  }, 120);

  window.addEventListener('load', () => {
    progress = 100;
    fill.style.width = '100%';
    clearInterval(interval);
    setTimeout(() => { loader.classList.add('done'); }, 400);
  });
})();

/* ── 2. CUSTOM CURSOR ── */
(function () {
  const dot      = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!dot || !follower) return;

  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function animateFollower() {
    fx += (mx - fx) * 0.1;
    fy += (my - fy) * 0.1;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(animateFollower);
  })();

  // Scale on interactive elements
  const targets = document.querySelectorAll('a, button, .sk-card, .proj-card, .cert-item, .cl-item');
  targets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.style.transform      = 'translate(-50%,-50%) scale(0.6)';
      follower.style.transform = 'translate(-50%,-50%) scale(1.4)';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.transform      = '';
      follower.style.transform = '';
    });
  });
})();

/* ── 3. MOBILE MENU ── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

function openMobile()  { mobileMenu.classList.add('open');  document.body.style.overflow = 'hidden'; }
function closeMobile() { mobileMenu.classList.remove('open'); document.body.style.overflow = ''; }

if (hamburger)  hamburger.addEventListener('click', openMobile);
if (mobileClose) mobileClose.addEventListener('click', closeMobile);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMobile(); });

/* ── 4. NAVBAR SCROLL EFFECT ── */
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
})();

/* ── 5. HERO TEXT WORD REVEAL ── */
(function () {
  const words = document.querySelectorAll('.reveal-word');
  words.forEach((w, i) => {
    setTimeout(() => {
      w.classList.add('in');
    }, 800 + i * 120);
  });

  const ups = document.querySelectorAll('.reveal-up');
  ups.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('in');
    }, 1200 + i * 120);
  });
})();

/* ── 6. SCROLL REVEAL ── */
(function () {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('in'), i * 70);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  elements.forEach(el => observer.observe(el));
})();

/* ── 7. SKILL BAR ANIMATIONS ── */
(function () {
  const bars = document.querySelectorAll('.sk-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach(bar => observer.observe(bar));
})();

/* ── 8. ANIMATED COUNTERS ── */
(function () {
  const counters = document.querySelectorAll('.count');
  if (!counters.length) return;

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;

    const tick = () => {
      current += step;
      if (current >= target) { el.textContent = target; return; }
      el.textContent = Math.floor(current);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

/* ── 9. SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') { window.scrollTo({ top: 0, behavior: 'smooth' }); e.preventDefault(); return; }
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      const offset = 76;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── 10. BACK TO TOP ── */
(function () {
  const btn = document.getElementById('backTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ── 11. ACTIVE NAV HIGHLIGHT ── */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a');
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => {
          l.style.color = '';
          if (l.getAttribute('href') === '#' + entry.target.id) {
            l.style.color = 'var(--text)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();

/* ── 12. CHAR COUNTER ── */
(function () {
  const textarea = document.getElementById('cmessage');
  const counter  = document.getElementById('charCount');
  if (!textarea || !counter) return;

  textarea.addEventListener('input', () => {
    const len = textarea.value.length;
    counter.textContent = len;
    counter.style.color = len > 450 ? 'var(--red)' : '';
  });
})();

/* ── 13. CONTACT FORM ── */
(function () {
  const form      = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const status    = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', handleSubmit);

  function handleSubmit(e) {
    e.preventDefault();

    const fname   = document.getElementById('fname')?.value.trim();
    const email   = document.getElementById('cemail')?.value.trim();
    const purpose = document.getElementById('purpose')?.value;
    const message = document.getElementById('cmessage')?.value.trim();

    // Validate
    if (!fname || !email || !purpose || !message) {
      showStatus('error', '✕ Please fill in all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus('error', '✕ Please enter a valid email address.');
      return;
    }

    // Submit state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending…</span>';

    /*
     * OPTION A: Simulated (frontend demo)
     * Replace with OPTION B or C for real sending
     */
    setTimeout(() => {
      showStatus('success', '✓ Message sent! I\'ll get back to you within 24 hours. Thank you!');
      form.reset();
      document.getElementById('charCount').textContent = '0';
      resetBtn();
    }, 1800);

    /*
     * OPTION B: Real Node.js backend
     * Uncomment when your backend is ready

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fname, email, purpose, message })
    })
      .then(res => { if (!res.ok) throw new Error(); return res.json(); })
      .then(() => {
        showStatus('success', '✓ Message sent! I\'ll be in touch within 24 hours.');
        form.reset();
        resetBtn();
      })
      .catch(() => {
        showStatus('error', '✕ Something went wrong. Please email me directly.');
        resetBtn();
      });
    */

    /*
     * OPTION C: EmailJS (add your IDs below)
     * Uncomment and add your EmailJS credentials

    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', { fname, email, purpose, message })
      .then(() => {
        showStatus('success', '✓ Message sent!');
        form.reset();
        resetBtn();
      })
      .catch(() => {
        showStatus('error', '✕ Failed. Please try again.');
        resetBtn();
      });
    */
  }

  function showStatus(type, msg) {
    status.className = 'cf-status ' + type;
    status.textContent = msg;
    setTimeout(() => { status.className = 'cf-status'; }, 6000);
  }

  function resetBtn() {
    submitBtn.disabled = false;
    submitBtn.innerHTML = `
      <span>Send Message</span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
  }
})();

/* ── 14. FOOTER YEAR ── */
(function () {
  const el = document.getElementById('fyear');
  if (el) el.textContent = new Date().getFullYear();
})();

/* ── 15. ORBS PARALLAX ── */
(function () {
  const orbs = document.querySelectorAll('.orb');
  if (!orbs.length) return;

  window.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    orbs.forEach((orb, i) => {
      const strength = (i + 1) * 12;
      orb.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
    });
  }, { passive: true });
})();

/* ── 16. DEV EASTER EGG ── */
console.log(
  '%c👋 Hey Developer!',
  'color:#d4a843;font-size:20px;font-weight:bold;font-family:serif;'
);
console.log(
  '%cThanks for inspecting the code! This portfolio was built for Future Interns — FUTURE_FS_01',
  'color:#7a7870;font-size:13px;'
);