/**
 * Inspirasitek V3 — Luxury Architectural Motion Engine (GSAP 3 + ScrollTrigger + Lenis)
 * Craft details that create an immediate high-end studio impression:
 * 1. Deep Obsidian Split-Reveal Architectural Splash Screen (00% -> 100%)
 * 2. Silky Inertial Lenis Smooth Scroll + Velocity Image Micro-Skew
 * 3. Bespoke Precision Magnetic Cursor (expands to VIEW / ZOOM pill on cards & photos)
 * 4. Magnetic CTA Buttons
 * 5. Scroll-Scrubbed Philosophy Illumination & Horizontal Statement Parallax
 * 6. Strict Hidden-Until-Scrolled Diagonal Curtain Unveil + Scroll-Driven Services
 */
(function () {
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // 1. Silky Inertial Lenis Smooth Scroll + Velocity Image Micro-Skew
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({
      duration: 1.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.6,
    });

    const skewTargets = () => document.querySelectorAll('[data-velocity-skew]');
    let skewProxy = { skew: 0 };
    const clampSkew = gsap.utils ? gsap.utils.clamp(-2.4, 2.4) : (v) => Math.max(-2.4, Math.min(2.4, v));

    lenis.on('scroll', (e) => {
      if (window.ScrollTrigger) ScrollTrigger.update();
      if (window.gsap) {
        const targetSkew = clampSkew((e.velocity || 0) * 0.08);
        if (Math.abs(targetSkew) > Math.abs(skewProxy.skew)) {
          skewProxy.skew = targetSkew;
          gsap.to(skewProxy, {
            skew: 0,
            duration: 0.75,
            ease: 'power3.out',
            overwrite: true,
            onUpdate: () => {
              skewTargets().forEach((el) => {
                el.style.transform = `skewY(${skewProxy.skew.toFixed(3)}deg)`;
              });
            },
          });
        }
      }
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Smooth anchor scrolling
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId.length > 1) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          lenis.scrollTo(targetEl, { offset: 0, duration: 1.85 });
        }
      }
    });
  }

  // 2. Bespoke Precision Magnetic Cursor (Desktop pointer: fine only)
  function initCustomCursor() {
    if (!window.matchMedia('(pointer: fine)').matches || !window.gsap) return;

    const cursor = document.createElement('div');
    cursor.id = 'luxury-cursor';
    cursor.innerHTML = `<span class="cursor-label"></span>`;
    cursor.style.cssText = `
      position: fixed; top: 0; left: 0; z-index: 9999; pointer-events: none;
      width: 28px; height: 28px; border-radius: 9999px;
      border: 1px solid rgba(161, 98, 7, 0.75);
      background: rgba(23, 22, 20, 0.06);
      display: flex; align-items: center; justify-content: center;
      transform: translate(-50%, -50%) scale(0.8);
      opacity: 0; transition: width 0.35s cubic-bezier(0.22,1,0.36,1), height 0.35s cubic-bezier(0.22,1,0.36,1), background-color 0.3s ease, border-color 0.3s ease, opacity 0.3s ease;
      backdrop-filter: blur(2px);
    `;
    const label = cursor.querySelector('.cursor-label');
    label.style.cssText = `
      font-family: "Plus Jakarta Sans", sans-serif; font-size: 9px; font-weight: 600;
      letter-spacing: 0.22em; text-transform: uppercase; color: #F5EFE4;
      opacity: 0; white-space: nowrap; transition: opacity 0.2s ease;
    `;
    document.body.appendChild(cursor);

    const dot = document.createElement('div');
    dot.style.cssText = `
      position: fixed; top: 0; left: 0; z-index: 9999; pointer-events: none;
      width: 5px; height: 5px; border-radius: 9999px; background: #A16207;
      transform: translate(-50%, -50%); opacity: 0; transition: opacity 0.3s ease;
    `;
    document.body.appendChild(dot);

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { x: pos.x, y: pos.y };
    let visible = false;

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!visible) {
        visible = true;
        cursor.style.opacity = '1';
        dot.style.opacity = '1';
      }
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
    });

    document.addEventListener('mouseleave', () => {
      visible = false;
      cursor.style.opacity = '0';
      dot.style.opacity = '0';
    });

    function tickCursor() {
      pos.x += (mouse.x - pos.x) * 0.14;
      pos.y += (mouse.y - pos.y) * 0.14;
      cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(tickCursor);
    }
    requestAnimationFrame(tickCursor);

    // Interactive cursor states
    const setCursorMode = (mode) => {
      if (mode === 'view') {
        cursor.style.width = '112px';
        cursor.style.height = '38px';
        cursor.style.backgroundColor = 'rgba(23, 22, 20, 0.92)';
        cursor.style.borderColor = '#A16207';
        label.textContent = 'VIEW ↗';
        label.style.opacity = '1';
        dot.style.opacity = '0';
      } else if (mode === 'zoom') {
        cursor.style.width = '96px';
        cursor.style.height = '38px';
        cursor.style.backgroundColor = 'rgba(23, 22, 20, 0.92)';
        cursor.style.borderColor = '#F5EFE4';
        label.textContent = 'ZOOM +';
        label.style.opacity = '1';
        dot.style.opacity = '0';
      } else if (mode === 'link') {
        cursor.style.width = '46px';
        cursor.style.height = '46px';
        cursor.style.backgroundColor = 'rgba(161, 98, 7, 0.14)';
        cursor.style.borderColor = '#A16207';
        label.style.opacity = '0';
        dot.style.opacity = '1';
      } else {
        cursor.style.width = '28px';
        cursor.style.height = '28px';
        cursor.style.backgroundColor = 'rgba(23, 22, 20, 0.06)';
        cursor.style.borderColor = 'rgba(161, 98, 7, 0.75)';
        label.style.opacity = '0';
        dot.style.opacity = visible ? '1' : '0';
      }
    };

    document.querySelectorAll('.work-card').forEach((el) => {
      el.addEventListener('mouseenter', () => setCursorMode('view'));
      el.addEventListener('mouseleave', () => setCursorMode('default'));
    });
    document.querySelectorAll('.gallery-photo').forEach((el) => {
      el.addEventListener('mouseenter', () => setCursorMode('zoom'));
      el.addEventListener('mouseleave', () => setCursorMode('default'));
    });
    document.querySelectorAll('a:not(.work-card), button').forEach((el) => {
      el.addEventListener('mouseenter', () => setCursorMode('link'));
      el.addEventListener('mouseleave', () => setCursorMode('default'));
    });
  }

  // 3. Magnetic CTA Buttons
  function initMagneticButtons() {
    if (!window.matchMedia('(pointer: fine)').matches || !window.gsap) return;
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = (e.clientX - rect.left - rect.width / 2) * 0.28;
        const relY = (e.clientY - rect.top - rect.height / 2) * 0.28;
        gsap.to(btn, { x: relX, y: relY, duration: 0.35, ease: 'power2.out' });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.45)' });
      });
    });
  }

  // 4. Live Bali Studio Clock (WITA = UTC+8)
  function initBaliClock() {
    const el = document.getElementById('bali-live-time');
    if (!el) return;
    const updateClock = () => {
      try {
        const now = new Date();
        const timeStr = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Makassar',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        el.textContent = `BALI ${timeStr} WITA`;
      } catch (_) {
        el.textContent = 'BALI, INDONESIA';
      }
    };
    updateClock();
    setInterval(updateClock, 30000);
  }

  // 5. Deep Obsidian Split-Reveal Architectural Splash Screen
  function initSplashScreen() {
    const preloader = document.getElementById('split-preloader');
    const heroLines = document.querySelectorAll('.hero-line-inner');
    const heroFade = document.querySelectorAll('.hero-fade');
    const activeHeroBg = document.querySelector('.hero-bg-slide.active img, header > img');

    if (!preloader || !window.gsap) {
      if (preloader) preloader.style.display = 'none';
      return;
    }

    if (lenis) lenis.stop();

    const counterObj = { val: 0 };
    const counterEl = document.getElementById('preloader-counter');

    const tl = gsap.timeline({
      onComplete: () => {
        preloader.style.display = 'none';
        if (lenis) lenis.start();
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      },
    });

    tl.to('.preloader-logo-wrap', {
      opacity: 1,
      y: 0,
      duration: 0.65,
      ease: 'power3.out',
    })
      .to(
        counterObj,
        {
          val: 100,
          duration: 1.15,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (counterEl) {
              counterEl.textContent = String(Math.round(counterObj.val)).padStart(2, '0') + '%';
            }
          },
        },
        '-=0.2'
      )
      .to(
        '.preloader-progress',
        {
          scaleX: 1,
          duration: 1.15,
          ease: 'power2.inOut',
        },
        '<'
      )
      .to('.preloader-center', {
        opacity: 0,
        scale: 0.94,
        y: -16,
        duration: 0.4,
        ease: 'power2.in',
      })
      .to(
        '.split-panel-left',
        {
          xPercent: -100,
          duration: 1.15,
          ease: 'expo.inOut',
        },
        '-=0.05'
      )
      .to(
        '.split-panel-right',
        {
          xPercent: 100,
          duration: 1.15,
          ease: 'expo.inOut',
        },
        '<'
      );

    if (activeHeroBg) {
      tl.fromTo(
        activeHeroBg,
        { scale: 1.14 },
        { scale: 1.0, duration: 1.5, ease: 'power3.out' },
        '-=0.95'
      );
    }

    if (heroLines.length) {
      tl.fromTo(
        heroLines,
        { yPercent: 115, rotate: 1.5, opacity: 0 },
        { yPercent: 0, rotate: 0, opacity: 1, duration: 1.05, stagger: 0.12, ease: 'power4.out' },
        '-=1.0'
      );
    }
    if (heroFade.length) {
      tl.fromTo(
        heroFade,
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.09, ease: 'power3.out' },
        '-=0.75'
      );
    }
  }

  // 6. Transparent Smart-Hide Navbar with Auto Dark/Light Adaptation
  function initNavbar() {
    const nav = document.getElementById('smart-navbar');
    const navLogo = document.getElementById('nav-logo');
    const navLinks = document.querySelectorAll('#smart-navbar .nav-adaptive');
    const mobileBtn = document.getElementById('mobile-menu-toggle');
    if (!nav) return;

    let lastY = window.scrollY;
    const themedSections = Array.from(document.querySelectorAll('[data-theme]'));

    function updateNavTheme() {
      const probeY = window.scrollY + 56;
      let currentTheme = 'dark';
      for (const sec of themedSections) {
        const top = sec.offsetTop;
        const bottom = top + sec.offsetHeight;
        if (probeY >= top && probeY < bottom) {
          currentTheme = sec.getAttribute('data-theme') || 'dark';
          break;
        }
      }

      const isLight = currentTheme === 'light';
      navLinks.forEach((link) => {
        link.classList.toggle('text-teak', isLight);
        link.classList.toggle('text-travertine', !isLight);
      });
      if (mobileBtn) {
        mobileBtn.classList.toggle('text-teak', isLight);
        mobileBtn.classList.toggle('border-teak/30', isLight);
        mobileBtn.classList.toggle('text-travertine', !isLight);
        mobileBtn.classList.toggle('border-travertine/30', !isLight);
      }
      if (navLogo) {
        navLogo.style.filter = isLight ? 'none' : 'brightness(0) invert(1)';
      }
    }

    updateNavTheme();

    window.addEventListener(
      'scroll',
      () => {
        const currentY = window.scrollY;
        if (currentY > lastY && currentY > 120) {
          nav.classList.add('nav-hidden');
        } else {
          nav.classList.remove('nav-hidden');
        }
        lastY = currentY;
        updateNavTheme();
      },
      { passive: true }
    );

    const drawer = document.getElementById('mobile-drawer');
    const closeBtn = document.getElementById('mobile-menu-close');
    if (mobileBtn && drawer) {
      const openDrawer = () => {
        drawer.classList.remove('opacity-0', 'pointer-events-none');
        drawer.classList.add('opacity-100', 'pointer-events-auto');
        if (lenis) lenis.stop();
      };
      const closeDrawer = () => {
        drawer.classList.add('opacity-0', 'pointer-events-none');
        drawer.classList.remove('opacity-100', 'pointer-events-auto');
        if (lenis) lenis.start();
      };
      mobileBtn.addEventListener('click', openDrawer);
      if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
      drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeDrawer));
    }
  }

  // 7. Scroll-Scrubbed Word Illumination & Horizontal Architectural Statement
  function initScrollScrubText() {
    if (!window.gsap || !window.ScrollTrigger) return;

    document.querySelectorAll('[data-scrub-text]').forEach((block) => {
      const words = block.textContent.trim().split(/\s+/);
      block.innerHTML = words
        .map((w) => `<span class="scrub-word inline-block" style="opacity:0.15">${w}&nbsp;</span>`)
        .join('');

      gsap.to(block.querySelectorAll('.scrub-word'), {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: {
          trigger: block,
          start: 'top 86%',
          end: 'bottom 52%',
          scrub: 0.85,
        },
      });
    });

    // Horizontal statement band subtle drift
    document.querySelectorAll('[data-drift-x]').forEach((el) => {
      const dist = parseFloat(el.dataset.driftX || '40');
      gsap.fromTo(
        el,
        { x: -dist },
        {
          x: dist,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    });
  }

  // 8. Strict Hidden-Until-Scrolled Bespoke Reveals
  function initScrollReveals() {
    if (!window.gsap || !window.ScrollTrigger) {
      document.querySelectorAll('[data-glide-up], [data-curtain-reveal], [data-stagger-item], .service-scroll-card').forEach((el) => {
        el.style.opacity = '1';
      });
      return;
    }

    gsap.utils.toArray('[data-glide-up]').forEach((el) => {
      const delay = parseFloat(el.dataset.delay || '0');
      gsap.fromTo(
        el,
        { y: 60, opacity: 0, clipPath: 'inset(0% 0% 22% 0%)' },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          delay,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        }
      );
    });

    gsap.utils.toArray('[data-stagger-group]').forEach((group) => {
      const items = group.querySelectorAll('[data-stagger-item]');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: { trigger: group, start: 'top 85%', once: true },
        }
      );
    });

    gsap.utils.toArray('[data-curtain-reveal]').forEach((wrapper) => {
      const innerImg = wrapper.querySelector('img');
      const tl = gsap.timeline({
        scrollTrigger: { trigger: wrapper, start: 'top 85%', once: true },
      });

      tl.fromTo(
        wrapper,
        { clipPath: 'polygon(0% 100%, 100% 90%, 100% 100%, 0% 100%)', opacity: 0, y: 42 },
        { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', opacity: 1, y: 0, duration: 1.25, ease: 'expo.out' }
      );

      if (innerImg) {
        tl.fromTo(innerImg, { scale: 1.16 }, { scale: 1.0, duration: 1.5, ease: 'power3.out' }, '<');
      }
    });

    gsap.utils.toArray('[data-parallax-img]').forEach((img) => {
      gsap.to(img, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: img.closest('header') || img.parentElement,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  }

  // 9. Scroll-Driven Services Choreography
  function initScrollServices() {
    const cards = gsap.utils.toArray('.service-scroll-card');
    if (!cards.length || !window.gsap || !window.ScrollTrigger) return;

    const previewImg = document.getElementById('service-preview-img');
    const previewIdx = document.getElementById('service-preview-index');
    const previewTitle = document.getElementById('service-preview-title');
    const previewCount = document.getElementById('service-preview-count');
    const railDots = document.querySelectorAll('.service-rail-dot');
    let currentIdx = '01';

    function activateService(card) {
      const idx = card.dataset.idx;
      cards.forEach((c) => c.classList.toggle('is-active', c === card));
      railDots.forEach((dot) => {
        const isActive = dot.dataset.idx === idx;
        dot.classList.toggle('bg-brass', isActive);
        dot.classList.toggle('w-8', isActive);
        dot.classList.toggle('bg-hairlineDark', !isActive);
        dot.classList.toggle('w-2.5', !isActive);
      });

      if (idx !== currentIdx && previewImg) {
        currentIdx = idx;
        gsap.to(previewImg, {
          opacity: 0.15,
          scale: 1.06,
          duration: 0.28,
          ease: 'power2.in',
          onComplete: () => {
            previewImg.src = card.dataset.img;
            if (previewIdx) previewIdx.textContent = `ACTIVE DISCIPLINE • ${idx} / 05`;
            if (previewTitle) previewTitle.textContent = card.dataset.title;
            if (previewCount) previewCount.textContent = card.dataset.count;
            gsap.to(previewImg, { opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out' });
          },
        });
      }
    }

    cards.forEach((card) => {
      const bullets = card.querySelectorAll('.scope-item');
      gsap.fromTo(
        card,
        { y: 56, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: 'expo.out',
          scrollTrigger: { trigger: card, start: 'top 86%', once: true },
        }
      );

      if (bullets.length) {
        gsap.fromTo(
          bullets,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: { trigger: card, start: 'top 82%', once: true },
          }
        );
      }

      ScrollTrigger.create({
        trigger: card,
        start: 'top 58%',
        end: 'bottom 42%',
        onEnter: () => activateService(card),
        onEnterBack: () => activateService(card),
      });
    });
  }

  // 10. Smooth Page Transition Curtain
  function initPageTransitions() {
    if (!window.gsap) return;
    const curtain = document.getElementById('page-transition-curtain');
    if (!curtain) return;

    document.querySelectorAll('a[href$=".html"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('http') || e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        curtain.style.pointerEvents = 'auto';
        gsap.fromTo(
          curtain,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.6,
            ease: 'expo.inOut',
            onComplete: () => {
              window.location.href = href;
            },
          }
        );
      });
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    initBaliClock();
    initNavbar();
    initCustomCursor();
    initMagneticButtons();
    initScrollScrubText();
    initScrollReveals();
    initScrollServices();
    initPageTransitions();
    initSplashScreen();
  });

  window.addEventListener('load', () => {
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
})();
