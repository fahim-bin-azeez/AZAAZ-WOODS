/* ============================================================
   AZAAZ WOODS — Interactive JavaScript
   Features:
     1. Scroll-driven Fluted Wood & Marble Teapoy SVG (0% -> 100%)
     2. Dynamic copyright year
     3. Navbar scroll state & active link highlight
     4. Mobile hamburger menu
     5. Scroll-reveal (AOS)
     6. FAQ accordion & smooth anchor scrolling
   ============================================================ */

(function () {
  'use strict';

  /* ── Dynamic Copyright Year ── */
  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ── Helpers ── */
  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function progress(pct, start, end) {
    return clamp((pct - start) / (end - start), 0, 1);
  }

  /* ── 1. Scroll-Driven Fluted Wood & Marble Teapoy SVG ── */
  const teapoyWidget = document.getElementById('teapoy-widget');
  const tpShadow     = document.getElementById('tp-shadow');
  const tpLegs       = document.getElementById('tp-legs');
  const tpBody       = document.getElementById('tp-body');
  const tpMarbleTop  = document.getElementById('tp-marble-top');
  const tpSheen      = document.getElementById('tp-sheen');
  const tpLabel      = document.getElementById('teapoy-label');
  const vein1        = document.getElementById('marble-vein1');
  const vein2        = document.getElementById('marble-vein2');

  function updateTeapoyOnScroll() {
    if (!teapoyWidget) return;

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? clamp(window.scrollY / maxScroll, 0, 1) : 0;

    // Stage 1: Tapered angled mahogany legs & shadow (0% -> 22%)
    const pLegs = progress(pct, 0.0, 0.22);
    if (tpShadow) tpShadow.style.opacity = (0.25 + pLegs * 0.65).toFixed(3);
    if (tpLegs) {
      tpLegs.style.opacity = pLegs.toFixed(3);
      tpLegs.style.transform = `translateY(${((1 - pLegs) * -18).toFixed(1)}px)`;
    }

    // Stage 2: Fluted mahogany body & slats (18% -> 46%)
    const pBody = progress(pct, 0.18, 0.46);
    if (tpBody) {
      tpBody.style.opacity = pBody.toFixed(3);
      tpBody.style.transform = `scaleY(${(0.55 + pBody * 0.45).toFixed(3)})`;
      tpBody.style.transformOrigin = 'center bottom';
    }

    // Stage 3: Marble tabletop lowers into place (44% -> 68%)
    const pTop = progress(pct, 0.44, 0.68);
    if (tpMarbleTop) {
      tpMarbleTop.style.opacity = pTop.toFixed(3);
      tpMarbleTop.style.transform = `translateY(${((1 - pTop) * -26).toFixed(1)}px)`;
    }

    // Stage 4: Natural marble veins draw in (56% -> 78%)
    const pVein = progress(pct, 0.56, 0.78);
    if (vein1) vein1.style.strokeDashoffset = (180 * (1 - pVein)).toFixed(1);
    if (vein2) vein2.style.strokeDashoffset = (170 * (1 - pVein)).toFixed(1);

    // Stage 5: Marble sheen sweep (72% -> 90%)
    if (tpSheen) {
      const pSheen = progress(pct, 0.72, 0.90);
      const sheenX = -220 + pSheen * 440;
      tpSheen.setAttribute('x', sheenX.toFixed(1));
    }

    // Stage 6: Soft fade near footer (90% -> 100%)
    const pFadeOut = progress(pct, 0.90, 1.0);
    teapoyWidget.style.opacity = (1 - pFadeOut * 0.88).toFixed(3);

    // Update stage label
    if (tpLabel) {
      if (pct < 0.20) {
        tpLabel.textContent = '01 · Tapered Legs';
      } else if (pct < 0.46) {
        tpLabel.textContent = '02 · Fluted Wood';
      } else if (pct < 0.72) {
        tpLabel.textContent = '03 · Marble Top';
      } else if (pct < 0.90) {
        tpLabel.textContent = '04 · Veined Polish';
      } else {
        tpLabel.textContent = 'Azaaz Teapoy';
      }
    }
  }

  /* ── 2. Navbar scroll & active link ── */
  const navbar     = document.getElementById('navbar');
  const sections   = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-links a[href^="#"]');

  function updateNavbar() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }

    const navH = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h'), 10) || 78;
    let currentId = '';

    sections.forEach(function (section) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= navH + 60 && rect.bottom > navH + 60) {
        currentId = section.id;
      }
    });

    navLinkEls.forEach(function (link) {
      link.style.color = link.getAttribute('href') === '#' + currentId
        ? 'var(--mahogany)'
        : '';
    });
  }

  let ticking = false;
  function handleScroll() {
    if (!ticking) {
      requestAnimationFrame(function () {
        updateTeapoyOnScroll();
        updateNavbar();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', updateTeapoyOnScroll, { passive: true });
  updateTeapoyOnScroll();
  updateNavbar();

  /* ── 3. Mobile Hamburger Menu ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── 4. Scroll-Reveal (AOS) ── */
  const aosItems = document.querySelectorAll('[data-aos]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const siblings = Array.from(entry.target.parentElement.querySelectorAll('[data-aos]'));
          const idx = siblings.indexOf(entry.target);
          entry.target.style.transitionDelay = (idx * 85) + 'ms';
          entry.target.classList.add('aos-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    aosItems.forEach(function (el) { observer.observe(el); });
  } else {
    aosItems.forEach(function (el) { el.classList.add('aos-visible'); });
  }

  /* ── 5. Hero Slow Zoom ── */
  const heroImg = document.querySelector('.hero-bg-img');
  if (heroImg) {
    requestAnimationFrame(function () {
      setTimeout(function () {
        heroImg.classList.add('zoomed');
      }, 100);
    });
  }

  /* ── 6. FAQ Accordion ── */
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item   = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-btn').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ── 7. Smooth Anchor Scroll ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement)
          .getPropertyValue('--nav-h'), 10) || 78;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ── 8. Marquee Pause on Hover ── */
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) {
    marqueeTrack.addEventListener('mouseenter', function () {
      marqueeTrack.style.animationPlayState = 'paused';
    });
    marqueeTrack.addEventListener('mouseleave', function () {
      marqueeTrack.style.animationPlayState = 'running';
    });
  }

})();
