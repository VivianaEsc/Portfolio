/* ═════════════════════════════════════════════════════
   VIVIANA — Portfolio Scripts
   Data Engineering & Advanced Analytics
   ═════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  /* ─── NAVBAR SCROLL EFFECT ─── */
  const navbar = document.getElementById('navbar');

  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ─── MOBILE MENU TOGGLE ─── */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ─── SCROLL REVEAL (Intersection Observer) ─── */
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  /* ─── ACTIVE NAV LINK ON SCROLL ─── */
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a:not(.nav-cta)');

  const activateNavLink = () => {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navItems.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', activateNavLink, { passive: true });

  /* ─── SMOOTH SCROLL FOR ANCHOR LINKS ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 72; // navbar height
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  /* ─── CONTACT FORM HANDLER ─── */
  const contactForm = document.getElementById('contactForm');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const message = document.getElementById('formMessage').value.trim();

    if (!name || !email || !message) return;

    // Simulated send — replace with actual API endpoint
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = 'Enviando…';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';

    setTimeout(() => {
      submitBtn.textContent = '¡Mensaje enviado!';
      submitBtn.style.background = '#6B4EFF';
      submitBtn.style.color = '#fff';

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.style.background = '';
        submitBtn.style.color = '';
        contactForm.reset();
      }, 2500);
    }, 1200);
  });

  /* ─── COUNTER ANIMATION FOR METRICS ─── */
  const metricNumbers = document.querySelectorAll('.resultado-number');
  let metricsAnimated = false;

  const animateCounter = (el) => {
    const text = el.textContent.trim();
    const prefix = text.match(/^[+-]/) ? text[0] : '';
    const suffix = text.match(/%$/) ? '%' : '';
    const num = Number.parseInt(text.replaceAll(/\D/g, ''), 10);

    if (Number.isNaN(num)) return;

    let current = 0;
    const duration = 1600;
    const step = Math.ceil(num / (duration / 16));

    const counter = setInterval(() => {
      current += step;
      if (current >= num) {
        current = num;
        clearInterval(counter);
      }
      el.textContent = `${prefix}${current}${suffix}`;
    }, 16);
  };

  const metricsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !metricsAnimated) {
          metricsAnimated = true;
          metricNumbers.forEach(el => animateCounter(el));
          metricsObserver.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  const resultadosSection = document.getElementById('resultados');
  if (resultadosSection) {
    metricsObserver.observe(resultadosSection);
  }
});
