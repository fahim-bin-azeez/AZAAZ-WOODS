/* ============================================================
   AZAAZ WOODS — Interactive JavaScript
   Features:
     1. Scroll-driven SVG Teapoy Assembly (0% -> 100%)
     2. Navbar scroll state & active link highlight
     3. Mobile hamburger menu
     4. Scroll-reveal (AOS)
     5. FAQ accordion
     6. Hero slow zoom & smooth anchor scrolling
   ============================================================ */

(function () {
  'use strict';

  /* ── Helpers ── */
  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function progress(pct, start, end) {
    return clamp((pct - start) / (end - start), 0, 1);
  }

  /* ── 1. Scroll-Driven SVG Teapoy Animation ── */
  const teapoyWidget = document.getElementById('teapoy-widget');
  const tpShadow     = document.getElementById('tp-shadow');
  const tpLegsBack   = document.getElementById('tp-legs-back');
  const tpLegsFront  = document.getElementById('tp-legs-front');
  const tpShelf      = document.getElementById('tp-shelf');
  const tpApron      = document.getElementById('tp-apron');
  const tpTop        = document.getElementById('tp-top');
  const tpFeet       = document.getElementById('tp-feet');
  const tpSheen      = document.getElementById('tp-sheen');
  const tpAura       = document.getElementById('tp-aura');
  const tpLabel      = document.getElementById('teapoy-label');
  const grains       = [
    document.getElementById('grain1'),
    document.getElementById('grain2'),
    document.getElementById('grain3')
  ];

  function updateTeapoyOnScroll() {
    if (!teapoyWidget) return;

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? clamp(window.scrollY / maxScroll, 0, 1) : 0;

    // Stage 1: Back legs & shadow (0% -> 18%)
    const pBack = progress(pct, 0.0, 0.18);
    if (tpShadow) tpShadow.style.opacity = (0.25 + pBack * 0.65).toFixed(3);
    if (tpLegsBack) {
      tpLegsBack.style.opacity = pBack.toFixed(3);
      tpLegsBack.style.transform = `translateY(${((1 - pBack) * -22).toFixed(1)}px)`;
    }

    // Stage 2: Front legs lock in (14% -> 34%)
    const pFront = progress(pct, 0.14, 0.34);
    if (tpLegsFront) {
      tpLegsFront.style.opacity = pFront.toFixed(3);
      tpLegsFront.style.transform = `translateY(${((1 - pFront) * -28).toFixed(1)}px)`;
    }

    // Stage 3: Lower shelf & apron rail join (30% -> 50%)
    const pFrame = progress(pct, 0.30, 0.50);
    if (tpShelf) {
      tpShelf.style.opacity = pFrame.toFixed(3);
      tpShelf.style.transform = `scaleX(${(0.4 + pFrame * 0.6).toFixed(3)})`;
      tpShelf.style.transformOrigin = 'center';
    }
    if (tpApron) {
      tpApron.style.opacity = pFrame.toFixed(3);
      tpApron.style.transform = `translateY(${((1 - pFrame) * -14).toFixed(1)}px)`;
    }

    // Stage 4: Tabletop assembles & wood grain draws (48% -> 70%)
    const pTop = progress(pct, 0.48, 0.66);
    if (tpTop) {
      tpTop.style.opacity = pTop.toFixed(3);
      tpTop.style.transform = `translateY(${((1 - pTop) * -26).toFixed(1)}px)`;
    }

    const pGrain = progress(pct, 0.56, 0.74);
    grains.forEach(function (g) {
      if (g) {
        g.style.strokeDashoffset = (196 * (1 - pGrain)).toFixed(1);
      }
    });

    // Stage 5: Brass feet glow, aura & sheen sweep (68% -> 88%)
    const pFinish = progress(pct, 0.68, 0.84);
    if (tpFeet) {
      tpFeet.style.opacity = pFinish.toFixed(3);
      tpFeet.style.transform = `scale(${(0.85 + pFinish * 0.15).toFixed(3)})`;
      tpFeet.style.transformOrigin = 'center bottom';
    }
    if (tpAura) {
      tpAura.setAttribute('opacity', (pFinish * 0.55).toFixed(3));
    }
    if (tpSheen) {
      const pSheen = progress(pct, 0.72, 0.90);
      const sheenX = -230 + pSheen * 460;
      tpSheen.setAttribute('x', sheenX.toFixed(1));
    }

    // Stage 6: Gentle fade as footer reaches bottom (90% -> 100%)
    const pFadeOut = progress(pct, 0.90, 1.0);
    teapoyWidget.style.opacity = (1 - pFadeOut * 0.88).toFixed(3);

    // Update stage label
    if (tpLabel) {
      if (pct < 0.16) {
        tpLabel.textContent = '01 · Timber Ready';
      } else if (pct < 0.34) {
        tpLabel.textContent = '02 · Legs Locked';
      } else if (pct < 0.52) {
        tpLabel.textContent = '03 · Joinery Fitted';
      } else if (pct < 0.70) {
        tpLabel.textContent = '04 · Top & Grain';
      } else if (pct < 0.88) {
        tpLabel.textContent = '05 · Brass & Sheen';
      } else {
        tpLabel.textContent = 'Heirloom Teapoy';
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
      .getPropertyValue('--nav-h'), 10) || 76;
    let currentId = '';

    sections.forEach(function (section) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= navH + 60 && rect.bottom > navH + 60) {
        currentId = section.id;
      }
    });

    navLinkEls.forEach(function (link) {
      link.style.color = link.getAttribute('href') === '#' + currentId
        ? 'var(--gold-bright)'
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
          .getPropertyValue('--nav-h'), 10) || 76;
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
