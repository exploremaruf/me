const PROJECTS = [
      {
        id: 'otowave',
        title: 'OtoWave',
        category: 'android',
        desc: 'Offline Android music player with smooth background playback, local library scanning, and media controls.',
        techs: ['Java', 'XML', 'MediaPlayer', 'Android SDK'],
        img: 'images/otowave.jpg',
        url: 'https://github.com/exploremaruf'
      },
      {
        id: 'shebaai',
        title: 'ShebaAI',
        category: 'android',
        desc: 'Offline first-aid assistant powered by on-device LLM inference for instant guidance without internet.',
        techs: ['Android', 'Offline AI', 'On-Device LLM'],
        img: 'images/shebaai.jpg',
        url: 'https://github.com/exploremaruf'
      },
      {
        id: 'plexus',
        title: 'Plexus',
        category: 'web',
        desc: 'Library management system featuring inventory tracking, borrowing workflows, reports, and role-based access.',
        techs: ['Django', 'Python', 'Role-Based Access'],
        img: 'images/plexus.jpg',
        url: 'https://github.com/exploremaruf'
      },
      {
        id: 'dekhi',
        title: 'Dekhi',
        category: 'android',
        desc: 'IPTV player supporting M3U playlists, favorites, watch history, and Picture-in-Picture playback.',
        techs: ['Java', 'Room', 'SQLite', 'Media3', 'ExoPlayer', 'Glide'],
        img: 'images/dekhi.jpg',
        url: 'https://github.com/exploremaruf'
      },
      {
        id: 'taskmanager',
        title: 'Task Manager',
        category: 'flutter',
        desc: 'Task management app with authentication, full task CRUD, profile management, and REST API integration.',
        techs: ['Flutter', 'Dart', 'GetX', 'REST API', 'HTTP', 'Secure Storage'],
        img: 'images/taskmanager.jpg',
        url: 'https://github.com/exploremaruf'
      }
    ];

    // Toast Helper
    const toastEl = document.getElementById('toast');
    let toastTimer = null;
    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
    }

    // Floating Pill Navbar
    const navPill = document.getElementById('navPill');
    const navToggle = document.getElementById('navToggle');
    navToggle.addEventListener('click', () => {
      const open = navPill.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? '×' : '•••';
    });
    document.querySelectorAll('.nav-link-pill, #navBrand').forEach((link) => {
      link.addEventListener('click', () => {
        navPill.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '•••';
      });
    });

    // Scroll-Driven Statement Word Reveal & Hero Portrait Flip
    const statementEl = document.getElementById('statementText');
    const words = statementEl.textContent.trim().split(/\s+/);
    statementEl.innerHTML = words.map((w) => `<span class="reveal-word">${w}</span>`).join(' ');
    const wordSpans = Array.from(statementEl.querySelectorAll('.reveal-word'));
    const heroPortrait = document.getElementById('heroPortrait');

    function handleScroll() {
      const scrollY = window.scrollY;
      const progress = Math.min(Math.max(scrollY / 420, 0), 1);
      const rotateY = progress * 12;
      const rotateZ = progress * -3;
      heroPortrait.style.transform = `rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`;
      if (progress > 0.35) {
        heroPortrait.classList.add('crimson-active');
      } else {
        heroPortrait.classList.remove('crimson-active');
      }

      const rect = statementEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const revealProgress = Math.min(Math.max((vh * 0.85 - rect.top) / (rect.height + vh * 0.25), 0), 1);
      const litCount = Math.floor(revealProgress * wordSpans.length);
      wordSpans.forEach((span, idx) => {
        span.classList.toggle('lit', idx <= litCount);
      });
    }
    const scrollProgressEl = document.getElementById('scrollProgress');
    function updateScrollProgress() {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(Math.max((window.scrollY / docH) * 100, 0), 100) : 0;
      scrollProgressEl.style.width = pct + '%';
    }
    window.addEventListener('scroll', () => {
      handleScroll();
      updateScrollProgress();
    }, { passive: true });
    handleScroll();
    updateScrollProgress();

    // Scroll-Triggered Blur-Fade & Skill Bar Animations
    const revealTargets = document.querySelectorAll(
      '.bio-grid > div, .skill-row, .dark-card, .journey-card-dark, .journey-card-muted, .contact-left, .contact-form-card'
    );
    revealTargets.forEach((el, i) => {
      el.classList.add('reveal-up');
      el.style.transitionDelay = ((i % 4) * 70) + 'ms';
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        const bar = entry.target.querySelector('.skill-bar-fill');
        if (bar && bar.dataset.width) {
          requestAnimationFrame(() => {
            bar.style.width = bar.dataset.width;
          });
        }
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.14 });

    revealTargets.forEach((el) => revealObserver.observe(el));

    // Tactile 3D Mouse Tilt on Hero Portrait
    heroPortrait.addEventListener('mousemove', (e) => {
      const r = heroPortrait.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      heroPortrait.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg) scale(1.02)`;
    });
    heroPortrait.addEventListener('mouseleave', () => {
      handleScroll();
    });

    // Render Projects Grid
    const projectsGrid = document.getElementById('projectsGrid');
    const projectModal = document.getElementById('projectModal');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalTechs = document.getElementById('modalTechs');
    const modalLink = document.getElementById('modalLink');

    function renderProjects(filter = 'all') {
      const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
      projectsGrid.innerHTML = list.map((p) => `
        <article class="project-card" data-id="${p.id}" tabindex="0">
          <div class="project-thumb">
            <img src="${p.img}" alt="${p.title} mockup" />
          </div>
          <div class="project-body">
            <div class="project-top">
              <h3 class="project-title">${p.title}</h3>
              <span class="project-arrow" aria-hidden="true">↗</span>
            </div>
            <p class="project-desc">${p.desc}</p>
            <div class="project-techs">
              ${p.techs.map((t) => `<span class="tech-badge">${t}</span>`).join('')}
            </div>
          </div>
        </article>
      `).join('');
    }
    function animateProjectCards() {
      const cards = projectsGrid.querySelectorAll('.project-card');
      cards.forEach((card, idx) => {
        card.classList.add('reveal-up');
        card.style.transitionDelay = (idx * 75) + 'ms';
        revealObserver.observe(card);
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `translateY(-6px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    }
    const origRenderProjects = renderProjects;
    renderProjects = function(filter = 'all') {
      origRenderProjects(filter);
      animateProjectCards();
    };
    renderProjects('all');

    // Filter Clicks
    document.getElementById('projectFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      document.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });

    // Open Project Modal
    projectsGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.project-card');
      if (!card) return;
      const p = PROJECTS.find((item) => item.id === card.dataset.id);
      if (!p) return;
      modalImg.src = p.img;
      modalImg.alt = p.title;
      modalTitle.textContent = p.title;
      modalDesc.textContent = p.desc;
      modalTechs.innerHTML = p.techs.map((t) => `<span class="tech-badge">${t}</span>`).join('');
      modalLink.href = p.url;
      projectModal.classList.add('open');
    });

    document.getElementById('closeProjectModal').addEventListener('click', () => {
      projectModal.classList.remove('open');
    });
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) projectModal.classList.remove('open');
    });

    // Resume Modal
    const resumeModal = document.getElementById('resumeModal');
    document.getElementById('openResumeBtn').addEventListener('click', () => {
      resumeModal.classList.add('open');
    });
    document.getElementById('closeResumeModal').addEventListener('click', () => {
      resumeModal.classList.remove('open');
    });
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) resumeModal.classList.remove('open');
    });
    document.getElementById('printResumeBtn').addEventListener('click', () => {
      window.print();
    });

    // Copy Email
    document.getElementById('copyEmailBtn').addEventListener('click', () => {
      const email = 'maruf.chats@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => showToast('Email copied: ' + email)).catch(() => showToast(email));
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
        showToast('Email copied: ' + email);
      }
    });

    // Contact Form Submit
    document.getElementById('contactForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      showToast(`Thanks ${name || 'there'}! Message staged for maruf.chats@gmail.com.`);
      e.target.reset();
    });

    // Balanced Grid Skill Reveal Observer
    const skillsGrid = document.getElementById('skillsGrid');
    if ('IntersectionObserver' in window && skillsGrid) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            skillsGrid.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      obs.observe(skillsGrid);
    } else if (skillsGrid) {
      skillsGrid.classList.add('in-view');
    }

