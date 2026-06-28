/**
 * ============================================================
 * SILAS RAJ PORTFOLIO — MAIN JAVASCRIPT
 * Premium interactions, animations, and form handling
 * ============================================================
 */

'use strict';

/* ==================== DOM ELEMENTS ==================== */
const DOM = {
  loader: document.getElementById('loader'),
  scrollProgress: document.getElementById('scroll-progress'),
  header: document.getElementById('header'),
  navMenu: document.getElementById('nav-menu'),
  navToggle: document.getElementById('nav-toggle'),
  navLinks: document.querySelectorAll('.nav-link'),
  floatingNav: document.getElementById('floating-nav'),
  floatingNavItems: document.querySelectorAll('.floating-nav-item'),
  typingText: document.getElementById('typing-text'),
  backToTop: document.getElementById('back-to-top'),
  contactForm: document.getElementById('contact-form'),
  newsletterForm: document.getElementById('newsletter-form'),
  toast: document.getElementById('toast'),
  lightbox: document.getElementById('lightbox'),
  lightboxImage: document.querySelector('.lightbox-image'),
  lightboxClose: document.querySelector('.lightbox-close'),
  mouseSpotlight: document.getElementById('mouse-spotlight'),
  particlesCanvas: document.getElementById('particles-canvas'),
  cursorTrailCanvas: document.getElementById('cursor-trail'),
};

/* ==================== CONFIGURATION ==================== */
const CONFIG = {
  typingPhrases: [
    'AI Enthusiast',
    'B.Tech IT Student',
    'Python Learner',
    'SAILU AI Creator',
  ],
  typingSpeed: 80,
  deletingSpeed: 40,
  pauseDuration: 2000,
  loaderDuration: 2200,
  particleCount: 60,
  trailLength: 20,
};

/* ==================== INITIALIZATION ==================== */
document.addEventListener('DOMContentLoaded', init);

function init() {
  document.body.classList.add('loading');
  initLoader();
  initNavigation();
  initTypingEffect();
  initScrollEffects();
  initRevealAnimations();
  initSkillBars();
  initCounters();
  initTiltCards();
  initMagneticButtons();
  initRippleButtons();
  initFAQ();
  initLightbox();
  initContactForm();
  initNewsletterForm();
  initLazyLoading();
  initParticles();
  initCursorTrail();
  initMouseSpotlight();
  initTimelineAnimation();
  initBackToTop();
  initSmoothScroll();
}

/* ==================== LOADER ==================== */
function initLoader() {
  window.addEventListener('load', () => {
    setTimeout(() => {
      DOM.loader.classList.add('hidden');
      document.body.classList.remove('loading');
      document.body.classList.add('loaded');

      // Trigger initial reveal animations for hero
      document.querySelectorAll('.hero .reveal').forEach((el, i) => {
        setTimeout(() => el.classList.add('active'), i * 200);
      });
    }, CONFIG.loaderDuration);
  });
}

/* ==================== NAVIGATION ==================== */
function initNavigation() {
  // Mobile menu toggle
  DOM.navToggle.addEventListener('click', () => {
    const isActive = DOM.navMenu.classList.toggle('active');
    DOM.navToggle.classList.toggle('active');
    DOM.navToggle.setAttribute('aria-expanded', isActive);
    document.body.style.overflow = isActive ? 'hidden' : '';
  });

  // Close mobile menu on link click
  DOM.navLinks.forEach(link => {
    link.addEventListener('click', () => {
      DOM.navMenu.classList.remove('active');
      DOM.navToggle.classList.remove('active');
      DOM.navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        DOM.navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });

        DOM.floatingNavItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav();
}

/* ==================== TYPING EFFECT ==================== */
function initTypingEffect() {
  if (!DOM.typingText) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentPhrase = CONFIG.typingPhrases[phraseIndex];

    if (isDeleting) {
      DOM.typingText.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      DOM.typingText.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? CONFIG.deletingSpeed : CONFIG.typingSpeed;

    if (!isDeleting && charIndex === currentPhrase.length) {
      speed = CONFIG.pauseDuration;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % CONFIG.typingPhrases.length;
      speed = 500;
    }

    setTimeout(type, speed);
  }

  // Start typing after loader
  setTimeout(type, CONFIG.loaderDuration + 500);
}

/* ==================== SCROLL EFFECTS ==================== */
function initScrollEffects() {
  function handleScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollY / docHeight) * 100;

    // Scroll progress bar
    if (DOM.scrollProgress) {
      DOM.scrollProgress.style.width = `${scrollPercent}%`;
      DOM.scrollProgress.setAttribute('aria-valuenow', Math.round(scrollPercent));
    }

    // Sticky header
    if (DOM.header) {
      DOM.header.classList.toggle('scrolled', scrollY > 50);
    }

    // Floating nav visibility
    if (DOM.floatingNav) {
      DOM.floatingNav.classList.toggle('visible', scrollY > 400);
    }

    // Parallax on hero image
    const heroImage = document.querySelector('.hero-image');
    if (heroImage && scrollY < window.innerHeight) {
      heroImage.style.transform = `translateY(${scrollY * 0.15}px)`;
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ==================== SCROLL REVEAL ==================== */
function initRevealAnimations() {
  const revealElements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger animation within same section
          const siblings = entry.target.parentElement.querySelectorAll('.reveal');
          const siblingIndex = Array.from(siblings).indexOf(entry.target);

          setTimeout(() => {
            entry.target.classList.add('active');
          }, siblingIndex * 100);

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  revealElements.forEach(el => observer.observe(el));
}

/* ==================== SKILL BARS ==================== */
function initSkillBars() {
  const skillBars = document.querySelectorAll('.skill-progress');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const progress = entry.target.dataset.progress;
          entry.target.style.width = `${progress}%`;
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  skillBars.forEach(bar => observer.observe(bar));
}

/* ==================== ANIMATED COUNTERS ==================== */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');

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

function animateCounter(element) {
  const target = parseInt(element.dataset.target, 10);
  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.floor(eased * target);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target;
    }
  }

  requestAnimationFrame(update);
}

/* ==================== CARD TILT EFFECT ==================== */
function initTiltCards() {
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
      card.style.transition = 'transform 0.5s ease';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease';
    });
  });
}

