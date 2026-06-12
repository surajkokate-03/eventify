/* ═══════════════════════════════════════════════
   EVENTIFY — script.js
   Vanilla JS: nav, animations, counters, form, filter
═══════════════════════════════════════════════ */

'use strict';

/* ─── DOM READY ───────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initCounters();
  initEventFilter();
  initPricingToggle();
  initContactForm();
  initLazyImages();
  initBackToTop();
  initFooter();
  initSmoothScroll();
  initKeyboardNav();
});

/* ─── NAVBAR ──────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Sticky shadow on scroll
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    highlightActiveSection();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // Active nav link based on scroll position
  function highlightActiveSection() {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollPos >= top && scrollPos < top + height);
      }
    });
  }
}

/* ─── MOBILE MENU ─────────────────────────── */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Create overlay
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  document.body.appendChild(overlay);

  const openMenu = () => {
    hamburger.classList.add('open');
    navLinks.classList.add('open');
    overlay.classList.add('visible');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    overlay.classList.remove('visible');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  // Close on nav link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMenu();
      hamburger.focus();
    }
  });

  // Close on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeMenu();
  }, { passive: true });
}

/* ─── SCROLL ANIMATIONS ───────────────────── */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in');
  if (!elements.length) return;

  // Stagger children within a grid/list
  const grids = document.querySelectorAll(
    '.services-grid, .events-grid, .testimonials-grid, .pricing-grid, .stats-grid'
  );
  grids.forEach(grid => {
    const children = grid.querySelectorAll('.fade-in');
    children.forEach((child, i) => {
      child.style.transitionDelay = `${i * 0.08}s`;
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

/* ─── ANIMATED COUNTERS ───────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(num % 1000 === 0 ? 0 : 1) + 'K';
    }
    return num.toString();
  };

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const startTime = performance.now();
    const startValue = 0;

    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.round(easeOutQuart(progress) * (target - startValue) + startValue);

      el.textContent = formatNumber(current) + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = formatNumber(target) + suffix;
      }
    };

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(counter => observer.observe(counter));
}

/* ─── EVENT FILTER ────────────────────────── */
function initEventFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const eventCards = document.querySelectorAll('.event-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update active button
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      // Filter cards with transition
      eventCards.forEach(card => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;

        if (show) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          // Trigger reflow
          void card.offsetWidth;
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        } else {
          card.style.transition = 'opacity 0.2s ease';
          card.style.opacity = '0';
          setTimeout(() => {
            card.classList.add('hidden');
          }, 200);
        }
      });
    });
  });
}

/* ─── PRICING TOGGLE ──────────────────────── */
function initPricingToggle() {
  const monthlyBtn = document.getElementById('monthlyBtn');
  const annualBtn = document.getElementById('annualBtn');
  const amounts = document.querySelectorAll('.price-amount');
  if (!monthlyBtn || !annualBtn) return;

  const updatePrices = (isAnnual) => {
    amounts.forEach(el => {
      const monthly = parseInt(el.dataset.monthly, 10);
      const annual = parseInt(el.dataset.annual, 10);
      const target = isAnnual ? annual : monthly;

      // Animate price change
      el.style.transform = 'translateY(-4px)';
      el.style.opacity = '0';
      setTimeout(() => {
        el.textContent = '$' + target;
        el.style.transition = 'transform 0.25s ease, opacity 0.25s ease';
        el.style.transform = 'translateY(0)';
        el.style.opacity = '1';
      }, 150);
    });
  };

  monthlyBtn.addEventListener('click', () => {
    monthlyBtn.classList.add('active');
    monthlyBtn.setAttribute('aria-pressed', 'true');
    annualBtn.classList.remove('active');
    annualBtn.setAttribute('aria-pressed', 'false');
    updatePrices(false);
  });

  annualBtn.addEventListener('click', () => {
    annualBtn.classList.add('active');
    annualBtn.setAttribute('aria-pressed', 'true');
    monthlyBtn.classList.remove('active');
    monthlyBtn.setAttribute('aria-pressed', 'false');
    updatePrices(true);
  });
}