// ===== Heavy animation layer =====
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const $$ = (s) => document.querySelectorAll(s);
  const add = (tag, cls, parent = document.body) => {
    const el = document.createElement(tag);
    el.className = cls;
    return parent.appendChild(el);
  };

  const loader = add('div', 'preloader');
  loader.innerHTML = '<span>MARUF</span>';
  setTimeout(() => loader.remove(), 1800);

  // Letter-by-letter headline
  const h1 = document.querySelector('.hero-h1');
  h1.setAttribute('aria-label', 'Mobile Developer');
  h1.classList.remove('hero-anim-1');
  let n = 0;
  h1.innerHTML = ['MOBILE', 'DEVELOPER'].map((line) =>
    line.split(' ').map((w) => `<span class="fx-word" aria-hidden="true">${[...w].map((c) =>
      `<span class="fx-char" style="animation-delay:${1.2 + n++ * 0.04}s">${c}</span>`).join('')}</span>`).join(' ')
  ).join('<br>');

  // Marquee
  const marquee = document.createElement('div');
  marquee.className = 'marquee';
  marquee.setAttribute('aria-hidden', 'true');
  marquee.innerHTML = `<div>${'<span>Android ✦ Flutter ✦ Java ✦ Dart ✦ Firebase ✦&nbsp;</span>'.repeat(4)}</div>`;
  document.getElementById('hero-section').after(marquee);

  // Sliding headings
  const headObs = new IntersectionObserver((es) => es.forEach((e) => {
    e.target.querySelector('.section-h2').classList.toggle('show', e.isIntersecting);
  }));
  $$('.section-h2').forEach((h) => { h.classList.add('fx-head'); headObs.observe(h.parentElement); });

  // Count-up numbers
  const countObs = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    countObs.unobserve(e.target);
    const end = parseInt(e.target.textContent, 10);
    const suffix = e.target.textContent.replace(/\d/g, '');
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(Math.max((t - t0) / 1400, 0), 1);
      e.target.textContent = Math.round(end * (1 - (1 - p) ** 3)) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  $$('.dark-card-num').forEach((el) => countObs.observe(el));

  // Click ripple
  addEventListener('pointerdown', (e) => {
    const r = add('span', 'ripple');
    r.style.left = e.clientX + 'px';
    r.style.top = e.clientY + 'px';
    setTimeout(() => r.remove(), 700);
  });

  // Parallax accents
  addEventListener('scroll', () => $$('.accent-icon').forEach((el, i) => {
    el.style.translate = `0 ${scrollY * (i ? -0.35 : 0.45)}px`;
  }), { passive: true });

  // Cursor ring + magnetic buttons (mouse only)
  const mouse = { x: -999, y: -999 };
  addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  let ring, rx = -999, ry = -999;
  if (matchMedia('(pointer: fine)').matches) {
    ring = add('div', 'cursor-glow');
    addEventListener('pointerover', (e) =>
      ring.classList.toggle('big', !!e.target.closest('a, button, .project-card, .skill-block')));
    $$('.btn-primary, .btn-secondary, .social-btn, .filter-pill').forEach((b) => {
      b.addEventListener('mousemove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.3}px ${(e.clientY - r.top - r.height / 2) * 0.45}px`;
      });
      b.addEventListener('mouseleave', () => { b.style.translate = ''; });
    });
  }

  // Particle network background
  const cv = add('canvas', '');
  cv.id = 'fx-canvas';
  const ctx = cv.getContext('2d');
  let dots = [];
  const resize = () => {
    cv.width = innerWidth;
    cv.height = innerHeight;
    dots = Array.from({ length: Math.min(90, Math.floor(innerWidth / 14)) }, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height,
      vx: Math.random() - 0.5, vy: Math.random() - 0.5
    }));
  };
  addEventListener('resize', resize);
  resize();
  const line = (a, b, max) => {
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > max) return;
    ctx.strokeStyle = `rgba(153,27,27,${0.3 * (1 - d / max)})`;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };
  (function frame() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = 'rgba(153,27,27,.45)';
    dots.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > cv.width) p.vx *= -1;
      if (p.y < 0 || p.y > cv.height) p.vy *= -1;
      ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      for (let j = i + 1; j < dots.length; j++) line(p, dots[j], 120);
      line(p, mouse, 180);
    });
    if (ring) {
      rx += (mouse.x - rx) * 0.18;
      ry += (mouse.y - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
    }
    requestAnimationFrame(frame);
  })();
})();