/* ==================== MAGNETIC BUTTONS ==================== */
function initMagneticButtons() {
  const magneticElements = document.querySelectorAll('.magnetic');

  magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0, 0)';
      el.style.transition = 'transform 0.4s ease';
    });

    el.addEventListener('mouseenter', () => {
      el.style.transition = 'transform 0.1s ease';
    });
  });
}

/* ==================== RIPPLE BUTTONS ==================== */
function initRippleButtons() {
  const rippleButtons = document.querySelectorAll('.ripple');

  rippleButtons.forEach(button => {
    button.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.classList.add('ripple-effect');

      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      this.appendChild(ripple);

      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
}

/* ==================== FAQ ACCORDION ==================== */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==================== LIGHTBOX ==================== */
function initLightbox() {
  const triggers = document.querySelectorAll('.lightbox-trigger');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const src = trigger.dataset.src;
      if (src && DOM.lightbox && DOM.lightboxImage) {
        DOM.lightboxImage.src = src;
        DOM.lightbox.classList.add('active');
        DOM.lightbox.removeAttribute('hidden');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeLightbox() {
    DOM.lightbox.classList.remove('active');
    DOM.lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  if (DOM.lightboxClose) {
    DOM.lightboxClose.addEventListener('click', closeLightbox);
  }

  if (DOM.lightbox) {
    DOM.lightbox.addEventListener('click', (e) => {
      if (e.target === DOM.lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && DOM.lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}

/* ==================== CONTACT FORM ==================== */
function initContactForm() {
  if (!DOM.contactForm) return;

  DOM.contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fields = {
      name: document.getElementById('contact-name'),
      email: document.getElementById('contact-email'),
      subject: document.getElementById('contact-subject'),
      message: document.getElementById('contact-message'),
    };

    let isValid = true;

    // Clear previous errors
    Object.values(fields).forEach(field => {
      clearFieldError(field);
    });

    // Validate name
    if (!fields.name.value.trim()) {
      showFieldError(fields.name, 'Name is required');
      isValid = false;
    } else if (fields.name.value.trim().length < 2) {
      showFieldError(fields.name, 'Name must be at least 2 characters');
      isValid = false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!fields.email.value.trim()) {
      showFieldError(fields.email, 'Email is required');
      isValid = false;
    } else if (!emailRegex.test(fields.email.value.trim())) {
      showFieldError(fields.email, 'Please enter a valid email');
      isValid = false;
    }

    // Validate subject
    if (!fields.subject.value.trim()) {
      showFieldError(fields.subject, 'Subject is required');
      isValid = false;
    }

    // Validate message
    if (!fields.message.value.trim()) {
      showFieldError(fields.message, 'Message is required');
      isValid = false;
    } else if (fields.message.value.trim().length < 10) {
      showFieldError(fields.message, 'Message must be at least 10 characters');
      isValid = false;
    }

    if (isValid) {
      // Simulate form submission
      showToast('Message sent successfully! I\'ll get back to you soon.');
      DOM.contactForm.reset();
    }
  });
}

/* ==================== NEWSLETTER FORM ==================== */
function initNewsletterForm() {
  if (!DOM.newsletterForm) return;

  const emailInput = document.getElementById('newsletter-email');
  const errorEl = document.getElementById('newsletter-error');

  DOM.newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    errorEl.textContent = '';

    if (!emailInput.value.trim()) {
      errorEl.textContent = 'Email is required';
      return;
    }

    if (!emailRegex.test(emailInput.value.trim())) {
      errorEl.textContent = 'Please enter a valid email';
      return;
    }

    showToast('Successfully subscribed to the newsletter!');
    emailInput.value = '';
  });
}

/* ==================== FORM HELPERS ==================== */
function showFieldError(field, message) {
  field.classList.add('error');
  const errorEl = field.parentElement.querySelector('.form-error');
  if (errorEl) errorEl.textContent = message;
}

function clearFieldError(field) {
  field.classList.remove('error');
  const errorEl = field.parentElement.querySelector('.form-error');
  if (errorEl) errorEl.textContent = '';
}

/* ==================== TOAST NOTIFICATION ==================== */
function showToast(message) {
  const toastMessage = DOM.toast.querySelector('.toast-message');
  toastMessage.textContent = message;
  DOM.toast.classList.add('show');

  setTimeout(() => {
    DOM.toast.classList.remove('show');
  }, 4000);
}

/* ==================== LAZY LOADING IMAGES ==================== */
function initLazyLoading() {
  const lazyImages = document.querySelectorAll('.lazy-img');

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;

            if (img.dataset.src) {
              img.src = img.dataset.src;
            }

            img.addEventListener('load', () => {
              img.classList.add('loaded');
            });

            // If already cached/loaded
            if (img.complete) {
              img.classList.add('loaded');
            }

            imageObserver.unobserve(img);
          }
        });
      },
      { rootMargin: '100px' }
    );

    lazyImages.forEach(img => {
      if (img.complete && img.naturalHeight > 0) {
        img.classList.add('loaded');
      } else {
        img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
      }
      imageObserver.observe(img);
    });
  } else {
    lazyImages.forEach(img => img.classList.add('loaded'));
  }
}

