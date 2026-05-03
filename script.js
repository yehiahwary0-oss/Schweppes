/* =============================================
   SCHWEPPES — Premium Portfolio Experience
   Main Script
   ============================================= */

gsap.registerPlugin(ScrollTrigger);

/* ---- Utility Functions ---- */
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function wrapWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map(w =>
    `<span class="word-wrap"><span class="word-inner">${w}</span></span>`
  ).join(' ');
}

/* ---- Flavor Data (for Modal) ---- */
const flavorData = {
  pomegranate: {
    img: 'pic/r.webp',
    title: 'POMEGRANATE',
    desc: 'Bold, deep, and intoxicating. Hand-selected pomegranates from ancient orchards are transformed into an effervescent masterpiece — the crown jewel of the Schweppes premium collection.',
    details: [
      { val: '4.8', label: 'Rating' },
      { val: '0%', label: 'Sugar Added' },
      { val: '100%', label: 'Natural' }
    ]
  },
  peach: {
    img: 'pic/c.webp',
    title: 'PEACH',
    desc: 'Sun-kissed and velvety smooth. Each sip carries the essence of Mediterranean summers — delicate white peach nectar blended with our signature carbonation for sparkling elegance.',
    details: [
      { val: '4.6', label: 'Rating' },
      { val: 'Low', label: 'Calories' },
      { val: '99%', label: 'Natural' }
    ]
  },
  pineapple: {
    img: 'pic/a.webp',
    title: 'PINEAPPLE',
    desc: 'Tropical brilliance meets refined effervescence. Golden pineapple from sustainable farms in Southeast Asia delivers a vibrant, refreshing adventure in every sparkling sip.',
    details: [
      { val: '4.7', label: 'Rating' },
      { val: 'Low', label: 'Calories' },
      { val: '100%', label: 'Natural' }
    ]
  }
};


/* =============================================
   PRELOADER
   ============================================= */
function initPreloader() {
  const container = document.getElementById('bubbles');
  for (let i = 0; i < 18; i++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    const s = Math.random() * 60 + 10;
    b.style.cssText = `width:${s}px;height:${s}px;left:${Math.random()*100}%;animation-duration:${Math.random()*8+5}s;animation-delay:${Math.random()*4}s`;
    container.appendChild(b);
  }

  window.addEventListener('load', () => {
    setTimeout(() => {
      gsap.to('#preloader', {
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        onComplete: () => {
          document.getElementById('preloader').style.display = 'none';
          initAll();
        }
      });
    }, 2200);
  });
}


/* =============================================
   CURSOR — dot only, no ring
   ============================================= */
function initCursor() {
  const cursor = document.getElementById('cursor');

  document.addEventListener('mousemove', e => {
    cursor.style.transform = `translate(${e.clientX - 6}px,${e.clientY - 6}px)`;
  });

  document.querySelectorAll('a, button, .flavor-card, .btn-primary, .btn-secondary, .flavor-btn').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('expand'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('expand'));
  });
}


/* =============================================
   SCROLL PROGRESS BAR
   ============================================= */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');

  ScrollTrigger.create({
    trigger: document.documentElement,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: self => {
      bar.style.width = (self.progress * 100) + '%';
    }
  });
}


/* =============================================
   ACTIVE NAV HIGHLIGHTING
   ============================================= */
function initActiveNav() {
  const sections = ['hero', 'story', 'flavors', 'experience'];
  const links = document.querySelectorAll('[data-nav]');

  sections.forEach(id => {
    ScrollTrigger.create({
      trigger: `#${id}`,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => setActive(id),
      onEnterBack: () => setActive(id)
    });
  });

  function setActive(id) {
    links.forEach(link => {
      link.classList.toggle('active', link.dataset.nav === id);
    });
  }
}


/* =============================================
   SPARKLE PARTICLES
   ============================================= */
function initSparkles() {
  const sparkles = [];
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle';
    document.body.appendChild(s);
    sparkles.push(s);
  }

  let idx = 0;
  window._spawnSparkle = function (x, y) {
    const s = sparkles[idx % sparkles.length];
    idx++;
    const size = Math.random() * 5 + 2;
    gsap.set(s, {
      x: x + (Math.random() - 0.5) * 70,
      y: y + (Math.random() - 0.5) * 70,
      width: size,
      height: size,
      opacity: 0.9,
      scale: 1
    });
    gsap.to(s, { opacity: 0, scale: 0, duration: 0.7 + Math.random() * 0.4, ease: 'power2.out' });
  };
}


