/* ==========================================================================
   JIMBO DEV — Architectural Monochrome Interactive Engine
   ========================================================================== */

(() => {
  'use strict';

  const SPOTIFY_WORKER = 'https://spotify-now-playing.marton-bence-david.workers.dev';
  const DISCORD_WORKER = 'https://jimbodev-contact.marton-bence-david.workers.dev';

  const state = {
    lang: 'hu',
    theme: 'dark',
    spotifyPlaying: false,
    pointerX: window.innerWidth * 0.5,
    pointerY: window.innerHeight * 0.5
  };

  const getVar = (name) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  // =========================================================================
  // 0. ARCHITECTURAL ONLOAD PRELOADER
  // =========================================================================
  (() => {
    const pre = document.getElementById('preloader');
    const pctEl = document.getElementById('pre-pct');
    const barEl = document.getElementById('pre-bar-fill');
    if (!pre) {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-loaded');
      return;
    }

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      pre.remove();
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-loaded');
      return;
    }

    const DURATION = 1050;
    const start = performance.now();

    function step(now) {
      const raw = Math.min(1, (now - start) / DURATION);
      // Ease-out cubic for snappy architectural boot feel
      const eased = 1 - Math.pow(1 - raw, 3);
      const pct = Math.round(eased * 100);
      if (pctEl) pctEl.textContent = `${String(pct).padStart(2, '0')}%`;
      if (barEl) barEl.style.transform = `scaleX(${eased})`;

      if (raw < 1) {
        requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          pre.classList.add('is-exiting');
          document.body.classList.remove('is-loading');
          document.body.classList.add('is-loaded');
          setTimeout(() => {
            pre.classList.add('is-done');
            pre.remove();
          }, 760);
        }, 120);
      }
    }
    requestAnimationFrame(step);
  })();

  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // =========================================================================
  // 1. I18N (HU / EN)
  // =========================================================================
  const I18N = {
    hu: {
      nav_work: 'MUNKÁK',
      nav_about: 'RÓLAM',
      nav_contact: 'KAPCSOLAT',
      nav_loc: 'Fejlesztés Budapestről, globálisan',
      nav_avail: 'Elérhető projektekre',
      nav_hire: 'Keress bátran',
      hands_micro: '// BUDAPEST_SYS · INTERAKTÍV ASCII MEZŐ · MOZGASD AZ EGERET',
      about_label: 'RÓLAM',
      bio_p1:
        'Jimbo vagyok (Márton Bence Dávid) Budapestről — szoftverfejlesztő és dizájner, aki abban a generációban nőtt fel, ahol minden a képernyő mögött születik. A játékok és szerverek világából indultam, majd gyorsan elkapott a vágy, hogy ne csak használjam, hanem a mélyén is megértsem és felépítsem a rendszereket.',
      bio_p2:
        'Mindig két oldal hajtott egyszerre: a dizájn és a kód. Egyedi felhasználói felületek, tipográfia, 60–120 FPS mikro-interakciók és tiszta, sallangmentes Vanilla JavaScript — nálam minden projektnél együtt kell működnie a kettőnek: legyen villámgyors, és hagyjon vizuálisan is maradandó nyomot.',
      bio_p3:
        'A webfejlesztésen túl otthonosan mozgok a FiveM / Lua játékszerver-architektúrák, egyedi NUI panelek, Cloudflare Workers edge API-k és Discord automatizációk világában is. Az ötlettől az élesítésig egy kézben tartom a folyamatot.',
      dr_gasztro_sub: '(Full-Stack · Vizsgaremek)',
      dr_nocturne_sub: '(FiveM · Lua · Custom NUI)',
      dr_game_t: 'Játékszerverek',
      work_inspect: 'Részletek megnyitása ↗',
      feed_contact: 'Kapcsolat',
      faq_left: 'GYAKORI KÉRDÉSEK<br>SZŰRŐ NÉLKÜL',
      faq_right: 'ZÉRÓ SALLANG<br>TISZTA VÁLASZOK',
      fq1: 'MILYEN PROJEKTEKKEL KERESHETLEK?',
      fa1: 'Egyedi bemutatkozó és céges weboldalak, modern webalkalmazások (SaaS), FiveM játékszerver szkriptek és NUI panelek, valamint meglévő felületek UI/UX újratervezése. Minden, ahol számít az erős dizájn és a tiszta kód.',
      fq2: 'HOGYAN NÉZ KI A KÖZÖS MUNKA?',
      fa2: 'Rövid egyeztetés és igényfelmérés → Vizuális irány & vázlat → Folyamatos, átlátható fejlesztés élő előnézetekkel → Optimalizálás, tesztelés és élesítés támogatással.',
      fq3: 'MILYEN TECHNOLÓGIÁKKAL DOLGOZOL?',
      fa3: 'Frontend: HTML5, CSS3, Vanilla JS, Tailwind, Canvas 2D. Backend & Edge: Node.js, C#, .NET, Python, SQL, Cloudflare Workers. Játékszerverek: FiveM, Lua, MySQL, Custom NUI.',
      fq4: 'MENNYI IDŐ ALATT KÉSZÜL EL EGY PROJEKT?',
      fa4: 'Egy karakteres landing page vagy portfólió általában 1–2 hét, míg összetettebb webalkalmazások vagy FiveM rendszerek 3–6 hetet vesznek igénybe a komplexitástól függően.',
      fq5: 'ELÉRHETŐ VAGY ÚJ PROJEKTEKRE?',
      fa5: 'Igen, jelenleg nyitott vagyok új megkeresésekre Budapestről vagy teljesen távmunkában bárhonnan. Általában 24 órán belül válaszolok.',
      fq6: 'DIZÁJN ÉS FEJLESZTÉS IS EGY KÉZBEN?',
      fa6: 'Igen. Nem kell külön dizájnert és fejlesztőt koordinálnod — a vizuális koncepciótól a 60–120 FPS-re optimalizált éles kódig mindent egy kézben tartok.',
      fq7: 'HOL ÉRLEK EL A LEGGYORSABBAN?',
      fa7: 'A leggyorsabb a lenti „Projekt indítása” gomb (közvetlenül a Discord szerveremre küldi az üzenetedet), de írhatsz e-mailt a contact@jimbodev.hu címre vagy közvetlenül Discordon is.',
      c_avail_h: 'ELÉRHETŐSÉG',
      c_avail_1: 'Elérhető · válasz < 24 óra',
      c_avail_2: 'Budapest / Remote / UTC+1',
      c_link_inquiry: 'projekt indítása · discord edge',
      c_cta_start: 'PROJEKT INDÍTÁSA →',
      back_top: 'TETEJÉRE ↑',
      form_type_lbl: '01 / PROJEKT TÍPUSA',
      form_time_lbl: '02 / IDŐZÍTÉS',
      form_name_lbl: '03 / NEVED *',
      form_contact_lbl: '04 / ELÉRHETŐSÉG *',
      form_note_lbl: '05 / RÉSZLETEK (OPCIONÁLIS)',
      opt_web: 'Weboldal',
      opt_app: 'Webapp / SaaS',
      opt_fivem: 'FiveM / NUI',
      opt_ui: 'UI/UX Dizájn',
      time_asap: '1–2 hét (ASAP)',
      time_month: '1 hónapon belül',
      time_flex: 'Rugalmas',
      ph_name: 'Neved / Nick',
      ph_contact: 'Discord vagy E-mail',
      ph_note: 'Rövid leírás a projektről...',
      btn_send_discord: 'KÜLDÉS DISCORDRA →',
      btn_copy_brief: 'MÁSOLÁS'
    },
    en: {
      nav_work: 'WORK',
      nav_about: 'ABOUT',
      nav_contact: 'CONTACT',
      nav_loc: 'Global development from Budapest',
      nav_avail: 'Available for freelance',
      nav_hire: 'Hire me',
      hands_micro: '// BUDAPEST_SYS · INTERACTIVE ASCII FIELD · MOVE POINTER',
      about_label: 'ABOUT',
      bio_p1:
        "I'm Jimbo (Márton Bence Dávid) from Budapest — a creative software developer and designer who grew up building everything behind a screen. Started with games and servers, then quickly became obsessed with understanding and engineering systems from the ground up.",
      bio_p2:
        'I have always been driven by two sides: design and code. Custom user interfaces, bold typography, 60–120 FPS micro-interactions, and clean zero-bloat Vanilla JavaScript — on every project both must merge: it has to perform, and it has to leave a lasting impression.',
      bio_p3:
        'Beyond web development, I build FiveM / Lua game server architectures, custom NUI panels, Cloudflare Workers edge APIs, and Discord automation tools. From concept to live deployment, everything stays under one roof.',
      dr_gasztro_sub: '(Full-Stack · Exam Project)',
      dr_nocturne_sub: '(FiveM · Lua · Custom NUI)',
      dr_game_t: 'Game servers',
      work_inspect: 'Inspect project ↗',
      feed_contact: 'Contact',
      faq_left: 'ASKED OFTEN<br>ANSWERED WITHOUT FILTER',
      faq_right: 'NO FLUFF<br>NO OVERSELL',
      fq1: 'WHAT KIND OF PROJECTS?',
      fa1: 'Custom websites, SaaS web apps, landing pages, FiveM game server scripts & NUI panels, and UI/UX redesigns. Anything that demands strong design and clean code.',
      fq2: 'HOW DOES THE COLLAB WORK?',
      fa2: 'Quick alignment & scoping → Visual direction & wireframe → Iterative development with live previews → Optimization, QA, and launch support.',
      fq3: 'YOUR STACK?',
      fa3: 'Frontend: HTML5, CSS3, Vanilla JS, Tailwind, Canvas 2D. Backend & Edge: Node.js, C#, .NET, Python, SQL, Cloudflare Workers. Game Servers: FiveM, Lua, MySQL, Custom NUI.',
      fq4: 'TIMELINE?',
      fa4: 'A sharp landing page or portfolio usually takes 1–2 weeks, while full web apps or custom FiveM systems take 3–6 weeks depending on scope.',
      fq5: 'AVAILABLE?',
      fa5: 'Yes — currently open for new projects from Budapest or fully remote worldwide. Replies typically under 24h.',
      fq6: 'DESIGN OR DEV?',
      fa6: 'Both. You do not need to coordinate separate designers and engineers — I handle everything from visual direction to 60–120 FPS production code.',
      fq7: 'FIRST CONTACT?',
      fa7: 'Fastest way is the "Start a project" button below (dispatches straight to my Discord server via Cloudflare Workers), or email contact@jimbodev.hu directly.',
      c_avail_h: 'AVAILABILITY',
      c_avail_1: 'Available · reply < 24h',
      c_avail_2: 'Budapest / Remote / UTC+1',
      c_link_inquiry: 'start a project · discord edge',
      c_cta_start: 'START A PROJECT →',
      back_top: 'TOP ↑',
      form_type_lbl: '01 / PROJECT TYPE',
      form_time_lbl: '02 / TIMELINE',
      form_name_lbl: '03 / YOUR NAME *',
      form_contact_lbl: '04 / CONTACT *',
      form_note_lbl: '05 / DETAILS (OPTIONAL)',
      opt_web: 'Website',
      opt_app: 'Web App / SaaS',
      opt_fivem: 'FiveM / NUI',
      opt_ui: 'UI/UX Design',
      time_asap: '1–2 weeks (ASAP)',
      time_month: 'Within 1 month',
      time_flex: 'Flexible',
      ph_name: 'Name / Handle',
      ph_contact: 'Discord or Email',
      ph_note: 'Brief overview of your project...',
      btn_send_discord: 'SEND TO DISCORD →',
      btn_copy_brief: 'COPY BRIEF'
    }
  };

  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const k = el.getAttribute('data-i18n-ph');
      if (dict[k]) el.placeholder = dict[k];
    });
    const nextLabel = lang === 'hu' ? 'EN' : 'HU';
    const langBtn = document.getElementById('lang-toggle');
    const mobLangBtn = document.getElementById('mob-lang-btn');
    if (langBtn) langBtn.textContent = nextLabel;
    if (mobLangBtn) mobLangBtn.textContent = nextLabel;

    if (openDrawerKey) renderDrawerSlot(openDrawerKey, openDrawerRow);
    updateWorkCaption();
  }

  // =========================================================================
  // 2. LENIS SMOOTH SCROLL
  // =========================================================================
  let lenis = null;
  if (typeof Lenis !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    function rafLenis(time) {
      lenis.raf(time);
      requestAnimationFrame(rafLenis);
    }
    requestAnimationFrame(rafLenis);
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        closeMobileMenu();
        if (lenis) lenis.scrollTo(target, { offset: -80 });
        else target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // =========================================================================
  // 3. THEME TOGGLE WITH GLITCH FLASH
  // =========================================================================
  const glitchOverlay = document.getElementById('theme-glitch');
  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.content = state.theme === 'dark' ? '#000000' : '#eeeeee';
    if (glitchOverlay) {
      glitchOverlay.classList.remove('flash');
      void glitchOverlay.offsetWidth;
      glitchOverlay.classList.add('flash');
    }
    drawQR();
  }

  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
  document.getElementById('mob-theme-btn')?.addEventListener('click', () => {
    toggleTheme();
    closeMobileMenu();
  });

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLang(state.lang === 'hu' ? 'en' : 'hu');
  });
  document.getElementById('mob-lang-btn')?.addEventListener('click', () => {
    applyLang(state.lang === 'hu' ? 'en' : 'hu');
  });

  // Mobile Menu
  const mobBtn = document.getElementById('mobile-menu-btn');
  const mobDrawer = document.getElementById('mobile-nav-drawer');
  function closeMobileMenu() {
    mobBtn?.setAttribute('aria-expanded', 'false');
    mobDrawer?.classList.remove('open');
    mobDrawer?.setAttribute('aria-hidden', 'true');
  }
  mobBtn?.addEventListener('click', () => {
    const isOpen = mobDrawer.classList.toggle('open');
    mobBtn.setAttribute('aria-expanded', String(isOpen));
    mobDrawer.setAttribute('aria-hidden', String(!isOpen));
  });

  // =========================================================================
  // 4. NAV TICKER & DETERMINISTIC QR CANVAS
  // =========================================================================
  const tickerPool = [
    ['UX-DRIVEN', 'OPTIMIZED', 'VANILLA JS', 'SYSTEMATIC'],
    ['60–120 FPS', 'FIVEM / NUI', 'EDGE APIS', 'ZERO BLOAT'],
    ['PIXEL-PERFECT', 'MODULAR', 'BUDAPEST', 'OPEN TO WORK']
  ];
  let tickerIdx = 0;
  const tickerWrap = document.getElementById('nav-ticker-lines');
  if (tickerWrap) {
    setInterval(() => {
      tickerIdx = (tickerIdx + 1) % tickerPool.length;
      const spans = tickerWrap.querySelectorAll('span');
      spans.forEach((sp, i) => {
        sp.style.opacity = '0';
        setTimeout(() => {
          sp.textContent = tickerPool[tickerIdx][i];
          sp.style.opacity = '1';
        }, 180 + i * 50);
      });
    }, 3600);
  }

  function drawQR() {
    const c = document.getElementById('qr-canvas');
    if (!c) return;
    const ctx = c.getContext('2d');
    const size = 21;
    const cell = c.width / size;
    ctx.clearRect(0, 0, c.width, c.height);
    const fg = getVar('--color-fg') || '#e2e2e2';
    ctx.fillStyle = fg;

    const drawFinder = (ox, oy) => {
      for (let y = 0; y < 7; y++) {
        for (let x = 0; x < 7; x++) {
          const border = x === 0 || y === 0 || x === 6 || y === 6;
          const center = x >= 2 && x <= 4 && y >= 2 && y <= 4;
          if (border || center) {
            ctx.fillRect((ox + x) * cell, (oy + y) * cell, Math.ceil(cell), Math.ceil(cell));
          }
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(size - 7, 0);
    drawFinder(0, size - 7);

    // Deterministic data bits seeded from "jimbodev11"
    let seed = 11072026;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const inFinder =
          (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8);
        if (inFinder) continue;
        if (rand() > 0.48) {
          ctx.fillRect(x * cell, y * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
  }
  drawQR();

  // =========================================================================
  // 5. CUSTOM TRAILING DOT CURSOR
  // =========================================================================
  (() => {
    if (matchMedia('(pointer: coarse)').matches) return;
    const host = document.getElementById('cursor-dots');
    if (!host) return;
    const COUNT = 7;
    const dots = [];
    for (let i = 0; i < COUNT; i++) {
      const el = document.createElement('span');
      el.className = 'cursor-dot';
      el.style.opacity = String(1 - i * 0.13);
      host.appendChild(el);
      dots.push({ el, x: state.pointerX, y: state.pointerY });
    }
    window.addEventListener(
      'mousemove',
      (e) => {
        state.pointerX = e.clientX;
        state.pointerY = e.clientY;
      },
      { passive: true }
    );
    function tickCursor() {
      let tx = state.pointerX;
      let ty = state.pointerY;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += (tx - d.x) * (i === 0 ? 0.42 : 0.34);
        d.y += (ty - d.y) * (i === 0 ? 0.42 : 0.34);
        d.el.style.transform = `translate3d(${d.x}px, ${d.y}px, 0) translate(-50%, -50%) scale(${1 - i * 0.08})`;
        tx = d.x;
        ty = d.y;
      }
      requestAnimationFrame(tickCursor);
    }
    requestAnimationFrame(tickCursor);
  })();

  // =========================================================================
  // 6. LIVE SPOTIFY SYNC (Bottom-Right Dock + Surveillance Feed 05)
  // =========================================================================
  (() => {
    const dock = document.getElementById('spotify-dock');
    const dockImg = document.getElementById('sp-dock-img');
    const dockStatus = document.getElementById('sp-dock-status');
    const dockTitle = document.getElementById('sp-dock-title');
    const dockArtist = document.getElementById('sp-dock-artist');

    const card = document.getElementById('feed-spotify');
    const img = document.getElementById('feed-sp-img');
    const st = document.getElementById('feed-sp-status');
    const title = document.getElementById('feed-sp-title');
    const artist = document.getElementById('feed-sp-artist');

    async function loadSpotify() {
      try {
        const res = await fetch(SPOTIFY_WORKER);
        if (!res.ok) throw new Error('status');
        const d = await res.json();
        if (!d.title) return;

        const playing = Boolean(d.isPlaying);
        state.spotifyPlaying = playing;

        // Update Surveillance Feed 05
        if (img && d.image) img.src = d.image;
        if (title) title.textContent = d.title;
        if (artist) artist.textContent = d.artist || '';
        if (st) st.textContent = playing ? '● NOW PLAYING' : 'LAST PLAYED';
        if (card && d.url) card.href = d.url;

        // Update Bottom-Right Spotify Dock
        if (dock) {
          dock.classList.toggle('is-playing', playing);
          if (d.url) dock.href = d.url;
        }
        if (dockImg && d.image) dockImg.src = d.image;
        if (dockTitle) dockTitle.textContent = d.title;
        if (dockArtist) dockArtist.textContent = d.artist || '';
        if (dockStatus) {
          dockStatus.innerHTML = `<i class="sp-dot"></i> ${playing ? 'NOW PLAYING' : 'LAST PLAYED'}`;
        }
      } catch {
        state.spotifyPlaying = false;
        if (st) st.textContent = 'OFFLINE // STANDBY';
        if (dockStatus) dockStatus.innerHTML = '<i class="sp-dot"></i> SPOTIFY';
        if (dockArtist) dockArtist.textContent = 'Standby';
      }
    }

    loadSpotify();
    setInterval(() => {
      if (!document.hidden) loadSpotify();
    }, 20000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) loadSpotify();
    });
  })();

  // =========================================================================
  // 7. HERO WIREFRAME TOPOGRAPHIC CANVAS + BINARY TICKERS
  // =========================================================================
  (() => {
    const binTop = document.getElementById('binary-top');
    const binBot = document.getElementById('binary-bottom');
    const chunk =
      '01001010/01001001/01001101/01000010/01001111//BUDAPEST_47.4979N_19.0402E//01000100/01000101/01010110/00110001/00110001//';
    if (binTop) binTop.textContent = chunk.repeat(4);
    if (binBot) binBot.textContent = chunk.split('').reverse().join('').repeat(4);

    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    let t = 0;
    function drawHero() {
      t += 0.008;
      ctx.clearRect(0, 0, w, h);

      const gridColor = getVar('--color-grid') || '#262626';
      const fgColor = getVar('--color-fg') || '#e2e2e2';

      // Subtle vertical architectural hairlines
      ctx.strokeStyle = gridColor;
      ctx.globalAlpha = 0.4;
      ctx.lineWidth = 1;
      const step = 12;
      ctx.beginPath();
      for (let x = 0; x < w; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
      }
      ctx.stroke();

      // Flowing topographic mesh ribbons (Louis Raillé right-side wave motif)
      const mx = (state.pointerX / Math.max(w, 1) - 0.5) * 60;
      const my = (state.pointerY / Math.max(h, 1) - 0.5) * 40;

      ctx.strokeStyle = fgColor;
      ctx.lineWidth = 0.85;
      const ribbons = 16;
      const pts = 44;

      for (let r = 0; r < ribbons; r++) {
        ctx.globalAlpha = 0.09 + (r / ribbons) * 0.14;
        ctx.beginPath();
        for (let i = 0; i <= pts; i++) {
          const u = i / pts;
          const baseX = w * 0.42 + u * w * 0.68 + (r - ribbons / 2) * 18;
          const wave =
            Math.sin(u * 6.2 + t + r * 0.24) * 52 +
            Math.cos(u * 3.1 - t * 0.7 + r * 0.15) * 34;
          const px = baseX + wave * 0.55 + mx * u;
          const py = u * h * 1.15 - h * 0.08 + wave + my * (1 - u);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Cross-mesh connecting chords
      ctx.globalAlpha = 0.07;
      for (let i = 0; i <= pts; i += 2) {
        const u = i / pts;
        ctx.beginPath();
        for (let r = 0; r < ribbons; r++) {
          const baseX = w * 0.42 + u * w * 0.68 + (r - ribbons / 2) * 18;
          const wave =
            Math.sin(u * 6.2 + t + r * 0.24) * 52 +
            Math.cos(u * 3.1 - t * 0.7 + r * 0.15) * 34;
          const px = baseX + wave * 0.55 + mx * u;
          const py = u * h * 1.15 - h * 0.08 + wave + my * (1 - u);
          if (r === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(drawHero);
    }
    requestAnimationFrame(drawHero);
  })();

  // =========================================================================
  // 8. HANDS ASCII CANVAS (Uses ../img/hand-left.png & ../img/hand-right.png)
  // =========================================================================
  (() => {
    const canvas = document.getElementById('hands-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const off = document.createElement('canvas');
    const offCtx = off.getContext('2d', { willReadFrequently: true });

    const leftImg = new Image();
    const rightImg = new Image();
    leftImg.src = '../img/hand-left.png';
    rightImg.src = '../img/hand-right.png';

    let loaded = 0;
    const onLoad = () => {
      loaded++;
      rebuildMask();
    };
    leftImg.onload = onLoad;
    rightImg.onload = onLoad;

    const CHARS = ' .,:;+*#%@';
    let cols = 0;
    let rows = 0;
    let cellW = 7;
    let cellH = 10;
    let lumaGrid = new Float32Array(0);
    let w = 0;
    let h = 0;

    function rebuildMask() {
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cellW = w < 640 ? 8 : 7;
      cellH = w < 640 ? 11 : 10;
      cols = Math.floor(w / cellW);
      rows = Math.floor(h / cellH);

      off.width = cols;
      off.height = rows;
      offCtx.clearRect(0, 0, cols, rows);

      // Draw central ASCII wireframe browser window
      const winW = Math.round(cols * 0.34);
      const winH = Math.round(rows * 0.4);
      const winX = Math.round((cols - winW) / 2);
      const winY = Math.round((rows - winH) / 2);

      offCtx.strokeStyle = '#ffffff';
      offCtx.lineWidth = 1.4;
      offCtx.strokeRect(winX, winY, winW, winH);
      offCtx.beginPath();
      offCtx.moveTo(winX, winY + 4);
      offCtx.lineTo(winX + winW, winY + 4);
      offCtx.stroke();
      // Window title dots
      offCtx.fillStyle = '#ffffff';
      offCtx.fillRect(winX + 2, winY + 1, 2, 2);
      offCtx.fillRect(winX + 5, winY + 1, 2, 2);
      offCtx.fillRect(winX + winW - 6, winY + 1, 4, 2);

      // Draw left & right hand images into offscreen buffer
      if (leftImg.complete && leftImg.naturalWidth > 0) {
        const lh = rows * 0.62;
        const lw = lh * (leftImg.naturalWidth / leftImg.naturalHeight);
        offCtx.drawImage(leftImg, -lw * 0.08, rows * 0.22, lw, lh);
      }
      if (rightImg.complete && rightImg.naturalWidth > 0) {
        const rh = rows * 0.62;
        const rw = rh * (rightImg.naturalWidth / rightImg.naturalHeight);
        offCtx.drawImage(rightImg, cols - rw * 0.92, rows * 0.3, rw, rh);
      }

      const data = offCtx.getImageData(0, 0, cols, rows).data;
      lumaGrid = new Float32Array(cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        const a = data[i * 4 + 3] / 255;
        if (a < 0.08) {
          lumaGrid[i] = 0;
        } else {
          const lum = (data[i * 4] * 0.299 + data[i * 4 + 1] * 0.587 + data[i * 4 + 2] * 0.114) / 255;
          lumaGrid[i] = Math.max(0.28, lum) * a;
        }
      }
    }

    rebuildMask();
    window.addEventListener('resize', rebuildMask);

    let time = 0;
    function renderHands() {
      time += 0.03;
      const rect = canvas.getBoundingClientRect();
      // Only render when near viewport
      if (rect.bottom > -120 && rect.top < window.innerHeight + 120) {
        ctx.clearRect(0, 0, w, h);
        const fg = getVar('--color-fg') || '#e2e2e2';
        ctx.fillStyle = fg;
        ctx.font = `${cellH}px "Martian Mono", monospace`;
        ctx.textBaseline = 'top';

        const localMx = state.pointerX - rect.left;
        const localMy = state.pointerY - rect.top;

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const v = lumaGrid[y * cols + x];
            if (v <= 0.05) continue;

            const px = x * cellW;
            const py = y * cellH;
            const dx = px - localMx;
            const dy = py - localMy;
            const dist = Math.hypot(dx, dy);

            let jitter = 0;
            let shiftX = 0;
            let shiftY = 0;
            if (dist < 130) {
              const force = (1 - dist / 130) * 14;
              shiftX = (dx / (dist + 1)) * force;
              shiftY = (dy / (dist + 1)) * force;
              jitter = Math.sin(time * 3 + x + y) * 0.25;
            }

            const idx = Math.min(
              CHARS.length - 1,
              Math.max(1, Math.floor((v + jitter) * (CHARS.length - 1)))
            );
            ctx.globalAlpha = Math.min(0.95, 0.25 + v * 0.78);
            ctx.fillText(CHARS[idx], px + shiftX, py + shiftY);
          }
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(renderHands);
    }
    requestAnimationFrame(renderHands);
  })();

  // =========================================================================
  // 9. 3D ECOSYSTEM CABINET DRAWERS
  // =========================================================================
  const SUZY_PHOTOS = [
    '../img/suzy.jpg',
    '../img/suzy2.JPEG',
    '../img/suzy3.JPEG',
    '../img/suzy4.JPEG',
    '../img/suzy5.JPEG'
  ];
  let suzyDrawerIdx = 0;

  const DRAWER_DATA = {
    gasztrotukor: {
      kicker: { hu: 'PROJEKT // 01', en: 'PROJECT // 01' },
      title: 'Gasztrotükör',
      desc: {
        hu: 'Iskolai vizsgaremekként készült teljes értékű gasztronómiai webes platform receptkeresővel, szűréssel, adagkalkulátorral és letisztult reszponzív felülettel.',
        en: 'Full-featured gastronomy web platform built as a graduation capstone project, featuring recipe filtering, portion calculation, and clean responsive UX.'
      },
      tags: ['HTML5', 'CSS3', 'JavaScript', 'SQL', 'Responsive'],
      stats: [
        { k: 'YEAR', v: '2025' },
        { k: 'TYPE', v: 'Full-Stack Web' },
        { k: 'STATUS', v: 'SHIPPED' }
      ],
      links: [{ label: 'PDF ↗', href: '../src/GasztroTükör vizsgaremek.pdf', external: true }]
    },
    nocturne: {
      kicker: { hu: 'PROJEKT // 02', en: 'PROJECT // 02' },
      title: 'Nocturne RP',
      desc: {
        hu: 'Egyedi GTA V (FiveM) multiplayer szerepjáték szerver architektúra, nulláról megírt Lua szerver- és kliensoldali rendszerekkel, saját HTML/JS NUI panelekkel és webshop felülettel.',
        en: 'Custom GTA V (FiveM) multiplayer roleplay architecture with ground-up Lua server/client systems, custom HTML/JS NUI HUDs, and a dedicated store.'
      },
      tags: ['FiveM', 'Lua', 'Custom NUI', 'MySQL', 'JavaScript'],
      stats: [
        { k: 'ENGINE', v: 'FiveM / GTA V' },
        { k: 'TARGET', v: '60+ Client FPS' },
        { k: 'STATUS', v: 'PAUSED / REFACTOR' }
      ],
      links: [{ label: 'Nocturne Store ↗', href: '../nocturnedev/', external: false }]
    },
    frontend: {
      kicker: { hu: 'SZAKTERÜLET // UI & WEB', en: 'DISCIPLINE // UI & WEB' },
      title: 'Frontend & UI/UX',
      desc: {
        hu: 'Gyors, karakteres, felesleges könyvtáraktól mentes kliensoldali architektúrák. Tipográfia, Canvas 2D effektek, 60–120 FPS mikro-interakciók és pixel-pontos reszponzivitás.',
        en: 'Fast, characterful client-side interfaces free of heavy bloat. Bold typography, 2D Canvas engines, 60–120 FPS micro-interactions, and pixel-accurate responsiveness.'
      },
      tags: ['HTML5', 'CSS3', 'Vanilla JS', 'Tailwind', 'Canvas 2D', 'UI/UX'],
      stats: [
        { k: 'MOTION', v: '60–120 FPS' },
        { k: 'BLOAT', v: 'ZERO' },
        { k: 'FOCUS', v: 'Craft & Speed' }
      ],
      links: []
    },
    edge: {
      kicker: { hu: 'SZAKTERÜLET // EDGE', en: 'DISCIPLINE // EDGE' },
      title: 'APIs & Cloudflare Edge',
      desc: {
        hu: 'Szerver nélküli edge végpontok és valós idejű integrációk — például élő Spotify Now Playing feed és biztonságos Discord Webhook továbbító Cloudflare Workers alapon.',
        en: 'Serverless edge endpoints and real-time integrations — including live Spotify Now Playing telemetry and secure Discord Webhook dispatch on Cloudflare Workers.'
      },
      tags: ['Cloudflare Workers', 'REST API', 'Discord Webhooks', 'JSON'],
      stats: [
        { k: 'RUNTIME', v: 'V8 Edge' },
        { k: 'LATENCY', v: '< 50ms' },
        { k: 'LIVE', v: '2 Active Workers' }
      ],
      links: [{ label: 'GitHub ↗', href: 'https://github.com/jimbodev11', external: true }]
    },
    gameservers: {
      kicker: { hu: 'ÖKOSZISZTÉMA // FIVEM', en: 'ECOSYSTEM // FIVEM' },
      title: 'Game Server Architecture',
      desc: {
        hu: 'Moduláris Lua szkriptek, aszinkron MySQL adatbázis-műveletek, egyedi gazdasági és leltárrendszerek, valamint hardveresen gyorsított NUI felületek maximális kliensoldali teljesítményre hangolva.',
        en: 'Modular Lua scripts, non-blocking async MySQL operations, custom economy & inventory engines, and hardware-accelerated NUI panels tuned for peak client performance.'
      },
      tags: ['FiveM', 'Lua', 'MySQL', 'NUI', 'Economy', 'Sync'],
      stats: [
        { k: 'STACK', v: 'Lua + JS + SQL' },
        { k: 'UI LAYER', v: 'Custom NUI' },
        { k: 'STORE', v: 'Nocturne Dev' }
      ],
      links: [{ label: 'Store ↗', href: '../nocturnedev/', external: false }]
    },
    portfolio: {
      kicker: { hu: 'PROJEKT // 03', en: 'PROJECT // 03' },
      title: 'Jimbo Dev Systems',
      desc: {
        hu: 'Saját kreatív fejlesztői portfólió és kísérleti játszótér: valós idejű Canvas topográfia, ASCII motorok, 3D CSS rendszerek és élő edge integrációk 100%-ban Vanilla JS alapon.',
        en: 'Personal creative developer portfolio and interactive lab: real-time Canvas topography, ASCII engines, 3D CSS mechanics, and live edge integrations in pure Vanilla JS.'
      },
      tags: ['Vanilla JS', 'HTML5 Canvas', '3D CSS', 'Lenis', 'Workers'],
      stats: [
        { k: 'REPO', v: 'jimbodev11.github.io' },
        { k: 'FRAMEWORKS', v: '0' },
        { k: 'LOCATION', v: 'Budapest, HU' }
      ],
      links: [
        { label: 'GitHub ↗', href: 'https://github.com/jimbodev11', external: true },
        { label: 'Main Folio ↗', href: '../', external: false }
      ]
    },
    suzy: {
      kicker: { hu: 'STÚDIÓ KABALA // CMO', en: 'STUDIO MASCOT // CMO' },
      title: 'Suzy — Chief Morale Officer',
      desc: {
        hu: 'A csapat legfontosabb tagja és minden éjszakai kódolás fő felügyelője. Kattints a fotóra vagy a gombra a következő képhez!',
        en: 'Most vital team member and supervisor of every late-night coding session. Click the photo or button to cycle frames!'
      },
      tags: ['Good Girl', '100% Morale', 'Snack Driven', 'Budapest'],
      isSuzy: true,
      links: []
    },
    backend: {
      kicker: { hu: 'SZAKTERÜLET // BACKEND', en: 'DISCIPLINE // BACKEND' },
      title: 'Backend & Tooling',
      desc: {
        hu: 'Stabil szerveroldali rendszerek, adatbázis-tervezés, Discord botok és automatizációs szkriptek C#, .NET, Node.js és Python alapokon.',
        en: 'Reliable server-side systems, relational database design, Discord bots, and automation tooling built on C#, .NET, Node.js, and Python.'
      },
      tags: ['C#', '.NET', 'Node.js', 'Python', 'SQL', 'Git'],
      stats: [
        { k: 'LANGUAGES', v: 'C# · JS · Py · Lua' },
        { k: 'DATA', v: 'SQL / MySQL' },
        { k: 'VCS', v: 'Git / GitHub' }
      ],
      links: [{ label: 'GitHub ↗', href: 'https://github.com/jimbodev11', external: true }]
    }
  };

  const cabinet = document.getElementById('cabinet');
  let openDrawerKey = null;
  let openDrawerRow = null;

  function renderDrawerSlot(key, rowNum) {
    const data = DRAWER_DATA[key];
    const slot = cabinet?.querySelector(`.drawer-panel-slot[data-slot="${rowNum}"]`);
    if (!data || !slot) return;
    const lang = state.lang;

    const tagsHtml = data.tags.map((t) => `<span>${t}</span>`).join('');
    const linksHtml = (data.links || [])
      .map(
        (l) =>
          `<a class="dp-link" href="${l.href}" ${l.external ? 'target="_blank" rel="noopener"' : ''}>${l.label}</a>`
      )
      .join('');

    let rightHtml = '';
    if (data.isSuzy) {
      rightHtml = `
        <div class="dp-suzy-box" id="dp-suzy-box">
          <img src="${SUZY_PHOTOS[suzyDrawerIdx]}" alt="Suzy" id="dp-suzy-img">
          <div class="dp-suzy-bar">
            <span id="dp-suzy-count">0${suzyDrawerIdx + 1} / 0${SUZY_PHOTOS.length}</span>
            <button type="button" class="dp-link" id="dp-suzy-next" style="padding:4px 10px;">NEXT ↻</button>
          </div>
        </div>
      `;
    } else {
      const rows = (data.stats || [])
        .map((s) => `<div class="dp-stat-row"><span>${s.k}</span><strong>${s.v}</strong></div>`)
        .join('');
      rightHtml = `<div class="dp-stats">${rows}</div>`;
    }

    slot.innerHTML = `
      <div class="drawer-panel-inner">
        <div class="drawer-panel-content">
          <div>
            <span class="dp-kicker">${data.kicker[lang]}</span>
            <h3 class="dp-title">${data.title}</h3>
            <p class="dp-desc">${data.desc[lang]}</p>
            <div class="dp-tags">${tagsHtml}</div>
            <div class="dp-links">${linksHtml}</div>
          </div>
          <div>${rightHtml}</div>
        </div>
      </div>
    `;

    if (data.isSuzy) {
      const cycle = () => {
        suzyDrawerIdx = (suzyDrawerIdx + 1) % SUZY_PHOTOS.length;
        const img = document.getElementById('dp-suzy-img');
        const cnt = document.getElementById('dp-suzy-count');
        if (img) img.src = SUZY_PHOTOS[suzyDrawerIdx];
        if (cnt) cnt.textContent = `0${suzyDrawerIdx + 1} / 0${SUZY_PHOTOS.length}`;
      };
      document.getElementById('dp-suzy-next')?.addEventListener('click', cycle);
      document.getElementById('dp-suzy-img')?.addEventListener('click', cycle);
    }
  }

  if (cabinet) {
    cabinet.querySelectorAll('.drawer-cell[data-drawer]').forEach((btn) => {
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-drawer');
        const rowEl = btn.closest('.cabinet-row');
        const rowNum = rowEl?.getAttribute('data-row');

        // Close all slots first
        cabinet.querySelectorAll('.drawer-cell').forEach((d) => {
          d.classList.remove('is-open');
          d.setAttribute('aria-expanded', 'false');
        });
        cabinet.querySelectorAll('.drawer-panel-slot').forEach((s) => {
          s.classList.remove('open');
          s.setAttribute('aria-hidden', 'true');
        });

        if (openDrawerKey === key) {
          openDrawerKey = null;
          openDrawerRow = null;
          cabinet.classList.remove('has-open');
          return;
        }

        openDrawerKey = key;
        openDrawerRow = rowNum;
        cabinet.classList.add('has-open');
        btn.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');

        renderDrawerSlot(key, rowNum);
        const slot = cabinet.querySelector(`.drawer-panel-slot[data-slot="${rowNum}"]`);
        if (slot) {
          slot.classList.add('open');
          slot.setAttribute('aria-hidden', 'false');
        }
      });
    });
  }

  // =========================================================================
  // 10. WORK — 3D CYLINDRICAL CAROUSEL RING
  // =========================================================================
  const WORK_ITEMS = [
    {
      id: 'gasztrotukor',
      num: '01',
      year: '2025',
      title: 'Gasztrotükör',
      sub: { hu: 'Full-Stack · Vizsgaremek', en: 'Full-Stack · Capstone' },
      art: `<div class="cc-art"><span class="cc-art-code">GASTRONOMY // WEB</span><span class="cc-art-serif">Gasztro<br>tükör</span><span class="cc-art-code">HTML · CSS · JS · SQL</span></div>`,
      desc: {
        hu: 'Iskolai vizsgaremekként készült gasztronómiai webes platform receptkeresővel, kategória-szűréssel és adagkalkulátorral.',
        en: 'Graduation capstone gastronomy web platform with recipe search, category filters, and portion calculator.'
      },
      tags: ['HTML5', 'CSS3', 'JavaScript', 'SQL'],
      cta: { label: 'Vizsgaremek PDF ↗', href: '../src/GasztroTükör vizsgaremek.pdf', external: true }
    },
    {
      id: 'nocturne',
      num: '02',
      year: '2025',
      title: 'Nocturne RP',
      sub: { hu: 'FiveM · Lua · Custom NUI', en: 'FiveM · Lua · Custom NUI' },
      art: `<div class="cc-art"><span class="cc-art-code">GTA V // ROLEPLAY</span><span class="cc-art-big">NOCTURNE</span><span class="cc-art-code">LUA · MYSQL · NUI</span></div>`,
      desc: {
        hu: 'Egyedi FiveM szerepjáték szerver architektúra, nulláról írt Lua rendszerekkel, saját NUI felületekkel és webshoppal.',
        en: 'Custom FiveM roleplay server architecture with bespoke Lua gameplay systems, NUI panels, and webstore.'
      },
      tags: ['FiveM', 'Lua', 'Custom NUI', 'MySQL'],
      cta: { label: 'Nocturne Store ↗', href: '../nocturnedev/', external: false }
    },
    {
      id: 'portfolio',
      num: '03',
      year: '2026',
      title: 'Jimbo Dev Folio',
      sub: { hu: 'Creative Dev · Canvas 2D', en: 'Creative Dev · Canvas 2D' },
      art: `<div class="cc-art"><span class="cc-art-code">120 FPS // ZERO BLOAT</span><span class="cc-art-big">JIMBO ◈</span><span class="cc-art-code">VANILLA JS · PERLIN</span></div>`,
      desc: {
        hu: 'Kreatív portfólió rendszer valós idejű Canvas topográfiával, ASCII motorral és 3D CSS architektúrával.',
        en: 'Creative portfolio system featuring real-time Canvas topography, ASCII engine, and 3D CSS architecture.'
      },
      tags: ['Vanilla JS', 'Canvas 2D', 'CSS 3D', 'Lenis'],
      cta: { label: 'GitHub Source ↗', href: 'https://github.com/jimbodev11', external: true }
    },
    {
      id: 'edge-dispatch',
      num: '04',
      year: '2026',
      title: 'Discord Edge Dispatch',
      sub: { hu: 'Cloudflare Workers · Webhook', en: 'Cloudflare Workers · Webhook' },
      art: `<div class="cc-art"><span class="cc-art-code">EDGE // V8 WORKER</span><span class="cc-art-big">DISPATCH</span><span class="cc-art-code">DISCORD EMBED API</span></div>`,
      desc: {
        hu: 'Szerver nélküli Cloudflare Worker alapú kapcsolatfelvételi csatorna, amely valós időben továbbítja a megkereséseket Discordra.',
        en: 'Serverless Cloudflare Worker contact pipeline dispatching structured project inquiries straight to Discord.'
      },
      tags: ['Cloudflare Workers', 'Discord API', 'Security'],
      cta: { label: 'Tesztelés →', action: 'openInquiry' }
    },
    {
      id: 'spotify-edge',
      num: '05',
      year: '2026',
      title: 'Spotify Live Worker',
      sub: { hu: 'OAuth · Live Telemetry', en: 'OAuth · Live Telemetry' },
      art: `<div class="cc-art"><span class="cc-art-code">NOW PLAYING // EDGE</span><span class="cc-art-serif">Live Audio<br>Telemetry</span><span class="cc-art-code">SPOTIFY WEB API</span></div>`,
      desc: {
        hu: 'Valós idejű Spotify hallgatottsági API Cloudflare Workers alapon, token-frissítéssel és JSON cache-eléssel.',
        en: 'Real-time Spotify Now Playing API running on Cloudflare Workers with automatic token refresh and edge caching.'
      },
      tags: ['Cloudflare Workers', 'Spotify API', 'OAuth2'],
      cta: { label: 'GitHub ↗', href: 'https://github.com/jimbodev11', external: true }
    },
    {
      id: 'suzy-cam',
      num: '06',
      year: '2026',
      title: 'Suzy // CMO',
      sub: { hu: 'Studio Mascot · Easter Egg', en: 'Studio Mascot · Easter Egg' },
      img: '../img/suzy.jpg',
      desc: {
        hu: 'A Jimbo Dev stúdió kabalakutyája — a főoldalon saját interaktív csontdobálós minijátéka is van!',
        en: 'The Jimbo Dev studio mascot — complete with her own interactive bone-fetching minigame on the main portfolio!'
      },
      tags: ['Mascot', 'Easter Egg', 'Interactive'],
      cta: { label: 'Főoldal ↗', href: '../', external: false }
    },
    {
      id: 'ascii-lab',
      num: '07',
      year: '2026',
      title: 'ASCII & Halftone Lab',
      sub: { hu: 'Real-Time 2D Canvas Engine', en: 'Real-Time 2D Canvas Engine' },
      art: `<div class="cc-art"><span class="cc-art-code">GLYPH QUANTIZER</span><span class="cc-art-big">@#%*+=:.</span><span class="cc-art-code">POINTER DISTORTION</span></div>`,
      desc: {
        hu: 'Valós idejű képpont-fényesség kvantálás karakter- és raszterrácsra külső grafikai könyvtár nélkül.',
        en: 'Real-time luminance quantization to monochrome ASCII and halftone grids with zero external graphics libraries.'
      },
      tags: ['Canvas 2D', 'ImageData', 'Shaders'],
      cta: { label: 'Hands Section ↑', href: '#hands', external: false }
    },
    {
      id: 'nui-kit',
      num: '08',
      year: '2025',
      title: 'FiveM Custom NUI',
      sub: { hu: 'In-Game HUD · Inventory UI', en: 'In-Game HUD · Inventory UI' },
      art: `<div class="cc-art"><span class="cc-art-code">CEF // HARDWARE ACCEL</span><span class="cc-art-big">NUI KIT</span><span class="cc-art-code">HUD · RADIAL · STORE</span></div>`,
      desc: {
        hu: 'Játékmotoron belül futó, alacsony erőforrásigényű HTML5/CSS/JS felületek szerepjáték szerverekhez.',
        en: 'Low-overhead in-game HTML5/CSS/JS interfaces engineered for roleplay servers.'
      },
      tags: ['FiveM', 'CEF', 'UI/UX', 'JavaScript'],
      cta: { label: 'Nocturne Store ↗', href: '../nocturnedev/', external: false }
    }
  ];

  const ringEl = document.getElementById('carousel-ring');
  const workOuter = document.getElementById('work');
  const workCounter = document.getElementById('work-counter');
  const workTitle = document.getElementById('work-active-title');
  const workSub = document.getElementById('work-active-sub');

  let activeWorkIdx = 0;
  let manualOffsetDeg = 0;
  let currentAngle = 0;
  let targetAngle = 0;
  const stepDeg = 360 / WORK_ITEMS.length;
  const ringRadius = Math.max(380, Math.min(540, window.innerWidth * 0.36));

  if (ringEl) {
    WORK_ITEMS.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'carousel-card';
      card.dataset.index = String(idx);
      card.style.transform = `rotateY(${idx * stepDeg}deg) translateZ(${ringRadius}px)`;
      card.innerHTML = `
        <div class="cc-top">
          <span>${item.num}</span>
          <span>${item.year}</span>
        </div>
        <div class="cc-visual">
          ${item.img ? `<img src="${item.img}" alt="${item.title}" loading="lazy">` : item.art}
        </div>
        <div class="cc-bottom">
          <div>
            <strong>${item.title}</strong>
            <small>${item.sub[state.lang]}</small>
          </div>
          <span>↗</span>
        </div>
      `;
      card.addEventListener('click', () => {
        if (idx === activeWorkIdx) {
          openCaseModal(item);
        } else {
          // Rotate cleanly toward clicked card
          const diff = idx - activeWorkIdx;
          manualOffsetDeg -= diff * stepDeg;
        }
      });
      ringEl.appendChild(card);
    });
  }

  function updateWorkCaption() {
    const item = WORK_ITEMS[activeWorkIdx];
    if (!item) return;
    if (workCounter) workCounter.textContent = `${item.num} / 0${WORK_ITEMS.length}`;
    if (workTitle) workTitle.textContent = item.title;
    if (workSub) workSub.textContent = item.sub[state.lang];
    ringEl?.querySelectorAll('.carousel-card').forEach((c, i) => {
      c.classList.toggle('is-front', i === activeWorkIdx);
      const sm = c.querySelector('.cc-bottom small');
      if (sm) sm.textContent = WORK_ITEMS[i].sub[state.lang];
    });
  }

  document.getElementById('carousel-prev')?.addEventListener('click', () => {
    manualOffsetDeg += stepDeg;
  });
  document.getElementById('carousel-next')?.addEventListener('click', () => {
    manualOffsetDeg -= stepDeg;
  });
  document.getElementById('work-open-btn')?.addEventListener('click', () => {
    openCaseModal(WORK_ITEMS[activeWorkIdx]);
  });

  function tickCarousel() {
    if (workOuter && ringEl) {
      const rect = workOuter.getBoundingClientRect();
      const scrollable = Math.max(1, workOuter.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      targetAngle = -progress * 360 + manualOffsetDeg;
      currentAngle += (targetAngle - currentAngle) * 0.1;
      ringEl.style.transform = `translateZ(-${ringRadius}px) rotateY(${currentAngle}deg)`;

      const normalized = (((-currentAngle % 360) + 360) % 360);
      const nearest = Math.round(normalized / stepDeg) % WORK_ITEMS.length;
      if (nearest !== activeWorkIdx) {
        activeWorkIdx = nearest;
        updateWorkCaption();
      }
    }
    requestAnimationFrame(tickCarousel);
  }
  updateWorkCaption();
  requestAnimationFrame(tickCarousel);

  // =========================================================================
  // 11. MYWAY — SCROLL-DRIVEN 3D KINETIC "DESIGN & CODE"
  // =========================================================================
  (() => {
    const sec = document.getElementById('myway');
    const kin = document.getElementById('myway-kinetic');
    if (!sec || !kin) return;
    const w1 = kin.querySelector('.kw-1');
    const w2 = kin.querySelector('.kw-2');
    const w3 = kin.querySelector('.kw-3');

    function updateMyWay() {
      const rect = sec.getBoundingClientRect();
      const total = Math.max(1, sec.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / total));

      const tilt = 42 - p * 46; // pitches smoothly from perspective warp toward viewer
      const scale = 0.85 + p * 0.42;
      kin.style.transform = `rotateX(${tilt}deg) scale(${scale})`;
      if (w1) w1.style.transform = `translateY(${(0.5 - p) * -32}px) scaleX(${1 + (1 - p) * 0.25})`;
      if (w2) w2.style.transform = `scale(${0.92 + p * 0.16})`;
      if (w3) w3.style.transform = `translateY(${(p - 0.5) * 34}px) scaleX(${0.92 + p * 0.18})`;
    }
    window.addEventListener('scroll', updateMyWay, { passive: true });
    updateMyWay();
  })();

  // =========================================================================
  // 12. SURVEILLANCE MONITOR WALL (Live Clocks, Wave, Globe, Spotify, Suzy)
  // =========================================================================
  // UTC + Budapest Flip Clock
  (() => {
    const utcEl = document.getElementById('surv-clock');
    const flipEl = document.getElementById('flip-time');
    function updateClocks() {
      const now = new Date();
      if (utcEl) {
        const hh = String(now.getUTCHours()).padStart(2, '0');
        const mm = String(now.getUTCMinutes()).padStart(2, '0');
        const ss = String(now.getUTCSeconds()).padStart(2, '0');
        utcEl.textContent = `${hh}:${mm}:${ss} UTC`;
      }
      if (flipEl) {
        const bp = new Intl.DateTimeFormat('hu-HU', {
          timeZone: 'Europe/Budapest',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).format(now);
        const chars = bp.replace(/\s/g, '').split('');
        const spans = flipEl.querySelectorAll('span');
        chars.forEach((ch, idx) => {
          if (spans[idx]) spans[idx].textContent = ch;
        });
      }
    }
    updateClocks();
    setInterval(updateClocks, 1000);
  })();

  // Feed 01: Live Topo Wave Canvas
  (() => {
    const c = document.getElementById('feed-wave');
    if (!c) return;
    const ctx = c.getContext('2d');
    let t = 0;
    function draw() {
      const w = c.clientWidth || 320;
      const h = c.clientHeight || 220;
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }
      t += 0.025;
      ctx.clearRect(0, 0, w, h);
      const fg = getVar('--color-fg') || '#e2e2e2';
      ctx.strokeStyle = fg;
      ctx.lineWidth = 1;
      for (let line = 0; line < 10; line++) {
        ctx.globalAlpha = 0.14 + (line / 10) * 0.45;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const y =
            h * 0.25 +
            line * (h * 0.06) +
            Math.sin(x * 0.022 + t + line * 0.45) * 16 +
            Math.cos(x * 0.011 - t * 0.7) * 8;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  })();

  // Feed 06: 3D Rotating Wireframe Globe (Budapest Pin)
  (() => {
    const c = document.getElementById('feed-globe');
    if (!c) return;
    const ctx = c.getContext('2d');
    let rot = 0;
    function draw() {
      const w = c.clientWidth || 300;
      const h = c.clientHeight || 220;
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }
      rot += 0.008;
      ctx.clearRect(0, 0, w, h);
      const fg = getVar('--color-fg') || '#e2e2e2';
      const r = Math.min(w, h) * 0.34;
      const cx = w / 2;
      const cy = h / 2 + 8;

      ctx.strokeStyle = fg;
      ctx.lineWidth = 0.9;
      ctx.globalAlpha = 0.32;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Latitudes
      for (let lat = -60; lat <= 60; lat += 30) {
        const rad = (lat * Math.PI) / 180;
        const ry = Math.sin(rad) * r;
        const rx = Math.cos(rad) * r;
        ctx.beginPath();
        ctx.ellipse(cx, cy + ry, rx, rx * 0.24, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Longitudes
      for (let lon = 0; lon < 6; lon++) {
        const ang = rot + (lon * Math.PI) / 6;
        const rx = Math.abs(Math.cos(ang)) * r;
        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.max(1, rx), r, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Budapest blinking beacon
      const bpX = cx + Math.sin(rot + 0.5) * r * 0.52;
      const bpY = cy - r * 0.48;
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#cc2222';
      ctx.beginPath();
      ctx.arc(bpX, bpY, 3.5, 0, Math.PI * 2);
      ctx.fill();
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  })();

  // Feed 08: Suzy Live Cam
  (() => {
    const btn = document.getElementById('feed-suzy-btn');
    const img = document.getElementById('feed-suzy-img');
    const idxEl = document.getElementById('feed-suzy-idx');
    let i = 0;
    btn?.addEventListener('click', () => {
      i = (i + 1) % SUZY_PHOTOS.length;
      if (img) img.src = SUZY_PHOTOS[i];
      if (idxEl) idxEl.textContent = `0${i + 1}/0${SUZY_PHOTOS.length}`;
    });
  })();

  // Feed 04: Capsule Button -> Inquiry
  document.getElementById('feed-capsule-btn')?.addEventListener('click', () => openInquiryModal());

  // =========================================================================
  // 13. FAQ ACCORDION
  // =========================================================================
  (() => {
    const rows = document.querySelectorAll('.faq-row');
    rows.forEach((row) => {
      const btn = row.querySelector('.faq-trigger');
      const plus = row.querySelector('.faq-plus');
      btn?.addEventListener('click', () => {
        const isOpen = row.classList.contains('open');
        rows.forEach((r) => {
          r.classList.remove('open');
          r.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
          const p = r.querySelector('.faq-plus');
          if (p) p.textContent = '+';
        });
        if (!isOpen) {
          row.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
          if (plus) plus.textContent = '−';
        }
      });
    });
  })();

  // =========================================================================
  // 14. CONTACT FINALE — DITHERED CRT FIGURE + AUDIO-SPECTRUM BARCODE CANVAS
  // =========================================================================
  (() => {
    const c = document.getElementById('crt-canvas');
    if (!c) return;
    const ctx = c.getContext('2d');
    const W = c.width;
    const H = c.height;
    let glitchAmt = 0;

    c.addEventListener('mouseenter', () => {
      glitchAmt = 1;
    });

    // 4x4 Bayer matrix for crisp monochrome stipple dithering
    const bayer = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5]
    ];

    function drawCRT(ts) {
      const time = ts * 0.001;
      glitchAmt *= 0.92;
      ctx.clearRect(0, 0, W, H);

      const fg = getVar('--color-fg') || '#e2e2e2';
      const bg = getVar('--color-bg') || '#000000';

      // Build monochrome silhouette offscreen
      const off = document.createElement('canvas');
      off.width = 130;
      off.height = 130;
      const o = off.getContext('2d');
      o.fillStyle = '#000';
      o.fillRect(0, 0, 130, 130);

      // Shoulders / torso
      const torsoGrad = o.createRadialGradient(65, 112, 8, 65, 118, 44);
      torsoGrad.addColorStop(0, '#ffffff');
      torsoGrad.addColorStop(0.6, '#777777');
      torsoGrad.addColorStop(1, '#000000');
      o.fillStyle = torsoGrad;
      o.beginPath();
      o.ellipse(65, 118, 38, 26, 0, Math.PI, Math.PI * 2);
      o.fill();

      // Neck / spine struts
      o.fillStyle = '#bbbbbb';
      o.fillRect(58, 82, 14, 16);
      o.fillStyle = '#222222';
      o.fillRect(61, 86, 8, 3);
      o.fillRect(61, 92, 8, 3);

      // Tilted Retro CRT Monitor Head
      o.save();
      o.translate(65, 52);
      o.rotate(-0.14 + Math.sin(time * 0.8) * 0.03);
      // Outer CRT casing
      const crtGrad = o.createLinearGradient(-32, -26, 32, 26);
      crtGrad.addColorStop(0, '#ffffff');
      crtGrad.addColorStop(0.55, '#aaaaaa');
      crtGrad.addColorStop(1, '#444444');
      o.fillStyle = crtGrad;
      o.beginPath();
      o.roundRect(-30, -24, 60, 48, 6);
      o.fill();

      // Dark inner CRT glass tube
      o.fillStyle = '#080808';
      o.beginPath();
      o.roundRect(-22, -17, 44, 34, 4);
      o.fill();

      // Subtle glowing terminal eyes/prompt inside CRT
      const blink = Math.sin(time * 3.5) > -0.8 ? 1 : 0.1;
      o.fillStyle = `rgba(255,255,255,${0.85 * blink})`;
      o.fillRect(-10, -2, 6, 4);
      o.fillRect(4, -2, 6, 4);
      o.restore();

      // Ordered Bayer Dither Render
      const imgData = o.getImageData(0, 0, 130, 130).data;
      const scale = W / 130;
      ctx.fillStyle = fg;
      for (let y = 0; y < 130; y++) {
        const sliceShift =
          glitchAmt > 0.05 && Math.sin(y * 0.7 + time * 40) > 0.75
            ? (Math.random() - 0.5) * 18 * glitchAmt
            : 0;
        for (let x = 0; x < 130; x++) {
          const lum = imgData[(y * 130 + x) * 4] / 255;
          const threshold = (bayer[y % 4][x % 4] + 0.5) / 16;
          if (lum > threshold) {
            ctx.fillRect(x * scale + sliceShift, y * scale, scale * 0.92, scale * 0.92);
          }
        }
      }
      // Subtle scanline carve
      ctx.fillStyle = bg;
      ctx.globalAlpha = 0.14;
      for (let y = 0; y < H; y += 6) {
        ctx.fillRect(0, y, W, 1);
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(drawCRT);
    }
    requestAnimationFrame(drawCRT);
  })();

  // Audio-Spectrum / Barcode Footer Baseline
  (() => {
    const c = document.getElementById('spectrum-canvas');
    if (!c) return;
    const ctx = c.getContext('2d');
    let t = 0;
    function draw() {
      const w = c.clientWidth || window.innerWidth;
      const h = c.clientHeight || 92;
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }
      t += state.spotifyPlaying ? 0.055 : 0.024;
      ctx.clearRect(0, 0, w, h);
      const fg = getVar('--color-fg') || '#e2e2e2';
      ctx.fillStyle = fg;

      const barW = 2;
      const gap = 3;
      const count = Math.floor(w / (barW + gap));
      const mxNorm = state.pointerX / Math.max(w, 1);

      for (let i = 0; i < count; i++) {
        const u = i / count;
        const distMouse = Math.abs(u - mxNorm);
        const mouseBoost = Math.max(0, 1 - distMouse * 5) * 28;
        const noise =
          Math.abs(Math.sin(i * 0.37 + t) * Math.cos(i * 0.13 - t * 0.6)) * 0.65 +
          Math.abs(Math.sin(i * 1.15 - t * 1.3)) * 0.35;
        const barH = Math.min(h - 4, 14 + noise * (h * 0.68) + mouseBoost);
        const x = i * (barW + gap);
        ctx.fillRect(x, h - barH, barW, barH);
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  })();

  // =========================================================================
  // 15. MODALS (CASE STUDY + DISCORD INQUIRY CONNECTED TO REAL WORKER)
  // =========================================================================
  const caseBackdrop = document.getElementById('case-backdrop');
  const caseModal = document.getElementById('case-modal');
  const caseBody = document.getElementById('case-modal-body');
  const caseTag = document.getElementById('case-modal-tag');

  function openCaseModal(item) {
    if (!caseModal || !caseBody) return;
    if (caseTag) caseTag.textContent = `ARCHIVE // ${item.num} — ${item.year}`;
    const tagsHtml = item.tags.map((t) => `<span>${t}</span>`).join('');
    let ctaHtml = '';
    if (item.cta) {
      if (item.cta.action === 'openInquiry') {
        ctaHtml = `<button type="button" class="dp-link" id="case-open-inq">${item.cta.label}</button>`;
      } else {
        ctaHtml = `<a class="dp-link" href="${item.cta.href}" ${item.cta.external ? 'target="_blank" rel="noopener"' : ''}>${item.cta.label}</a>`;
      }
    }
    caseBody.innerHTML = `
      <div>
        <h3 class="dp-title" style="font-size:2rem;">${item.title}</h3>
        <span class="dp-kicker">${item.sub[state.lang]}</span>
        <p class="dp-desc" style="margin-top:12px;">${item.desc[state.lang]}</p>
        <div class="dp-tags">${tagsHtml}</div>
        <div class="dp-links">${ctaHtml}</div>
      </div>
    `;
    document.getElementById('case-open-inq')?.addEventListener('click', () => {
      closeCaseModal();
      openInquiryModal();
    });
    caseBackdrop?.classList.add('open');
    caseModal.classList.add('open');
    caseModal.setAttribute('aria-hidden', 'false');
  }

  function closeCaseModal() {
    caseBackdrop?.classList.remove('open');
    caseModal?.classList.remove('open');
    caseModal?.setAttribute('aria-hidden', 'true');
  }
  document.getElementById('case-close')?.addEventListener('click', closeCaseModal);
  caseBackdrop?.addEventListener('click', closeCaseModal);

  // Inquiry Modal
  const inqBackdrop = document.getElementById('inquiry-backdrop');
  const inqModal = document.getElementById('inquiry-modal');

  function openInquiryModal() {
    closeMobileMenu();
    inqBackdrop?.classList.add('open');
    inqModal?.classList.add('open');
    inqModal?.setAttribute('aria-hidden', 'false');
  }

  function closeInquiryModal() {
    inqBackdrop?.classList.remove('open');
    inqModal?.classList.remove('open');
    inqModal?.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('nav-hire-btn')?.addEventListener('click', openInquiryModal);
  document.getElementById('mob-hire-btn')?.addEventListener('click', openInquiryModal);
  document.getElementById('contact-open-inquiry')?.addEventListener('click', openInquiryModal);
  document.getElementById('open-inquiry-cta')?.addEventListener('click', openInquiryModal);
  document.getElementById('inquiry-close')?.addEventListener('click', closeInquiryModal);
  inqBackdrop?.addEventListener('click', closeInquiryModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeInquiryModal();
      closeCaseModal();
      closeMobileMenu();
    }
  });

  // Copy email CTA
  document.getElementById('copy-email-cta')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('contact@jimbodev.hu');
      showToast(state.lang === 'en' ? 'EMAIL COPIED TO CLIPBOARD' : 'E-MAIL MÁSOLVA A VÁGÓLAPRA');
    } catch {
      window.location.href = 'mailto:contact@jimbodev.hu';
    }
  });

  // Discord Inquiry Form Logic
  (() => {
    const form = document.getElementById('inquiry-form');
    if (!form) return;

    const typeBtns = form.querySelectorAll('#inquiry-types .inq-chip');
    const timeBtns = form.querySelectorAll('#inquiry-timelines .inq-chip');
    const nameIn = document.getElementById('inquiry-name');
    const contactIn = document.getElementById('inquiry-contact');
    const noteIn = document.getElementById('inquiry-note');
    const hpIn = document.getElementById('inquiry-hp');
    const countEl = document.getElementById('inquiry-char-count');
    const statusEl = document.getElementById('inquiry-status');
    const submitBtn = document.getElementById('inquiry-submit-btn');
    const submitTxt = document.getElementById('inquiry-submit-text');
    const copyBtn = document.getElementById('inquiry-copy-btn');

    let selType = 'Weboldal / Portfólió';
    let selTypeEn = 'Website / Portfolio';
    let selTime = 'Minél hamarabb (1-2 hét)';
    let selTimeEn = 'ASAP (1-2 weeks)';

    typeBtns.forEach((b) =>
      b.addEventListener('click', () => {
        typeBtns.forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        selType = b.dataset.type || b.textContent.trim();
        selTypeEn = b.dataset.typeEn || selType;
      })
    );
    timeBtns.forEach((b) =>
      b.addEventListener('click', () => {
        timeBtns.forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        selTime = b.dataset.time || b.textContent.trim();
        selTimeEn = b.dataset.timeEn || selTime;
      })
    );

    noteIn?.addEventListener('input', () => {
      if (countEl) countEl.textContent = `${noteIn.value.length} / 500`;
    });

    function setStatus(msg) {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.classList.add('show');
    }

    copyBtn?.addEventListener('click', async () => {
      const isEn = state.lang === 'en';
      const txt = [
        isEn ? 'Project Inquiry — Jimbo Dev' : 'Projekt Ajánlatkérés — Jimbo Dev',
        `• Name: ${nameIn.value.trim() || '-'}`,
        `• Contact: ${contactIn.value.trim() || '-'}`,
        `• Type: ${isEn ? selTypeEn : selType}`,
        `• Timeline: ${isEn ? selTimeEn : selTime}`,
        `• Details: ${noteIn.value.trim() || '-'}`
      ].join('\n');
      try {
        await navigator.clipboard.writeText(txt);
        showToast(isEn ? 'BRIEF COPIED' : 'ÖSSZEGZÉS MÁSOLVA');
      } catch {
        setStatus(isEn ? 'Copy failed.' : 'Nem sikerült a másolás.');
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const isEn = state.lang === 'en';
      if (hpIn && hpIn.value.trim() !== '') {
        setStatus(isEn ? 'Sent!' : 'Elküldve!');
        return;
      }
      const name = nameIn.value.trim();
      const contact = contactIn.value.trim();
      const note = noteIn.value.trim();
      if (!name || !contact) {
        setStatus(
          isEn
            ? 'Please enter your name and contact (Discord or Email).'
            : 'Kérlek add meg a nevedet és az elérhetőségedet (Discord vagy E-mail).'
        );
        return;
      }

      const LAST_KEY = 'jimbo_last_discord_inquiry';
      const last = parseInt(localStorage.getItem(LAST_KEY) || '0', 10);
      if (Date.now() - last < 45000) {
        const rem = Math.ceil((45000 - (Date.now() - last)) / 1000);
        setStatus(isEn ? `Please wait ${rem}s.` : `Kérlek várj még ${rem} másodpercet.`);
        return;
      }

      submitBtn.disabled = true;
      const orig = submitTxt.textContent;
      submitTxt.textContent = isEn ? 'DISPATCHING...' : 'KÜLDÉS...';

      const payload = {
        username: 'JimboDev Értesítő',
        avatar_url: 'https://jimbodev.hu/img/favicon.png',
        embeds: [
          {
            title: '📩 Új megkeresés (demo oldal)!',
            description: 'Új ajánlatkérés érkezett a **jimbodev.hu/demo** felületről.',
            color: 0xe2e2e2,
            fields: [
              { name: '👤 Név', value: `**${name}**`, inline: true },
              { name: '💬 Elérhetőség', value: `\`${contact}\``, inline: true },
              { name: '🛠️ Típus', value: isEn ? selTypeEn : selType, inline: true },
              { name: '⏱️ Időkeret', value: isEn ? selTimeEn : selTime, inline: true },
              { name: '📝 Részletek', value: note || '_Nincs megadva._', inline: false }
            ],
            timestamp: new Date().toISOString()
          }
        ]
      };

      try {
        const res = await fetch(DISCORD_WORKER, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        localStorage.setItem(LAST_KEY, String(Date.now()));
        setStatus(
          isEn
            ? '✅ Dispatched to Discord! I will get back to you within 24h.'
            : '✅ Megérkezett a Discord szerveremre! 24 órán belül jelentkezem.'
        );
        nameIn.value = '';
        contactIn.value = '';
        noteIn.value = '';
        if (countEl) countEl.textContent = '0 / 500';
      } catch {
        setStatus(
          isEn
            ? '❌ Failed to dispatch. Please email contact@jimbodev.hu directly.'
            : '❌ Sikertelen küldés. Írj közvetlenül a contact@jimbodev.hu címre!'
        );
      } finally {
        submitBtn.disabled = false;
        submitTxt.textContent = orig;
      }
    });
  })();

  // Initialize default language
  applyLang('hu');
})();