/* ==================== PARTICLE BACKGROUND ==================== */
function initParticles() {
  const canvas = DOM.particlesCanvas;
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    const count = window.innerWidth < 768 ? 30 : CONFIG.particleCount;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, i) => {
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99, 102, 241, ${particle.opacity})`;
      ctx.fill();

      // Connect nearby particles
      particles.slice(i + 1).forEach(other => {
        const dx = particle.x - other.x;
        const dy = particle.y - other.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 120) {
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${0.08 * (1 - distance / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });

      // Update position
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      // Wrap around edges
      if (particle.x < 0) particle.x = canvas.width;
      if (particle.x > canvas.width) particle.x = 0;
      if (particle.y < 0) particle.y = canvas.height;
      if (particle.y > canvas.height) particle.y = 0;
    });

    animationId = requestAnimationFrame(drawParticles);
  }

  resize();
  createParticles();
  drawParticles();

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });

  // Pause particles when tab is hidden (performance)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else {
      drawParticles();
    }
  });
}

/* ==================== CURSOR TRAIL ==================== */
function initCursorTrail() {
  const canvas = DOM.cursorTrailCanvas;
  if (!canvas || window.innerWidth < 768) return;

  const ctx = canvas.getContext('2d');
  const trail = [];
  let mouseX = 0;
  let mouseY = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    trail.push({ x: mouseX, y: mouseY, age: 0 });

    if (trail.length > CONFIG.trailLength) {
      trail.shift();
    }
  });

  function drawTrail() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    trail.forEach((point, index) => {
      point.age++;
      const opacity = (1 - point.age / CONFIG.trailLength) * 0.3;
      const size = (1 - point.age / CONFIG.trailLength) * 4;

      ctx.beginPath();
      ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(168, 85, 247, ${opacity})`;
      ctx.fill();
    });

    // Remove old points
    while (trail.length > 0 && trail[0].age >= CONFIG.trailLength) {
      trail.shift();
    }

    requestAnimationFrame(drawTrail);
  }

  resize();
  drawTrail();
  window.addEventListener('resize', resize);
}

/* ==================== MOUSE SPOTLIGHT ==================== */
function initMouseSpotlight() {
  const spotlight = DOM.mouseSpotlight;
  if (!spotlight || window.innerWidth < 768) return;

  document.addEventListener('mousemove', (e) => {
    spotlight.style.left = `${e.clientX}px`;
    spotlight.style.top = `${e.clientY}px`;
  });
}

/* ==================== TIMELINE ANIMATION ==================== */
function initTimelineAnimation() {
  const timelineItems = document.querySelectorAll('.timeline-item');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('active');
          }, index * 200);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  timelineItems.forEach(item => observer.observe(item));
}

/* ==================== BACK TO TOP ==================== */
function initBackToTop() {
  if (!DOM.backToTop) return;

  window.addEventListener('scroll', () => {
    DOM.backToTop.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  DOM.backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==================== SMOOTH SCROLL ==================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}