/* =============================================
   FLAVOR CARD 3D TILT
   ============================================= */
function initCardTilt() {
  document.querySelectorAll('.flavor-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        rotateY: x * 18,
        rotateX: -y * 18,
        transformPerspective: 800,
        duration: 0.4,
        ease: 'power2.out'
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.5)'
      });
    });
  });
}


/* =============================================
   FLAVOR MODAL
   ============================================= */
function initModal() {
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close');

  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.modal;
      const data = flavorData[key];
      if (!data) return;

      document.getElementById('modal-img').src = data.img;
      document.getElementById('modal-title').textContent = data.title;
      document.getElementById('modal-desc').textContent = data.desc;

      const detailsEl = document.getElementById('modal-details');
      detailsEl.innerHTML = data.details.map(d =>
        `<div class="modal-detail-item">
          <span class="modal-detail-val">${d.val}</span>
          <span class="modal-detail-label">${d.label}</span>
        </div>`
      ).join('');

      overlay.classList.add('open');
    });
  });

  function closeModal() {
    overlay.classList.remove('open');
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}


/* =============================================
   COUNTER ANIMATION (Stats)
   ============================================= */
function initCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';

    ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: function () {
            el.textContent = Math.round(this.targets()[0].val) + suffix;
          }
        });
      }
    });
  });
}


/* =============================================
   THE CINEMATIC CAN JOURNEY
   ============================================= */
function updateCanPosition() {
  const can = document.getElementById('floating-can');
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const scrollY = window.scrollY;

  const hero = document.getElementById('hero');
  const story = document.getElementById('story');
  const flavors = document.getElementById('flavors');

  const heroH = hero.offsetHeight;
  const storyTop = story.offsetTop;
  const storyH = story.offsetHeight;
  const flavorsTop = flavors.offsetTop;

  const storyX = vw * 0.78;
  const storyY = vh * 0.45;

  const p1Start = heroH * 0.55;
  const p1End = Math.max(p1Start + 80, storyTop + vh * 0.12);
  const p2End = storyTop + storyH * 0.72;
  const p3End = Math.max(p2End + 80, flavorsTop + vh * 0.05);

  const P = 1200;

  /* Phase 0: Hidden in hero */
  if (scrollY < p1Start) {
    gsap.set(can, { opacity: 0, transformPerspective: P });
    return;
  }

  /* Phase 1: Flip from hero to story */
  if (scrollY <= p1End) {
    const range = Math.max(1, p1End - p1Start);
    const p = clamp((scrollY - p1Start) / range, 0, 1);
    const ep = easeInOut(p);

    const startX = vw * 0.5;
    const startY = vh * 0.35;

    gsap.set(can, {
      x: startX + (storyX - startX) * ep,
      y: startY + (storyY - startY) * ep,
      rotateY: p * 360,
      rotateX: Math.sin(p * Math.PI) * 20,
      rotateZ: Math.sin(p * Math.PI * 2) * 12,
      scale: 1 + p * 0.05,
      opacity: Math.min(1, p * 3.5),
      transformPerspective: P
    });

    if (Math.random() < 0.18) {
      const r = can.getBoundingClientRect();
      if (r.width > 0 && window._spawnSparkle) {
        window._spawnSparkle(r.left + r.width / 2, r.top + r.height / 2);
      }
    }
    return;
  }

  /* Phase 2: Fixed at story side — bob only */
  if (scrollY <= p2End) {
    const bob = Math.sin(((scrollY - storyTop) / vh) * Math.PI * 2) * 14;
    gsap.set(can, {
      x: storyX, y: storyY + bob,
      rotateY: 0, rotateX: 0, rotateZ: 0,
      scale: 1.05, opacity: 1,
      transformPerspective: P
    });
    return;
  }

  /* Phase 3: Dramatic flip + vanish */
  if (scrollY <= p3End) {
    const range = Math.max(1, p3End - p2End);
    const p = clamp((scrollY - p2End) / range, 0, 1);

    gsap.set(can, {
      x: storyX + p * vw * 0.1,
      y: storyY - p * 120,
      rotateY: p * 720,
      rotateX: p * 540,
      rotateZ: p * 90,
      scale: 1.05 * (1 - p * 0.9),
      opacity: Math.max(0, 1 - p * 2),
      transformPerspective: P
    });

    if (p < 0.45 && Math.random() < 0.22) {
      const r = can.getBoundingClientRect();
      if (r.width > 0 && window._spawnSparkle) {
        window._spawnSparkle(r.left + r.width / 2, r.top + r.height / 2);
      }
    }
    return;
  }

  /* After flavors: hidden forever */
  gsap.set(can, { opacity: 0, transformPerspective: P });
}


