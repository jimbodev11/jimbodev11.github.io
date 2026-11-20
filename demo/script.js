/* ==========================================================================
   JIMBO DEV // ARCHITECTURAL EDITORIAL PORTFOLIO (2026)
   Pure Vanilla JS — Zero Dependencies — 60fps Craft
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. I18N DICTIONARY (HU / EN)
  // --------------------------------------------------------------------------
  const I18N = {
    hu: {
      status_available: 'ELÉRHETŐ',
      nav_work: 'Munkák',
      nav_lab: 'Lab',
      nav_about: 'Rólam',
      nav_contact: 'Kapcsolat',
      hero_role: 'KREATÍV FEJLESZTŐ & UI/UX MÉRNÖK',
      hero_l1: 'ÉPÍTEK',
      hero_l2: 'tapintható',
      hero_l3: 'WEBES <span class="accent-dot">·</span> FELÜLETEKET',
      hero_desc: 'Jimbo vagyok — fejlesztő és dizájner Budapestről. Felesleges sallangok helyett gyors, karakteres weboldalakat, egyedi felületeket és működő rendszereket készítek nulláról.',
      metric_focus_lbl: 'FÓKUSZ',
      metric_focus_val: 'Frontend, UI/UX, FiveM & Edge',
      metric_stack_lbl: 'STÍLUS',
      metric_stack_val: 'Vanilla JS, 60fps, Zero Bloat',
      hero_cta_work: 'Válogatott munkák',
      hero_cta_contact: 'Projekt indítása',
      work_tag: 'VÁLOGATOTT MUNKÁK',
      work_note: 'Kattints bármelyik sorra a részletes esettanulmányért.',
      col_project: 'PROJEKT',
      col_role: 'SZEREP',
      col_year: 'ÉV',
      p1_sub: 'Gasztronómiai webes platform',
      p1_role: 'Full-Stack · Vizsgaremek',
      p2_sub: 'Egyedi FiveM szerepjáték szerver & store',
      p2_role: 'Lua · UI · Webshop',
      p3_sub: 'Portfólió, Cloudflare Workers & Discord Bot',
      p3_role: 'Creative Dev · Edge API',
      open_case_study: 'Esettanulmány megnyitása',
      lab_tag: 'INTERAKTÍV KÍSÉRLET // LAB',
      lab_note: 'Húzd az egeret a vászon felett — valós idejű 2D grafikai motor, külső könyvtár nélkül.',
      lab_source: 'FORRÁS',
      lab_src_field: 'Hullámmező',
      lab_renderer: 'RENDER MÓD',
      lab_density: 'RÁCS SŰRŰSÉG',
      lab_speed: 'MOZGÁS SEBESSÉG',
      lab_copy: 'ASCII Képkocka Másolása',
      lab_caption: 'Valós idejű képpont-fényesség kvantálás karakter- és raszterrácsra, egér-interakciós mezőtorzítással.',
      about_tag: 'RÓLAM & TECHNOLÓGIA',
      about_note: 'Kód, tipográfia és precíz mérnöki kivitelezés.',
      about_heading: 'Olyan felületeket tervezek, amiknek <span class="serif-italic">súlya és karaktere</span> van.',
      about_body: 'Nem hiszek a sablonos, tucat-kinézetű weboldalakban. Legyen szó portfólióról, webalkalmazásról vagy FiveM játékszerver UI-ról, minden részletnél az a célom, hogy villámgyorsan fusson, reszponzív legyen, és azonnal megjegyezhető vizuális élményt adjon.',
      princ_1_t: 'Zéró felesleg',
      princ_1_d: 'Tiszta, gyors kliensoldali kód felesleges keretrendszerek és akadozó animációk nélkül.',
      princ_2_t: 'Célzott mozgás',
      princ_2_d: 'A mikro-interakciók a felhasználói élményt szolgálják, nem akadályozzák a böngészést vagy a görgetést.',
      princ_3_t: 'Teljes körű kivitelezés',
      princ_3_d: 'A UI/UX ötlettől a Cloudflare Workers backendig és a Discord integrációkig mindent egy kézben tartok.',
      stack_title: 'TECHNIKAI INDEX',
      cat_fe: 'FRONTEND & UI',
      cat_be: 'BACKEND & EDGE',
      cat_game: 'GAME & TOOLING',
      cat_loc: 'LOKÁCIÓ',
      loc_val: 'Budapest, Magyarország (CET / UTC+1)',
      suzy_role: 'Chief Morale Officer',
      contact_tag: 'KAPCSOLATFELVÉTEL',
      contact_note: 'Válaszidő általában 24 órán belül.',
      contact_heading: 'INDÍTSUNK EGY <span class="serif-italic">közös</span> PROJEKTET.',
      contact_copy: 'Van egy weboldal, webalkalmazás vagy egyedi FiveM felület ötleted? Küldj üzenetet közvetlenül a Discord rendszerembe az űrlapon, vagy keress az alábbi csatornákon.',
      btn_copy_short: 'MÁSOLÁS',
      form_type_lbl: '01 / PROJEKT TÍPUSA',
      opt_web: 'Weboldal',
      opt_app: 'Webapp / SaaS',
      opt_fivem: 'FiveM / UI',
      opt_ui: 'UI/UX Dizájn',
      form_time_lbl: '02 / IDŐZÍTÉS',
      time_asap: '1–2 hét (ASAP)',
      time_month: '1 hónapon belül',
      time_flex: 'Rugalmas',
      form_name_lbl: '03 / NEVED *',
      form_contact_lbl: '04 / ELÉRHETŐSÉG *',
      form_note_lbl: '05 / RÖVID LEÍRÁS (OPCIONÁLIS)',
      ph_name: 'Neved / Beceneved',
      ph_contact: 'Discord vagy E-mail',
      ph_note: 'Mesélj pár sorban a projektről, stílusról vagy célokról...',
      btn_send_discord: 'Küldés Discordra',
      btn_copy_brief: 'Összegzés másolása',
      footer_cmd: 'NYOMJ ⌘K-T A GYORSMENÜHÖZ',
      back_top: 'VISSZA A TETEJÉRE ↑'
    },
    en: {
      status_available: 'AVAILABLE',
      nav_work: 'Work',
      nav_lab: 'Lab',
      nav_about: 'About',
      nav_contact: 'Contact',
      hero_role: 'CREATIVE DEVELOPER & INTERFACE ENGINEER',
      hero_l1: 'CRAFTING',
      hero_l2: 'tactile',
      hero_l3: 'DIGITAL <span class="accent-dot">·</span> INTERFACES',
      hero_desc: 'I am Jimbo — a developer and designer from Budapest. Instead of bloated templates, I build fast, distinctive websites, custom UI systems, and end-to-end software from scratch.',
      metric_focus_lbl: 'FOCUS',
      metric_focus_val: 'Frontend, UI/UX, FiveM & Edge',
      metric_stack_lbl: 'ETHOS',
      metric_stack_val: 'Vanilla JS, 60fps, Zero Bloat',
      hero_cta_work: 'Selected work',
      hero_cta_contact: 'Start a project',
      work_tag: 'SELECTED WORKS',
      work_note: 'Click any row to inspect the full case study.',
      col_project: 'PROJECT',
      col_role: 'ROLE',
      col_year: 'YEAR',
      p1_sub: 'Gastronomic web platform',
      p1_role: 'Full-Stack · Capstone',
      p2_sub: 'Custom FiveM roleplay server & webshop',
      p2_role: 'Lua · UI · Storefront',
      p3_sub: 'Portfolio, Cloudflare Workers & Discord Bot',
      p3_role: 'Creative Dev · Edge API',
      open_case_study: 'Open case study',
      lab_tag: 'CREATIVE CODING // LAB',
      lab_note: 'Move your pointer over the canvas — real-time 2D graphics engine, zero libraries.',
      lab_source: 'SOURCE',
      lab_src_field: 'Wave Field',
      lab_renderer: 'RENDER MODE',
      lab_density: 'GRID DENSITY',
      lab_speed: 'MOTION SPEED',
      lab_copy: 'Copy ASCII Frame',
      lab_caption: 'Real-time pixel luminance quantization into character and halftone grids with pointer field distortion.',
      about_tag: 'ABOUT & TECHNOLOGY',
      about_note: 'Code, typography, and deliberate engineering.',
      about_heading: 'I design interfaces with <span class="serif-italic">weight and character</span>.',
      about_body: 'I do not believe in generic, cookie-cutter websites. Whether it is a personal portfolio, a web app, or a custom FiveM server UI, my goal is sub-second speed, crisp responsiveness, and a visual identity people remember.',
      princ_1_t: 'Zero bloat',
      princ_1_d: 'Lean, fast client-side engineering without heavy frameworks or sluggish scroll-jacking.',
      princ_2_t: 'Purposeful motion',
      princ_2_d: 'Micro-interactions clarify state and elevate feel without ever fighting native browser ergonomics.',
      princ_3_t: 'End-to-end ownership',
      princ_3_d: 'From typography and layout systems to Cloudflare Workers proxies and Discord bot automation.',
      stack_title: 'TECHNICAL INDEX',
      cat_fe: 'FRONTEND & UI',
      cat_be: 'BACKEND & EDGE',
      cat_game: 'GAME & TOOLING',
      cat_loc: 'LOCATION',
      loc_val: 'Budapest, Hungary (CET / UTC+1)',
      suzy_role: 'Chief Morale Officer',
      contact_tag: 'GET IN TOUCH',
      contact_note: 'Typical response time within 24 hours.',
      contact_heading: 'START A <span class="serif-italic">direct</span> CONVERSATION.',
      contact_copy: 'Have a website, web application, or custom FiveM interface in mind? Dispatch a brief straight to my Discord system below, or reach out directly.',
      btn_copy_short: 'COPY',
      form_type_lbl: '01 / PROJECT TYPE',
      opt_web: 'Website',
      opt_app: 'Web App / SaaS',
      opt_fivem: 'FiveM / UI',
      opt_ui: 'UI/UX Design',
      form_time_lbl: '02 / TIMELINE',
      time_asap: '1–2 weeks (ASAP)',
      time_month: 'Within 1 month',
      time_flex: 'Flexible',
      form_name_lbl: '03 / YOUR NAME *',
      form_contact_lbl: '04 / CONTACT *',
      form_note_lbl: '05 / BRIEF DETAILS (OPTIONAL)',
      ph_name: 'Your name or handle',
      ph_contact: 'Discord tag or Email',
      ph_note: 'Tell me briefly about the project, vibe, or goals...',
      btn_send_discord: 'Send to Discord',
      btn_copy_brief: 'Copy summary',
      footer_cmd: 'PRESS ⌘K FOR COMMAND PALETTE',
      back_top: 'BACK TO TOP ↑'
    }
  };

  // --------------------------------------------------------------------------
  // 2. REAL PROJECTS DATA
  // --------------------------------------------------------------------------
  const PROJECTS = {
    gasztrotukor: {
      index: '01',
      file: 'gasztrotukor.hu',
      title: 'Gasztrotükör',
      year: '2025',
      status: { hu: 'ELKÉSZÜLT', en: 'SHIPPED' },
      role: { hu: 'Full-Stack & UI', en: 'Full-Stack & UI' },
      stack: ['HTML5', 'CSS3', 'JavaScript', 'SQL', 'UI/UX'],
      summary: {
        hu: 'Iskolai vizsgaremekként elkészített teljes körű gasztronómiai webes platform recept- és étteremkezeléssel.',
        en: 'Full-stack gastronomic web platform built as a graduation capstone project with structured editorial layouts.'
      },
      challenge: {
        hu: 'Egy átlátható, gyors és mobilbarát gasztronómiai felület megalkotása szigorú vizsgakövetelmények és teljes dokumentáció mellett.',
        en: 'Designing and engineering a fast, mobile-first culinary platform complete with technical documentation and database integration.'
      },
      architecture: {
        hu: 'Moduláris frontend felépítés, tiszta adatbázis-séma, reszponzív komponensrendszer és részletes műszaki dokumentáció.',
        en: 'Modular frontend architecture, normalized relational schema, responsive layouts, and comprehensive specification PDF.'
      },
      highlights: {
        hu: [
          'Teljes körű reszponzív megjelenés mobilra és asztali gépre',
          'Strukturált adatkezelés és kereshető tartalmi modulok',
          'Részletes PDF vizsgadokumentáció a teljes rendszerről'
        ],
        en: [
          'Fully responsive interface across mobile and desktop viewports',
          'Structured data layer with searchable culinary modules',
          'Complete architectural PDF documentation'
        ]
      },
      specimen: `// gasztrotukor.hu — architecture
const platform = {
  domain: "gastronomy",
  type: "capstone_exam_project",
  views: ["recipes", "venues", "reviews"],
  responsive: true
};`,
      links: [
        { label: { hu: 'Vizsgaremek PDF ↗', en: 'Read Spec PDF ↗' }, href: '../src/GasztroT%C3%BCk%C3%B6r%20vizsgaremek.pdf', primary: true }
      ]
    },
    nocturne: {
      index: '02',
      file: 'nocturnerp.lua',
      title: 'Nocturne RP',
      year: '2025',
      status: { hu: 'SZÜNETEL', en: 'PAUSED' },
      role: { hu: 'FiveM & Webshop', en: 'FiveM & Storefront' },
      stack: ['Lua', 'FiveM', 'JavaScript', 'HTML/CSS', 'UI Design'],
      summary: {
        hu: 'Egyedi FiveM Roleplay szerver projekt saját NUI felületekkel és dedikált közösségi webshoppal.',
        en: 'Custom FiveM Roleplay server ecosystem featuring bespoke in-game NUI interfaces and a dedicated community webshop.'
      },
      challenge: {
        hu: 'A legtöbb FiveM szerver sablonos, lassú felületeket használ. A cél egy egységes, sötét tónusú, nagy teljesítményű vizuális világ volt.',
        en: 'Most roleplay servers rely on fragmented, sluggish UI kits. The goal was a cohesive, low-latency visual identity from web to in-game.'
      },
      architecture: {
        hu: 'Optimalizált Lua kliens/szerver szkriptek, eseményvezérelt NUI hidak és önálló kliensoldali webshop felület.',
        en: 'Optimized Lua client/server scripts, event-driven NUI bridges, and a standalone storefront web app.'
      },
      highlights: {
        hu: [
          'Egyedi tervezésű Nocturne Store webes felület',
          'Alacsony erőforrás-igényű Lua és NUI szkriptek',
          'Egységes arculat a weboldal és a játékszerver között'
        ],
        en: [
          'Custom-designed Nocturne Store storefront',
          'Low-overhead Lua and NUI gameplay interfaces',
          'Unified visual language across web and in-game HUDs'
        ]
      },
      specimen: `-- nocturnerp.lua — NUI bridge
RegisterNUICallback("checkout", function(data, cb)
  TriggerServerEvent("nocturne:syncOrder", data.id)
  cb({ ok = true, latency = "4ms" })
end)`,
      links: [
        { label: { hu: 'Nocturne Store ↗', en: 'Open Nocturne Store ↗' }, href: '../nocturnedev/', primary: true }
      ]
    },
    jimbodev: {
      index: '03',
      file: 'jimbodev.hu',
      title: 'Jimbo Dev Systems',
      year: '2026',
      status: { hu: 'AKTÍV', en: 'LIVE' },
      role: { hu: 'Creative Dev & Edge', en: 'Creative Dev & Edge' },
      stack: ['Vanilla JS', 'Cloudflare Workers', 'Discord.py', 'Canvas 2D'],
      summary: {
        hu: 'Saját portfólió ökoszisztéma rejtett Cloudflare Worker proxykkal, élő Spotify állapottal és interaktív Discord ajánlatkérő bottal.',
        en: 'Personal portfolio ecosystem powered by Cloudflare Worker edge proxies, live Spotify telemetry, and an interactive Discord inquiry bot.'
      },
      challenge: {
        hu: 'Statikus GitHub Pages oldalról biztonságos backend integrációk futtatása API kulcsok és webhook URL-ek kiszivárgása nélkül.',
        en: 'Running secure backend integrations from a static GitHub Pages deployment without exposing webhook URLs or API secrets.'
      },
      architecture: {
        hu: 'Cloudflare Workers edge végpontok CORS védelemmel, Google Cloud VM-en futó Python discord.py bottal és interaktív elfogadó/elutasító gombokkal.',
        en: 'CORS-protected Cloudflare Workers forwarding payloads to a Google Cloud VM Python discord.py bot with persistent action buttons.'
      },
      highlights: {
        hu: [
          'Webhook elrejtés dedikált Cloudflare Worker proxyval',
          'Interaktív ✅ Megválaszolva / ❌ Elutasítva gombok Discordon',
          'Nulla build-step, 60fps natív Canvas grafika és gyors betöltés'
        ],
        en: [
          'Webhook secrecy via dedicated Cloudflare Worker proxy',
          'Interactive persistent action buttons in Discord channels',
          'Zero build pipeline, 60fps native Canvas visuals'
        ]
      },
      specimen: `// worker.js — Discord Edge Proxy
export default {
  async fetch(req, env) {
    return fetch(env.DISCORD_WEBHOOK, {
      method: "POST", body: await req.text()
    });
  }
};`,
      links: [
        { label: { hu: 'GitHub Profil ↗', en: 'GitHub Profile ↗' }, href: 'https://github.com/jimbodev11', primary: true },
        { label: { hu: 'Főoldal ↗', en: 'Main Site ↗' }, href: '../', primary: false }
      ]
    }
  };

  // --------------------------------------------------------------------------
  // 3. STATE & HELPERS
  // --------------------------------------------------------------------------
  let currentLang = localStorage.getItem('jimbo_demo_lang') || 'hu';
  let currentTheme = localStorage.getItem('jimbo_demo_theme') || 'obsidian';
  let activeProjectKey = 'gasztrotukor';
  let toastTimer = null;

  const toastEl = document.getElementById('toast');
  function showToast(msg) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function applyTheme(theme) {
    currentTheme = theme === 'paper' ? 'paper' : 'obsidian';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('jimbo_demo_theme', currentTheme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', currentTheme === 'paper' ? '#f4f1ea' : '#0a0a09');
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
      themeBtn.textContent = currentTheme === 'obsidian' ? 'PAPER' : 'DARK';
    }
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'hu';
    document.documentElement.lang = currentLang;
    localStorage.setItem('jimbo_demo_lang', currentLang);
    const dict = I18N[currentLang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    const langBtn = document.getElementById('lang-btn');
    if (langBtn) langBtn.textContent = currentLang === 'hu' ? 'EN' : 'HU';

    renderWorkPreview(activeProjectKey);
    if (caseDrawer.classList.contains('open')) {
      renderCaseDrawer(activeProjectKey);
    }
  }

  // --------------------------------------------------------------------------
  // 4. CLOCK, SCROLL PROGRESS, SCROLLSPY & MOBILE MENU
  // --------------------------------------------------------------------------
  const clockEl = document.getElementById('bp-clock');
  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Date();
      clockEl.textContent = new Intl.DateTimeFormat('hu-HU', {
        timeZone: 'Europe/Budapest',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(now);
    } catch {
      clockEl.textContent = new Date().toTimeString().slice(0, 8);
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  const progressEl = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const observedSections = ['work', 'lab', 'about', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    if (progressEl) progressEl.style.width = `${pct.toFixed(2)}%`;

    let activeId = '';
    const offset = window.innerHeight * 0.35;
    for (const sec of observedSections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > 100) {
        activeId = sec.id;
      }
    }
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('data-section') === activeId);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  function setMobileMenu(open) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.classList.toggle('open', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
  }
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      setMobileMenu(!mobileDrawer.classList.contains('open'));
    });
  }
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  // --------------------------------------------------------------------------
  // 5. WHISPER-QUIET AMBIENT ARCHITECTURAL DOT FIELD
  // --------------------------------------------------------------------------
  (() => {
    const canvas = document.getElementById('ambient-grid');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1;
    let mouse = { x: -9999, y: -9999, vx: 0, vy: 0 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    window.addEventListener('mousemove', e => {
      mouse.vx = e.clientX - mouse.x;
      mouse.vy = e.clientY - mouse.y;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    const spacing = 48;
    let t = 0;

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const styles = getComputedStyle(document.documentElement);
      const dotColor = styles.getPropertyValue('--canvas-dot').trim() || 'rgba(242,239,233,0.2)';
      const accent = styles.getPropertyValue('--accent').trim() || '#e85d2a';

      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;
      const scrollShift = (window.scrollY * 0.12) % spacing;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = c * spacing;
          const by = r * spacing - scrollShift;
          const dx = bx - mouse.x;
          const dy = by - mouse.y;
          const dist = Math.hypot(dx, dy);
          const radius = 150;

          let ox = 0;
          let oy = Math.sin(c * 0.35 + t) * 2.2;
          let near = 0;

          if (dist < radius && dist > 0.001) {
            near = 1 - dist / radius;
            const push = near * near * 14;
            ox += (dx / dist) * push;
            oy += (dy / dist) * push;
          }

          ctx.fillStyle = near > 0.45 ? accent : dotColor;
          ctx.globalAlpha = near > 0.45 ? 0.55 : 0.6;
          ctx.fillRect(bx + ox - 0.75, by + oy - 0.75, 1.5, 1.5);
        }
      }
      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        t += 0.012;
        requestAnimationFrame(draw);
      }
    }
    draw();
  })();

  // --------------------------------------------------------------------------
  // 6. SELECTED WORKS PREVIEW & CASE STUDY SLIDE-OVER DRAWER
  // --------------------------------------------------------------------------
  const workRows = Array.from(document.querySelectorAll('.work-row'));
  const previewFile = document.getElementById('preview-file');
  const previewStatus = document.getElementById('preview-status');
  const previewVisual = document.getElementById('preview-visual');
  const previewSummary = document.getElementById('preview-summary');
  const previewTags = document.getElementById('preview-tags');
  const previewOpenBtn = document.getElementById('preview-open-btn');

  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const caseDrawer = document.getElementById('case-drawer');
  const drawerIndex = document.getElementById('drawer-index');
  const drawerBody = document.getElementById('drawer-body');
  const drawerCloseBtn = document.getElementById('drawer-close');

  function renderWorkPreview(key) {
    const p = PROJECTS[key];
    if (!p) return;
    activeProjectKey = key;

    workRows.forEach(r => r.classList.toggle('active', r.getAttribute('data-project') === key));

    if (previewFile) previewFile.textContent = p.file;
    if (previewStatus) previewStatus.textContent = p.status[currentLang];
    if (previewSummary) previewSummary.textContent = p.summary[currentLang];
    if (previewVisual) {
      previewVisual.innerHTML = `
        <pre class="specimen-code">${escapeHtml(p.specimen)}</pre>
        <span class="specimen-title-ghost">${escapeHtml(p.index)}</span>
      `;
    }
    if (previewTags) {
      previewTags.innerHTML = p.stack.map(s => `<span>${escapeHtml(s)}</span>`).join('');
    }
  }

  function renderCaseDrawer(key) {
    const p = PROJECTS[key];
    if (!p || !drawerBody) return;
    if (drawerIndex) drawerIndex.textContent = `CASE // ${p.index} — ${p.file.toUpperCase()}`;

    const isEn = currentLang === 'en';
    const linksHtml = p.links.map(l => `
      <a href="${l.href}" target="_blank" rel="noopener noreferrer" class="${l.primary ? 'btn-primary' : 'btn-ghost'}">
        ${escapeHtml(l.label[currentLang])}
      </a>
    `).join('');

    drawerBody.innerHTML = `
      <h2 class="drawer-title" id="drawer-title">${escapeHtml(p.title)}</h2>
      <div class="drawer-meta-grid">
        <div class="drawer-meta-item">
          <span>${isEn ? 'YEAR' : 'ÉV'}</span>
          <strong>${escapeHtml(p.year)}</strong>
        </div>
        <div class="drawer-meta-item">
          <span>${isEn ? 'ROLE' : 'SZEREP'}</span>
          <strong>${escapeHtml(p.role[currentLang])}</strong>
        </div>
        <div class="drawer-meta-item">
          <span>${isEn ? 'STATUS' : 'ÁLLAPOT'}</span>
          <strong>${escapeHtml(p.status[currentLang])}</strong>
        </div>
      </div>
      <div class="drawer-section">
        <h4>${isEn ? '01 / OVERVIEW' : '01 / ÁTTEKINTÉS'}</h4>
        <p>${escapeHtml(p.summary[currentLang])}</p>
      </div>
      <div class="drawer-section">
        <h4>${isEn ? '02 / CHALLENGE' : '02 / KIHÍVÁS'}</h4>
        <p>${escapeHtml(p.challenge[currentLang])}</p>
      </div>
      <div class="drawer-section">
        <h4>${isEn ? '03 / ARCHITECTURE' : '03 / ARCHITEKTÚRA'}</h4>
        <p>${escapeHtml(p.architecture[currentLang])}</p>
      </div>
      <div class="drawer-section">
        <h4>${isEn ? '04 / KEY HIGHLIGHTS' : '04 / FŐBB ELEMEK'}</h4>
        <ul class="drawer-highlights">
          ${p.highlights[currentLang].map(h => `<li>${escapeHtml(h)}</li>`).join('')}
        </ul>
      </div>
      <div class="preview-tags">
        ${p.stack.map(s => `<span>${escapeHtml(s)}</span>`).join('')}
      </div>
      <div class="drawer-links">${linksHtml}</div>
    `;
  }

  function openCaseDrawer(key) {
    renderWorkPreview(key);
    renderCaseDrawer(key);
    drawerBackdrop.classList.add('open');
    drawerBackdrop.setAttribute('aria-hidden', 'false');
    caseDrawer.classList.add('open');
    caseDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCaseDrawer() {
    drawerBackdrop.classList.remove('open');
    drawerBackdrop.setAttribute('aria-hidden', 'true');
    caseDrawer.classList.remove('open');
    caseDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  workRows.forEach(row => {
    const key = row.getAttribute('data-project');
    row.addEventListener('mouseenter', () => renderWorkPreview(key));
    row.addEventListener('focus', () => renderWorkPreview(key));
    row.addEventListener('click', () => openCaseDrawer(key));
  });

  if (previewOpenBtn) {
    previewOpenBtn.addEventListener('click', () => openCaseDrawer(activeProjectKey));
  }
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeCaseDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeCaseDrawer);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --------------------------------------------------------------------------
  // 7. CREATIVE CODING LAB — REAL-TIME ASCII / HALFTONE / CONTOUR ENGINE
  // --------------------------------------------------------------------------
  (() => {
    const canvas = document.getElementById('lab-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const readoutEl = document.getElementById('lab-readout');
    const coordsEl = document.getElementById('lab-coords');
    const densityInput = document.getElementById('lab-density');
    const densityVal = document.getElementById('lab-density-val');
    const speedInput = document.getElementById('lab-speed');
    const speedVal = document.getElementById('lab-speed-val');
    const copyBtn = document.getElementById('lab-copy-btn');

    let source = 'field'; // 'field' | 'suzy'
    let mode = 'ascii';   // 'ascii' | 'halftone' | 'contour'
    let cellSize = 10;
    let speed = 1.0;
    let time = 0;
    let pointer = { x: 0.5, y: 0.5, active: false };
    let lastAsciiFrame = '';

    // Offscreen image sampler for Suzy.jpg
    const sampleCanvas = document.createElement('canvas');
    const sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });
    let suzyPixels = null;
    let suzyW = 0, suzyH = 0;
    const suzyImg = new Image();
    suzyImg.src = '../img/suzy.jpg';
    suzyImg.onload = () => {
      suzyW = 160;
      suzyH = 120;
      sampleCanvas.width = suzyW;
      sampleCanvas.height = suzyH;
      sampleCtx.drawImage(suzyImg, 0, 0, suzyW, suzyH);
      try {
        suzyPixels = sampleCtx.getImageData(0, 0, suzyW, suzyH).data;
      } catch {
        suzyPixels = null;
      }
    };

    let cw = 0, ch = 0, dpr = 1;
    function resizeLab() {
      const rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(200, Math.floor(rect.width));
      ch = Math.max(200, Math.floor(rect.height));
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeLab();
    window.addEventListener('resize', resizeLab, { passive: true });

    canvas.addEventListener('mousemove', e => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / rect.width;
      pointer.y = (e.clientY - rect.top) / rect.height;
      pointer.active = true;
      if (coordsEl) {
        coordsEl.textContent = `X: ${pointer.x.toFixed(2)} Y: ${pointer.y.toFixed(2)}`;
      }
    }, { passive: true });

    canvas.addEventListener('mouseleave', () => {
      pointer.active = false;
    });

    // Segmented controls
    document.querySelectorAll('#lab-source-group .seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#lab-source-group .seg-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        source = btn.getAttribute('data-source');
        updateReadout();
      });
    });

    document.querySelectorAll('#lab-mode-group .seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#lab-mode-group .seg-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        mode = btn.getAttribute('data-mode');
        updateReadout();
      });
    });

    if (densityInput) {
      densityInput.addEventListener('input', () => {
        cellSize = parseInt(densityInput.value, 10);
        if (densityVal) densityVal.textContent = `${cellSize}px`;
        updateReadout();
      });
    }

    if (speedInput) {
      speedInput.addEventListener('input', () => {
        speed = parseFloat(speedInput.value);
        if (speedVal) speedVal.textContent = `${speed.toFixed(1)}×`;
      });
    }

    function updateReadout() {
      if (readoutEl) {
        readoutEl.textContent = `SRC: ${source.toUpperCase()} // MODE: ${mode.toUpperCase()} // CELL: ${cellSize}PX`;
      }
    }
    updateReadout();

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        if (!lastAsciiFrame) return;
        try {
          await navigator.clipboard.writeText(lastAsciiFrame);
          showToast(currentLang === 'en' ? 'ASCII frame copied to clipboard' : 'ASCII képkocka vágólapra másolva');
        } catch {
          showToast(currentLang === 'en' ? 'Copy failed' : 'Másolás sikertelen');
        }
      });
    }

    const ramp = ' .:-=+*#%@';

    function sampleLuminance(nx, ny) {
      const dx = nx - pointer.x;
      const dy = ny - pointer.y;
      const dist = Math.hypot(dx, dy);
      const ripple = pointer.active ? Math.sin(dist * 24 - time * 4) * Math.max(0, 1 - dist * 2.4) * 0.35 : 0;

      if (source === 'suzy' && suzyPixels) {
        const sx = Math.min(suzyW - 1, Math.max(0, Math.floor((nx + ripple * 0.08) * suzyW)));
        const sy = Math.min(suzyH - 1, Math.max(0, Math.floor((ny + ripple * 0.08) * suzyH)));
        const idx = (sy * suzyW + sx) * 4;
        const r = suzyPixels[idx];
        const g = suzyPixels[idx + 1];
        const b = suzyPixels[idx + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        return Math.min(1, Math.max(0, lum + ripple * 0.25));
      }

      // Procedural topographic wave interference field
      const v1 = Math.sin(nx * 7.5 + time * 1.1) * Math.cos(ny * 6.0 - time * 0.8);
      const v2 = Math.sin((nx * 4.5 - ny * 5.2) + time * 0.7);
      const v3 = Math.cos(Math.hypot(nx - 0.5, ny - 0.5) * 11 - time * 1.4);
      const combined = (v1 + v2 + v3) / 3;
      return Math.min(1, Math.max(0, (combined + 1) * 0.5 + ripple));
    }

    let isVisible = true;
    const io = new IntersectionObserver(entries => {
      isVisible = entries[0].isIntersecting;
    }, { threshold: 0.05 });
    io.observe(canvas);

    function renderLab() {
      if (isVisible) {
        const styles = getComputedStyle(document.documentElement);
        const bg = styles.getPropertyValue('--bg').trim() || '#0a0a09';
        const ink = styles.getPropertyValue('--ink').trim() || '#f2efe9';
        const accent = styles.getPropertyValue('--accent').trim() || '#e85d2a';

        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, cw, ch);

        const cols = Math.floor(cw / cellSize);
        const rows = Math.floor(ch / cellSize);
        const asciiLines = [];

        if (mode === 'ascii') {
          ctx.font = `500 ${Math.max(8, cellSize)}px "JetBrains Mono", monospace`;
          ctx.textBaseline = 'top';
        }

        for (let r = 0; r < rows; r++) {
          let line = '';
          const ny = (r + 0.5) / rows;
          for (let c = 0; c < cols; c++) {
            const nx = (c + 0.5) / cols;
            const lum = sampleLuminance(nx, ny);
            const charIdx = Math.min(ramp.length - 1, Math.floor(lum * ramp.length));
            const chChar = ramp[charIdx];
            line += chChar;

            const px = c * cellSize;
            const py = r * cellSize;

            if (mode === 'ascii') {
              if (charIdx > 0) {
                ctx.fillStyle = lum > 0.78 ? accent : ink;
                ctx.globalAlpha = 0.25 + lum * 0.75;
                ctx.fillText(chChar, px, py);
              }
            } else if (mode === 'halftone') {
              const rad = lum * (cellSize * 0.46);
              if (rad > 0.6) {
                ctx.beginPath();
                ctx.arc(px + cellSize * 0.5, py + cellSize * 0.5, rad, 0, Math.PI * 2);
                ctx.fillStyle = lum > 0.76 ? accent : ink;
                ctx.globalAlpha = 0.25 + lum * 0.75;
                ctx.fill();
              }
            } else if (mode === 'contour') {
              const band = Math.abs((lum * 5) % 1 - 0.5);
              if (band < 0.14) {
                ctx.fillStyle = lum > 0.68 ? accent : ink;
                ctx.globalAlpha = 0.85;
                ctx.fillRect(px + 1, py + cellSize * 0.45, cellSize - 2, 1.8);
              }
            }
          }
          asciiLines.push(line);
        }

        ctx.globalAlpha = 1;
        lastAsciiFrame = asciiLines.join('\n');
        time += 0.022 * speed;
      }

      requestAnimationFrame(renderLab);
    }
    renderLab();
  })();

  // --------------------------------------------------------------------------
  // 8. SUZY STUDIO MASCOT CYCLER
  // --------------------------------------------------------------------------
  (() => {
    const photos = ['../img/suzy.jpg', '../img/suzy2.JPEG', '../img/suzy3.JPEG', '../img/suzy4.JPEG'];
    let idx = 0;
    const imgEl = document.getElementById('suzy-img');
    const counterEl = document.getElementById('suzy-counter');
    const nextBtn = document.getElementById('suzy-next-btn');
    const card = document.getElementById('suzy-card');

    function cycleSuzy() {
      idx = (idx + 1) % photos.length;
      if (imgEl) imgEl.src = photos[idx];
      if (counterEl) counterEl.textContent = `0${idx + 1} / 0${photos.length}`;
    }

    if (nextBtn) nextBtn.addEventListener('click', e => { e.stopPropagation(); cycleSuzy(); });
    if (card) card.addEventListener('click', cycleSuzy);
  })();

  // --------------------------------------------------------------------------
  // 9. CONTACT FORM & REAL CLOUDFLARE WORKER DISCORD DISPATCH
  // --------------------------------------------------------------------------
  (() => {
    const DISCORD_WORKER_URL = 'https://jimbodev-contact.marton-bence-david.workers.dev';
    const form = document.getElementById('inquiry-form');
    const nameInput = document.getElementById('inquiry-name');
    const contactInput = document.getElementById('inquiry-contact');
    const noteInput = document.getElementById('inquiry-note');
    const charCounter = document.getElementById('inquiry-char-count');
    const hpInput = document.getElementById('inquiry-hp');
    const statusEl = document.getElementById('inquiry-status');
    const submitBtn = document.getElementById('inquiry-submit-btn');
    const submitText = document.getElementById('inquiry-submit-text');
    const copyBriefBtn = document.getElementById('inquiry-copy-btn');
    const copyEmailBtn = document.getElementById('copy-email-btn');

    let selectedType = 'Weboldal / Portfólió';
    let selectedTypeEn = 'Website / Portfolio';
    let selectedTime = 'Minél hamarabb (1-2 hét)';
    let selectedTimeEn = 'ASAP (1-2 weeks)';

    document.querySelectorAll('#inquiry-types .chip').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#inquiry-types .chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedType = btn.getAttribute('data-type');
        selectedTypeEn = btn.getAttribute('data-type-en');
      });
    });

    document.querySelectorAll('#inquiry-timelines .chip').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#inquiry-timelines .chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedTime = btn.getAttribute('data-time');
        selectedTimeEn = btn.getAttribute('data-time-en');
      });
    });

    // Auto-expanding textarea + live 500 char counter
    if (noteInput) {
      const syncTextarea = () => {
        noteInput.style.height = 'auto';
        noteInput.style.height = `${Math.max(90, noteInput.scrollHeight)}px`;
        if (charCounter) {
          const len = noteInput.value.length;
          charCounter.textContent = `${len} / 500`;
          charCounter.classList.toggle('near-limit', len >= 440);
        }
      };
      noteInput.addEventListener('input', syncTextarea);
      syncTextarea();
    }

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText('contact@jimbodev.hu');
          showToast(currentLang === 'en' ? 'Email copied: contact@jimbodev.hu' : 'E-mail másolva: contact@jimbodev.hu');
        } catch {
          showToast('contact@jimbodev.hu');
        }
      });
    }

    if (copyBriefBtn) {
      copyBriefBtn.addEventListener('click', async () => {
        const isEn = currentLang === 'en';
        const brief = [
          `Project: ${isEn ? selectedTypeEn : selectedType}`,
          `Timeline: ${isEn ? selectedTimeEn : selectedTime}`,
          `Name: ${(nameInput?.value || '-').trim()}`,
          `Contact: ${(contactInput?.value || '-').trim()}`,
          `Details: ${(noteInput?.value || '-').trim()}`
        ].join('\n');
        try {
          await navigator.clipboard.writeText(brief);
          showToast(isEn ? 'Project brief copied' : 'Összegzés vágólapra másolva');
        } catch {
          showToast(isEn ? 'Copy failed' : 'Másolás sikertelen');
        }
      });
    }

    function setFormStatus(msg, kind) {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.className = `form-status show ${kind}`;
    }

    if (form) {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const isEn = currentLang === 'en';
        const name = (nameInput?.value || '').trim();
        const contact = (contactInput?.value || '').trim();
        const note = (noteInput?.value || '').trim();

        if (hpInput && hpInput.value.trim() !== '') {
          setFormStatus(isEn ? 'Message sent successfully.' : 'Üzenet sikeresen elküldve.', 'success');
          return;
        }

        if (!name || !contact) {
          setFormStatus(
            isEn ? 'Please fill in both your name and contact info.' : 'Kérlek add meg a nevedet és egy elérhetőséget!',
            'error'
          );
          if (!name) nameInput?.focus();
          else contactInput?.focus();
          return;
        }

        const RATE_KEY = 'jimbo_last_discord_inquiry';
        const lastSent = parseInt(localStorage.getItem(RATE_KEY) || '0', 10);
        const now = Date.now();
        if (now - lastSent < 45000) {
          const sec = Math.ceil((45000 - (now - lastSent)) / 1000);
          setFormStatus(
            isEn ? `Please wait ${sec}s before sending another brief.` : `Kérlek várj még ${sec} másodpercet a következő üzenet előtt.`,
            'error'
          );
          return;
        }

        submitBtn.disabled = true;
        if (submitText) submitText.textContent = isEn ? 'Sending...' : 'Küldés...';
        setFormStatus(isEn ? 'Dispatching to Discord Edge...' : 'Kapcsolódás a Discordhoz...', 'info');

        const type = isEn ? selectedTypeEn : selectedType;
        const time = isEn ? selectedTimeEn : selectedTime;
        const isEmail = contact.includes('@') && contact.includes('.');
        const formattedContact = isEmail ? `[${contact}](mailto:${encodeURIComponent(contact)})` : `\`${contact}\``;

        const payload = {
          username: 'JimboDev Értesítő',
          avatar_url: 'https://jimbodev.hu/img/favicon.png',
          embeds: [
            {
              title: '📩 Új Projekt Megkeresés (Folio Demo)',
              color: 0xe85d2a,
              fields: [
                { name: '👤 Név', value: name, inline: true },
                { name: '📬 Elérhetőség', value: formattedContact, inline: true },
                { name: '🛠️ Projekt Típus', value: type, inline: false },
                { name: '⏱️ Időzítés', value: time, inline: true },
                { name: '📝 Részletek', value: note || 'Nem adott meg részleteket.', inline: false }
              ],
              timestamp: new Date().toISOString()
            }
          ]
        };

        try {
          const res = await fetch(DISCORD_WORKER_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          localStorage.setItem(RATE_KEY, String(Date.now()));
          setFormStatus(
            isEn ? 'Dispatched to Discord! I will reply soon.' : 'Sikeresen elküldve Discordra! Hamarosan válaszolok.',
            'success'
          );
          form.reset();
          if (noteInput) {
            noteInput.style.height = '90px';
            if (charCounter) charCounter.textContent = '0 / 500';
          }
        } catch {
          setFormStatus(
            isEn ? 'Network error. Please use email or copy summary.' : 'Hálózati hiba történt. Használd az e-mail címet vagy a másolást!',
            'error'
          );
        } finally {
          submitBtn.disabled = false;
          if (submitText) submitText.textContent = I18N[currentLang].btn_send_discord;
        }
      });
    }
  })();

  // --------------------------------------------------------------------------
  // 10. COMMAND PALETTE (⌘K / Ctrl+K)
  // --------------------------------------------------------------------------
  const cmdBackdrop = document.getElementById('cmd-backdrop');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  const cmdOpenBtn = document.getElementById('cmd-open-btn');
  let cmdSelectedIdx = 0;

  function getCommands() {
    const isEn = currentLang === 'en';
    return [
      { label: isEn ? 'Jump to Selected Works' : 'Ugrás: Válogatott munkák', tag: 'NAV', run: () => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: isEn ? 'Jump to Creative Coding Lab' : 'Ugrás: Interaktív Lab', tag: 'NAV', run: () => document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: isEn ? 'Jump to About & Stack' : 'Ugrás: Rólam & Technológia', tag: 'NAV', run: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: isEn ? 'Jump to Contact Form' : 'Ugrás: Kapcsolatfelvétel', tag: 'NAV', run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: isEn ? 'Switch Theme (Obsidian / Paper)' : 'Téma váltása (Obsidian / Paper)', tag: 'THEME', run: () => applyTheme(currentTheme === 'obsidian' ? 'paper' : 'obsidian') },
      { label: isEn ? 'Switch Language (HU / EN)' : 'Nyelv váltása (HU / EN)', tag: 'LANG', run: () => applyLang(currentLang === 'hu' ? 'en' : 'hu') },
      { label: isEn ? 'Open Case Study: Gasztrotükör' : 'Esettanulmány: Gasztrotükör', tag: 'CASE', run: () => openCaseDrawer('gasztrotukor') },
      { label: isEn ? 'Open Case Study: Nocturne RP' : 'Esettanulmány: Nocturne RP', tag: 'CASE', run: () => openCaseDrawer('nocturne') },
      { label: isEn ? 'Open Case Study: Jimbo Dev Systems' : 'Esettanulmány: Jimbo Dev Systems', tag: 'CASE', run: () => openCaseDrawer('jimbodev') },
      { label: isEn ? 'Copy Email (contact@jimbodev.hu)' : 'E-mail másolása (contact@jimbodev.hu)', tag: 'COPY', run: async () => { await navigator.clipboard.writeText('contact@jimbodev.hu').catch(() => {}); showToast('contact@jimbodev.hu'); } }
    ];
  }

  let filteredCmds = [];
  function renderCmdList() {
    const q = (cmdInput?.value || '').trim().toLowerCase();
    filteredCmds = getCommands().filter(c => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
    cmdSelectedIdx = Math.min(cmdSelectedIdx, Math.max(0, filteredCmds.length - 1));
    if (!cmdList) return;

    cmdList.innerHTML = filteredCmds.map((c, i) => `
      <li class="cmd-item ${i === cmdSelectedIdx ? 'selected' : ''}" role="option" data-idx="${i}">
        <span>${escapeHtml(c.label)}</span>
        <span class="cmd-tag">${escapeHtml(c.tag)}</span>
      </li>
    `).join('');

    cmdList.querySelectorAll('.cmd-item').forEach(el => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.getAttribute('data-idx'), 10);
        executeCmd(idx);
      });
    });
  }

  function executeCmd(idx) {
    const cmd = filteredCmds[idx];
    if (!cmd) return;
    closeCmdPalette();
    cmd.run();
  }

  function openCmdPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.add('open');
    cmdBackdrop.setAttribute('aria-hidden', 'false');
    if (cmdInput) {
      cmdInput.value = '';
      cmdInput.placeholder = currentLang === 'en' ? 'Type a command or jump to section...' : 'Írj be egy parancsot vagy szekciót...';
      setTimeout(() => cmdInput.focus(), 20);
    }
    cmdSelectedIdx = 0;
    renderCmdList();
  }

  function closeCmdPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove('open');
    cmdBackdrop.setAttribute('aria-hidden', 'true');
  }

  if (cmdOpenBtn) cmdOpenBtn.addEventListener('click', openCmdPalette);
  if (cmdBackdrop) {
    cmdBackdrop.addEventListener('click', e => {
      if (e.target === cmdBackdrop) closeCmdPalette();
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      cmdSelectedIdx = 0;
      renderCmdList();
    });
  }

  window.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop.classList.contains('open')) closeCmdPalette();
      else openCmdPalette();
      return;
    }

    if (e.key === 'Escape') {
      if (cmdBackdrop.classList.contains('open')) closeCmdPalette();
      else if (caseDrawer.classList.contains('open')) closeCaseDrawer();
      else if (mobileDrawer.classList.contains('open')) setMobileMenu(false);
      return;
    }

    if (cmdBackdrop.classList.contains('open')) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx + 1) % Math.max(1, filteredCmds.length);
        renderCmdList();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx - 1 + Math.max(1, filteredCmds.length)) % Math.max(1, filteredCmds.length);
        renderCmdList();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeCmd(cmdSelectedIdx);
      }
    }
  });

  // --------------------------------------------------------------------------
  // 11. HEADER BUTTONS & INITIALIZATION
  // --------------------------------------------------------------------------
  const themeBtn = document.getElementById('theme-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      applyTheme(currentTheme === 'obsidian' ? 'paper' : 'obsidian');
    });
  }

  const langBtn = document.getElementById('lang-btn');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      applyLang(currentLang === 'hu' ? 'en' : 'hu');
    });
  }

  applyTheme(currentTheme);
  applyLang(currentLang);
})();
