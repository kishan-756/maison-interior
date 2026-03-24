/* ===========================
   MAISON STUDIO — script.js
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ===========================
     1. PAGE LOADER
     =========================== */
  const loader = document.getElementById('loader');

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      // Trigger hero reveals after load
      triggerHeroReveals();
    }, 2000);
  });

  document.body.style.overflow = 'hidden';


  /* ===========================
     2. CUSTOM CURSOR
     =========================== */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Smooth follower animation
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    follower.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    follower.style.opacity = '0.6';
  });


  /* ===========================
     3. HEADER SCROLL EFFECT
     =========================== */
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });


  /* ===========================
     4. FULLSCREEN MENU
     =========================== */
  const menuBtn = document.getElementById('menu-btn');
  const nav = document.getElementById('fullscreen-nav');
  let menuOpen = false;

  menuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    menuBtn.classList.toggle('open', menuOpen);
    nav.classList.toggle('open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  });

  // Close menu on nav link click
  document.querySelectorAll('[data-close]').forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      menuBtn.classList.remove('open');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) {
      menuOpen = false;
      menuBtn.classList.remove('open');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });


  /* ===========================
     5. HERO IMAGE SLIDESHOW
     =========================== */
  const heroImg1 = document.querySelector('.hero-img-1');
  const heroImg2 = document.querySelector('.hero-img-2');
  const heroCount = document.getElementById('hero-count');
  const counterFill = document.getElementById('counter-fill');

  let currentSlide = 1;

  function cycleHero() {
    if (currentSlide === 1) {
      heroImg2.classList.add('active');
      heroImg1.classList.add('fade-out');
      currentSlide = 2;
      heroCount.textContent = '02';
    } else {
      heroImg2.classList.remove('active');
      heroImg1.classList.remove('fade-out');
      currentSlide = 1;
      heroCount.textContent = '01';
    }
    // Reset counter fill animation
    counterFill.style.transition = 'none';
    counterFill.style.width = '0%';
    setTimeout(() => {
      counterFill.style.transition = 'width 5s linear';
      counterFill.style.width = '100%';
    }, 50);
  }

  // Start the fill animation
  setTimeout(() => {
    counterFill.style.transition = 'width 5s linear';
    counterFill.style.width = '100%';
  }, 2200);

  setInterval(cycleHero, 5000);


  /* ===========================
     6. SCROLL REVEAL
     =========================== */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings slightly
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
        const idx = siblings.indexOf(entry.target);
        const delay = Math.min(idx * 80, 400);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  function triggerHeroReveals() {
    const heroReveals = document.querySelectorAll('.hero .reveal');
    heroReveals.forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 120);
    });
  }


  /* ===========================
     7. TESTIMONIAL CAROUSEL
     =========================== */
  const testimonials = document.querySelectorAll('.testimonial');
  const dots = document.querySelectorAll('.dot');
  let currentTestimonial = 0;
  let testimonialInterval;

  function showTestimonial(index) {
    testimonials[currentTestimonial].classList.remove('active');
    dots[currentTestimonial].classList.remove('active');
    currentTestimonial = index;
    testimonials[currentTestimonial].classList.add('active');
    dots[currentTestimonial].classList.add('active');
  }

  function nextTestimonial() {
    const next = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(next);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(testimonialInterval);
      showTestimonial(parseInt(dot.dataset.index));
      testimonialInterval = setInterval(nextTestimonial, 5000);
    });
  });

  testimonialInterval = setInterval(nextTestimonial, 5000);


  /* ===========================
     8. CONTACT FORM
     =========================== */
  const form = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending...';
    btn.style.opacity = '0.6';

    // Simulate API call
    setTimeout(() => {
      form.reset();
      btn.style.display = 'none';
      formSuccess.classList.add('visible');
    }, 1500);
  });


  /* ===========================
     9. PROJECT HOVER — CURSOR TEXT
     =========================== */
  const projects = document.querySelectorAll('.project');

  projects.forEach(project => {
    project.addEventListener('mouseenter', () => {
      follower.style.width = '80px';
      follower.style.height = '80px';
      follower.style.borderColor = 'var(--gold)';
    });
    project.addEventListener('mouseleave', () => {
      follower.style.width = '';
      follower.style.height = '';
      follower.style.borderColor = '';
    });
  });


  /* ===========================
     10. SMOOTH SCROLL FOR NAV LINKS
     =========================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ===========================
     11. PARALLAX ON HERO
     =========================== */
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg && scrollY < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
  }, { passive: true });


  /* ===========================
     12. SERVICE HOVER EXPAND
     =========================== */
  const services = document.querySelectorAll('.service');

  services.forEach(service => {
    const p = service.querySelector('p');
    // Initially collapse description, expand on hover
    service.addEventListener('mouseenter', () => {
      p.style.maxHeight = p.scrollHeight + 'px';
      p.style.opacity = '1';
    });
  });

});