/* =============================================
   HERO ENTRANCE ANIMATIONS
   ============================================= */
function initHero() {
  /* Can 3D entrance */
  gsap.fromTo('#hero-can',
    { rotateY: -90, opacity: 0, scale: 0.7, transformPerspective: 1000 },
    { rotateY: 0, opacity: 1, scale: 1, duration: 1.5, ease: 'back.out(1.4)', delay: 0.3 }
  );

  /* Can idle float */
  gsap.to('#hero-can', {
    y: -18, duration: 3, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 1.5
  });

  /* Decorative idle floats */
  gsap.to('#deco-half', { y: -12, rotate: -25, duration: 3.5, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 0.3 });
  gsap.to('#deco-flying', { y: -15, x: 5, rotate: 15, duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 0.7 });
  gsap.to('#deco-mint', { y: -10, rotate: 35, duration: 2.8, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 0.5 });

  /* Text entrance */
  gsap.from('.hero-text-left', { opacity: 0, x: -60, duration: 1.2, ease: 'power3.out', delay: 0.2 });
  gsap.from('.hero-can-wrapper', { opacity: 0, y: 40, duration: 1.2, ease: 'power3.out', delay: 0.4 });
  gsap.from('.hero-text-right', { opacity: 0, x: 60, duration: 1.2, ease: 'power3.out', delay: 0.6 });

  /* Parallax on scroll */
  gsap.to('.hero-bg-text', { y: -120, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 }
  });
  gsap.to('#deco-half', { y: -100, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 }
  });
  gsap.to('#deco-flying', { y: -150, x: 50, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1.5 }
  });
  gsap.to('#deco-mint', { y: -70, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.8 }
  });
}


/* =============================================
   SECTION ENTRANCE ANIMATIONS
   ============================================= */
function initSectionAnimations() {

  /* ---- Story ---- */
  gsap.to('#story-text', {
    opacity: 1, y: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '#story', start: 'top 60%' }
  });

  /* Word reveal headline */
  wrapWords(document.getElementById('story-headline'));
  gsap.to('#story-headline .word-inner', {
    y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08,
    scrollTrigger: { trigger: '#story', start: 'top 55%' }
  });

  /* Body paragraphs */
  gsap.to('.story-body-1', {
    opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out',
    scrollTrigger: { trigger: '#story', start: 'top 50%' }
  });
  gsap.to('.story-body-2', {
    opacity: 1, y: 0, duration: 0.8, delay: 0.35, ease: 'power3.out',
    scrollTrigger: { trigger: '#story', start: 'top 45%' }
  });
  gsap.to('.story-stat', {
    opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: 'power3.out',
    scrollTrigger: { trigger: '#story', start: 'top 40%' }
  });

  /* SVG rings entrance */
  gsap.to('.story-ring', {
    opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out',
    scrollTrigger: { trigger: '#story', start: 'top 50%' }
  });

  /* ---- Flavors ---- */
  gsap.to('#flavors-header', {
    opacity: 1, y: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '#flavors', start: 'top 70%' }
  });

  ['#card-pomegranate', '#card-peach', '#card-pineapple'].forEach((id, i) => {
    gsap.to(id, {
      opacity: 1, y: 0, duration: 0.9, delay: i * 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: '#flavors', start: 'top 55%' }
    });
  });

  /* ---- Experience ---- */
  gsap.to('#exp-title', {
    opacity: 1, y: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '#experience', start: 'top 70%' }
  });
  gsap.to('#exp-sub', {
    opacity: 1, duration: 1, delay: 0.2, ease: 'power3.out',
    scrollTrigger: { trigger: '#experience', start: 'top 65%' }
  });

  ['#ec1', '#ec2', '#ec3', '#ec4', '#ec5'].forEach((id, i) => {
    gsap.to(id, {
      opacity: 1, y: 0, duration: 0.7, delay: i * 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '#experience', start: 'top 55%' }
    });
  });
}


/* =============================================
   MASTER INIT
   ============================================= */
function initAll() {
  initCursor();
  initScrollProgress();
  initActiveNav();
  initSparkles();
  initCardTilt();
  initModal();
  initCounters();
  initHero();

  /* Floating can setup */
  gsap.set('#floating-can', { xPercent: -50, yPercent: -50, force3D: true });

  ScrollTrigger.create({
    trigger: document.documentElement,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: updateCanPosition
  });

  initSectionAnimations();
}


/* ---- Boot ---- */
initPreloader();