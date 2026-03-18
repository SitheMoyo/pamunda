// ===== PAMUNDA AGRICULTURAL MARKETING – ENHANCED SCRIPTS =====

async function loadComponents() {
  const headerPlaceholder = document.getElementById('header-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  
  if (headerPlaceholder) {
    try {
      const res = await fetch('components/header.html?v=3');
      headerPlaceholder.outerHTML = await res.text();
    } catch (e) {
      console.error('Failed to load header:', e);
    }
  }
  
  if (footerPlaceholder) {
    try {
      const res = await fetch('components/footer.html?v=3');
      footerPlaceholder.outerHTML = await res.text();
    } catch (e) {
      console.error('Failed to load footer:', e);
    }
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  await loadComponents();

  // =============================================
  // 1. SCROLL PROGRESS BAR
  // =============================================
  const scrollProgress = document.createElement('div');
  scrollProgress.classList.add('scroll-progress');
  document.body.prepend(scrollProgress);

  // =============================================
  // 2. BACK-TO-TOP BUTTON
  // =============================================
  const backToTop = document.createElement('button');
  backToTop.classList.add('back-to-top');
  backToTop.innerHTML = '↑';
  backToTop.setAttribute('aria-label', 'Back to top');
  document.body.appendChild(backToTop);

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // =============================================
  // 3. MOBILE NAVIGATION
  // =============================================
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav__list');
  const navOverlay = document.querySelector('.nav-overlay');
  const navLinks = document.querySelectorAll('.nav__link');

  function toggleNav() {
    navToggle.classList.toggle('active');
    navList.classList.toggle('open');
    navOverlay.classList.toggle('active');
    document.body.style.overflow = navList.classList.contains('open') ? 'hidden' : '';
  }

  if (navToggle) navToggle.addEventListener('click', toggleNav);
  if (navOverlay) navOverlay.addEventListener('click', toggleNav);
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navList.classList.contains('open')) toggleNav();
    });
  });

  // =============================================
  // 4. STICKY HEADER + SCROLL HANDLERS
  // =============================================
  const header = document.querySelector('.header');
  let lastScroll = 0;
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollY / docHeight) * 100;

        // Scroll progress bar
        scrollProgress.style.width = scrollPercent + '%';

        // Header shadow
        if (scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }

        // Back-to-top visibility
        if (scrollY > 400) {
          backToTop.classList.add('visible');
        } else {
          backToTop.classList.remove('visible');
        }

        // Parallax hero background
        const heroBg = document.querySelector('.hero__bg img');
        if (heroBg && scrollY < window.innerHeight) {
          heroBg.style.transform = `scale(1.05) translateY(${scrollY * 0.15}px)`;
        }

        lastScroll = scrollY;
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // =============================================
  // 5. ACTIVE NAV LINK
  // =============================================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // =============================================
  // 6. SCROLL ANIMATIONS (Intersection Observer)
  // =============================================
  const animSelectors = '.fade-up, .fade-left, .fade-right, .scale-up';
  const animEls = document.querySelectorAll(animSelectors);

  if (animEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );
    animEls.forEach(el => observer.observe(el));
  }

  // =============================================
  // 7. COUNTER ANIMATION (enhanced easing)
  // =============================================
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.count, 10);
            const suffix = el.dataset.suffix || '';
            const duration = 1800; // ms
            const start = performance.now();

            function easeOutCubic(t) {
              return 1 - Math.pow(1 - t, 3);
            }

            function update(now) {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              const eased = easeOutCubic(progress);
              const current = Math.round(eased * target);
              el.textContent = current.toLocaleString() + suffix;

              if (progress < 1) {
                requestAnimationFrame(update);
              }
            }

            requestAnimationFrame(update);
            counterObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(el => counterObserver.observe(el));
  }

  // =============================================
  // 8. TILT EFFECT ON SERVICE CARDS
  // =============================================
  const tiltCards = document.querySelectorAll('.service-card, .value-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // =============================================
  // 9. MAGNETIC BUTTON EFFECT
  // =============================================
  const magneticBtns = document.querySelectorAll('.btn--primary, .btn--white');
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translateY(-2px) translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // =============================================
  // 10. BUTTON RIPPLE EFFECT
  // =============================================
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        border-radius: 50%;
        background: rgba(255,255,255,0.3);
        transform: scale(0);
        animation: ripple-effect 0.6s ease-out forwards;
        pointer-events: none;
      `;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Add ripple keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple-effect {
      to { transform: scale(2.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  // =============================================
  // 11. SMOOTH SECTION SCROLL FOR ANCHOR LINKS
  // =============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // =============================================
  // 12. CONTACT FORM (visual feedback)
  // =============================================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '✓ Message Sent!';
      btn.style.background = 'linear-gradient(135deg, var(--clr-primary-400), var(--clr-primary-600))';
      btn.style.pointerEvents = 'none';

      // Success animation
      btn.style.transform = 'scale(1.02)';
      setTimeout(() => { btn.style.transform = ''; }, 200);

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.style.pointerEvents = '';
        contactForm.reset();
      }, 2500);
    });
  }

  // =============================================
  // 13. TYPING EFFECT FOR HERO (if present)
  // =============================================
  const heroTitle = document.querySelector('.hero__title');
  if (heroTitle) {
    const span = heroTitle.querySelector('span');
    if (span) {
      const text = span.textContent;
      span.textContent = '';
      span.style.borderRight = '2px solid var(--clr-accent-400)';

      let i = 0;
      function typeChar() {
        if (i < text.length) {
          span.textContent += text.charAt(i);
          i++;
          setTimeout(typeChar, 80);
        } else {
          // Blink cursor then remove
          setTimeout(() => {
            span.style.borderRight = 'none';
          }, 1500);
        }
      }

      // Start typing after hero entrance animation
      setTimeout(typeChar, 1200);
    }
  }

  // =============================================
  // 14. IMAGE LAZY LOAD WITH FADE
  // =============================================
  const images = document.querySelectorAll('.about-image img, .hero__bg img');
  images.forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.8s ease';

    if (img.complete) {
      img.style.opacity = '1';
    } else {
      img.addEventListener('load', () => {
        img.style.opacity = '1';
      });
    }
  });

});