/* ─── CONTACT FORM ────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');
  if (!form) return;

  const validators = {
    name: (v) => v.trim().length >= 2 ? '' : 'Please enter your full name (at least 2 characters).',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email address.',
    subject: (v) => v.trim().length >= 3 ? '' : 'Please enter a subject (at least 3 characters).',
    message: (v) => v.trim().length >= 10 ? '' : 'Please enter a message (at least 10 characters).',
  };

  const showError = (input, message) => {
    input.classList.add('error');
    const errorEl = input.parentElement.querySelector('.form-error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
  };

  const clearError = (input) => {
    input.classList.remove('error');
    const errorEl = input.parentElement.querySelector('.form-error');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
  };

  // Live validation on blur
  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('blur', () => {
      const validator = validators[field.name];
      if (validator) {
        const error = validator(field.value);
        error ? showError(field, error) : clearError(field);
      }
    });
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) clearError(field);
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    let isValid = true;
    const fields = form.querySelectorAll('input, textarea');

    fields.forEach(field => {
      const validator = validators[field.name];
      if (validator) {
        const error = validator(field.value);
        if (error) {
          showError(field, error);
          isValid = false;
        } else {
          clearError(field);
        }
      }
    });

    if (!isValid) {
      // Focus first error field
      const firstError = form.querySelector('.error');
      if (firstError) firstError.focus();
      return;
    }

    // Simulate submit (no actual backend)
    submitBtn.disabled = true;
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="spin" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
      Sending…
    `;
    submitBtn.style.opacity = '0.8';

    await new Promise(resolve => setTimeout(resolve, 1400));

    form.reset();
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    submitBtn.style.opacity = '';
    successMsg.removeAttribute('hidden');

    setTimeout(() => {
      successMsg.setAttribute('hidden', '');
    }, 6000);
  });

  // Newsletter form
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      if (input && input.value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        const btn = newsletterForm.querySelector('button');
        const origHTML = btn.innerHTML;
        btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
        btn.style.background = 'linear-gradient(135deg,#34d399,#10b981)';
        input.value = '';
        setTimeout(() => {
          btn.innerHTML = origHTML;
          btn.style.background = '';
        }, 3000);
      }
    });
  }
}

/* ─── LAZY IMAGES ─────────────────────────── */
function initLazyImages() {
  const lazyImgs = document.querySelectorAll('img.lazy');
  if (!lazyImgs.length) return;

  if ('IntersectionObserver' in window) {
    const imgObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            const src = img.dataset.src;
            if (src) {
              img.src = src;
              img.addEventListener('load', () => {
                img.classList.add('loaded');
                img.removeAttribute('data-src');
              });
              img.addEventListener('error', () => {
                // Fallback gradient if image fails to load
                img.classList.add('loaded');
              });
            }
            imgObserver.unobserve(img);
          }
        });
      },
      { rootMargin: '200px 0px' }
    );

    lazyImgs.forEach(img => imgObserver.observe(img));
  } else {
    // Fallback: load all immediately
    lazyImgs.forEach(img => {
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.classList.add('loaded');
      }
    });
  }
}

/* ─── BACK TO TOP ─────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.removeAttribute('hidden');
    } else {
      btn.setAttribute('hidden', '');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─── FOOTER YEAR ─────────────────────────── */
function initFooter() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ─── SMOOTH SCROLL ───────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = document.getElementById('navbar').offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
        window.scrollTo({ top, behavior: 'smooth' });
        // Update focus for accessibility
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });
  });
}

/* ─── KEYBOARD NAVIGATION ─────────────────── */
function initKeyboardNav() {
  // Trap focus inside mobile menu when open
  const navLinks = document.getElementById('navLinks');
  navLinks.addEventListener('keydown', (e) => {
    if (!navLinks.classList.contains('open')) return;
    const focusable = navLinks.querySelectorAll('a, button');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Add spin animation style
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin { to { transform: rotate(360deg); } }
    .spin { animation: spin 0.8s linear infinite; }
  `;
  document.head.appendChild(style);
}
