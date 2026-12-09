/* Cristina GRICIANII — portfolio interactions
   i18n (EN/FR), nav, reveal, counters, ASCII loop, pixel art and grass. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Pixel art ---------------- */
  var SVGNS = 'http://www.w3.org/2000/svg';
  var PIXELS = {
    chart: [
      '...........',
      '........##.',
      '........##.',
      '.....##.##.',
      '.....##.##.',
      '..##.##.##.',
      '..##.##.##.',
      '..##.##.##.',
      '..##.##.##.',
      '...........',
      '###########'
    ],
    leaf: [
      '......#####',
      '....#######',
      '...####o###',
      '..####o####',
      '..###o####.',
      '..##o####..',
      '..#o####...',
      '..o###.....',
      '.o.........',
      'o..........',
      '...........'
    ],
    gear: [
      '....###....',
      '.#..###..#.',
      '..#######..',
      '..##...##..',
      '####.o.####',
      '###.ooo.###',
      '####.o.####',
      '..##...##..',
      '..#######..',
      '.#..###..#.',
      '....###....'
    ],
    flame: [
      '.....o.....',
      '....oo.....',
      '....##o....',
      '...###o.o..',
      '...####.o..',
      '..#######..',
      '.###o.####.',
      '.##ooo.###.',
      '.##ooo.###.',
      '..#ooo##...',
      '...#####...'
    ],
    cycle: [
      '...#####...',
      '..#.....#..',
      '.#.......o.',
      '#.......ooo',
      '#..........',
      '#.........#',
      '..........#',
      'ooo.......#',
      '.o.......#.',
      '..#.....#..',
      '...#####...'
    ],
    globe: [
      '...#####...',
      '.##..#..##.',
      '.#..o#o..#.',
      '#...o#o...#',
      '#...o#o...#',
      '###########',
      '#...o#o...#',
      '#...o#o...#',
      '.#..o#o..#.',
      '.##..#..##.',
      '...#####...'
    ],
    db: [
      '..#######..',
      '.#.......#.',
      '..#######..',
      '.#.......#.',
      '.#ooooooo#.',
      '..#######..',
      '.#.......#.',
      '.#ooooooo#.',
      '..#######..',
      '.#.......#.',
      '..#######..'
    ],
    tag: [
      '.....######',
      '....#.....#',
      '...#..oo..#',
      '..#...oo..#',
      '.#........#',
      '#........#.',
      '.#......#..',
      '..#....#...',
      '...#..#....',
      '....##.....',
      '...........'
    ],
    tree: [
      '....###....',
      '....###....',
      '.....#.....',
      '..#######..',
      '..#.....#..',
      '.###...###.',
      '.###...###.',
      '.#.#...#.#.',
      'oo.oo.oo.oo',
      'oo.oo.oo.oo',
      '...........'
    ],
    yarn: [
      '#.......#..',
      '.#.....#...',
      '..#ooo#....',
      '.ooo#ooo...',
      'oo.oo.ooo..',
      'ooo.oo.oo..',
      'oo.oo.ooo..',
      'ooo.oo.oo..',
      '.ooooooo...',
      '..ooooo....',
      '...........'
    ],
    nodes: [
      '##.......##',
      '##.......##',
      '..#.....#..',
      '...#...#...',
      '....ooo....',
      '....ooo....',
      '....ooo....',
      '...#...#...',
      '..#.....#..',
      '##.......##',
      '##.......##'
    ]
  };
  function pixelSvg(name) {
    var rows = PIXELS[name];
    if (!rows) return null;
    var h = rows.length, w = rows[0].length;
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('aria-hidden', 'true');
    rows.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) {
        var c = row[x];
        if (c === '.') continue;
        var r = document.createElementNS(SVGNS, 'rect');
        r.setAttribute('x', x); r.setAttribute('y', y);
        r.setAttribute('width', 1); r.setAttribute('height', 1);
        r.setAttribute('fill', c === 'o' ? '#c2958b' : '#586f55');
        svg.appendChild(r);
      }
    });
    return svg;
  }
  function drawPixels(root) {
    (root || document).querySelectorAll('[data-pixel]').forEach(function (el) {
      if (el.querySelector('svg')) return;
      var svg = pixelSvg(el.getAttribute('data-pixel'));
      if (svg) el.appendChild(svg);
    });
  }


  /* ---------------- Reveal helpers ---------------- */
  var io = null, revealReady = false;
  function observeReveal(els) {
    if (!io) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    els.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 70 + 'ms';
      io.observe(el);
    });
  }



  /* ---------------- Projects (data in Scripts/projects.js) ---------------- */
  var currentLang = 'en';
  var KIND_LABEL = { data: 'DATA', consulting: 'CONSULTING', epr: { en: 'EPR', fr: 'REP' }, side: { en: 'SIDE PROJECT', fr: 'PROJET PERSO' } };
  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function tr(v, lang) { return (v && typeof v === 'object') ? (v[lang] || v.en || '') : v; }
  function chips(kinds, lang) {
    return (kinds || []).map(function (k) {
      var cls = k === 'consulting' ? 'chip-consult' : (k === 'epr' ? 'chip-epr' : (k === 'side' ? 'chip-side' : 'chip-data'));
      return '<span class="chip ' + cls + '">' + esc(tr(KIND_LABEL[k] || k, lang)) + '</span>';
    }).join('');
  }
  function tagList(tags, lang) {
    return '<ul class="tags">' + (tags || []).map(function (t) { return '<li>' + esc(tr(t, lang)) + '</li>'; }).join('') + '</ul>';
  }
  function renderProjects(lang) {
    var list = window.PROJECTS || [];
    var feat = document.getElementById('project-featured');
    var grid = document.getElementById('project-grid');
    if (!feat || !grid) return;
    var f = list.filter(function (p) { return p.featured; })[0];
    if (f) {
      feat.innerHTML =
        '<article class="feature">' +
          '<div class="feature-body">' +
            '<div class="pixel-icon" data-pixel="' + esc(f.pixel) + '" aria-hidden="true"></div>' +
            '<p class="card-meta">' + chips(f.kinds, lang) + ' <span>' + esc(tr(f.meta, lang)) + '</span></p>' +
            '<h3 class="feature-title">' + esc(tr(f.title, lang)) + '</h3>' +
            '<p class="feature-desc">' + esc(tr(f.desc, lang)) + '</p>' +
            tagList(f.tags, lang) +
            (f.link ? '<a class="btn btn-line btn-sm" href="' + esc(f.link.href) + '" target="_blank" rel="noopener"' + (f.link.track ? ' data-track="' + esc(f.link.track) + '"' : '') + '>' + esc(tr(f.link, lang)) + ' ↗</a>' : '') +
          '</div>' +
          '<div class="feature-visual">' +
            '<dl class="feature-stats">' + (f.stats || []).map(function (st) {
              return '<div><dd>' + esc(tr(st.value, lang)) + '</dd><dt>' + esc(tr(st, lang)) + '</dt></div>';
            }).join('') + '</dl>' +
            (f.steps && f.steps.length ? '<ol class="pipeline">' + f.steps.map(function (st, i) {
              return '<li><span class="step-n">' + (i < 9 ? '0' : '') + (i + 1) + '</span><span>' + esc(tr(st, lang)) + '</span></li>';
            }).join('') + '</ol>' : '') +
          '</div>' +
        '</article>';
    } else {
      feat.innerHTML = '';
    }
    grid.innerHTML = list.filter(function (p) { return !p.featured; }).map(function (p) {
      var tag = p.link ? 'a' : 'article';
      var attrs = p.link ? ' class="card card-link" href="' + esc(p.link.href) + '" target="_blank" rel="noopener"' + (p.link.track ? ' data-track="' + esc(p.link.track) + '"' : '') : ' class="card"';
      return '<' + tag + attrs + ' data-reveal>' +
        '<div class="card-art" data-pixel="' + esc(p.pixel) + '" aria-hidden="true"></div>' +
        '<div class="card-body">' +
          '<p class="card-meta">' + chips(p.kinds, lang) + ' <span>' + esc(tr(p.meta, lang)) + '</span></p>' +
          '<h3>' + esc(tr(p.title, lang)) + (p.link ? ' <span aria-hidden="true">↗</span>' : '') + '</h3>' +
          '<p>' + esc(tr(p.desc, lang)) + '</p>' +
          tagList(p.tags, lang) +
          (p.link ? '<span class="card-cta">' + esc(tr(p.link, lang)) + ' <span aria-hidden="true">→</span></span>' : '') +
        '</div>' +
      '</' + tag + '>';
    }).join('');
    drawPixels(document.getElementById('projects'));
    if (revealReady) observeReveal(grid.querySelectorAll('[data-reveal]'));
  }

  /* ---------------- i18n ---------------- */
  var FR = {
    'page.title': 'Cristina Gricianii — Data & IA pour l’économie circulaire',
    'nav.skip': 'Aller au contenu',
    'nav.projects': 'Projets', 'nav.about': 'À propos', 'nav.experience': 'Expérience',
    'nav.education': 'Formation', 'nav.skills': 'Compétences', 'nav.contact': 'Contact',
    'hero.status': 'Data & Automation Lead · Crowe Praxiam',
    'hero.lead': 'Data & IA pour l’économie circulaire',
    'hero.desc': 'Je travaille à la croisée de la data, de l’automatisation et du développement durable. J’audite les déclarations REP (Responsabilité Élargie du Producteur) des metteurs sur le marché pour des éco-organismes français, et je construis les plateformes, pipelines et outils d’IA qui accélèrent ce travail et rendent la circularité mesurable.',
    'hero.btn_work': 'Voir mes projets',
    'hero.btn_cv': 'Télécharger le CV',
    'ascii.l1': 'traçabilité', 'ascii.l2': 'conformité', 'ascii.l3': 'du temps pour l’analyse',
    'projects.kicker': 'projets', 'projects.title': 'Projets choisis',
    'about.kicker': 'data × conseil',
    'about.title': 'Deux métiers, un objectif : garder les matières dans la boucle',
    'pillar.data.title': 'Data & IA',
    'pillar.data.desc': 'Je transforme des données éparses et désordonnées en plateformes, pipelines et tableaux de bord réellement utilisés, et je cherche où l’IA apporte vraiment quelque chose.',
    'pillar.data.1': 'Python, SQL & PostgreSQL', 'pillar.data.2': 'Pipelines et qualité des données',
    'pillar.data.3': 'Power BI & Power Automate', 'pillar.data.4': 'LLM & machine learning',
    'pillar.consult.title': 'Conseil & REP',
    'pillar.consult.desc': 'Je travaille avec la réglementation et avec les gens : audits face aux clients, constats présentés aux dirigeants, et besoins recueillis avant de construire le moindre outil.',
    'pillar.consult.1': 'Audits REP face aux clients', 'pillar.consult.2': 'Gestion des parties prenantes',
    'pillar.consult.3': 'Ateliers & formation', 'pillar.consult.4': 'Stratégie de marché et d’expansion',
    'about.how': 'Ma façon de travailler',
    'about.body': 'Je pars des personnes qui utiliseront le résultat. Chez Siemens, cela voulait dire automatiser la paperasse que personne n’avait le temps de faire. Chez Crowe Praxiam, cela veut dire comprendre chaque filière REP assez bien pour l’auditer, puis construire les outils qui laissent l’équipe se concentrer sur l’analyse plutôt que sur les tableurs.',
    'about.based': 'Paris · autorisée à travailler en France · Canadienne',
    'about.now': 'Actuellement',
    'about.now_body': 'Data & Automation Lead et auditrice de conformité REP au sein du cabinet de Crowe France spécialisé dans la Responsabilité Élargie du Producteur.',
    'stat.codes': 'codes réglementaires gérés par le classificateur de produits par IA que j’ai prototypé',
    'stat.eco': 'éco-organismes français dont j’audite les déclarations des producteurs (une douzaine)',
    'stat.hours': 'gagnées chaque semaine en automatisant des flux documentaires chez Siemens Mobility',
    'stat.contracts': 'de contrats en énergie et développement durable remportés avec des soumissions que j’ai revues',
    'exp.kicker': 'expérience', 'exp.title': 'Mon parcours',
    'exp.1.date': 'juil. 2026 — aujourd’hui',
    'exp.1.role': 'Data & Automation Lead | Auditrice de conformité REP',
    'exp.1.place': 'Crowe France · Paris',
    'exp.1.b1': 'Audit des déclarations REP des producteurs pour une douzaine d’éco-organismes français, et présentation des constats aux dirigeants.',
    'exp.1.b2': 'Nettoyage et classement en Python de jusqu’à 700 Mo de données de ventes de marketplaces par trimestre.',
    'exp.1.b3': 'Construction, seule, de la plateforme d’audit de l’équipe (PostgreSQL, Docker, Streamlit), qui remplace 10 fichiers Excel pour 13 utilisateurs.',
    'exp.1.b4': 'Prototype d’un moteur d’IA qui classe les produits parmi plus de 4 700 codes réglementaires.',
    'exp.1.b5': 'Formation de l’équipe d’audit à Power BI.',
    'exp.2.date': 'avr. 2025 — mai 2026',
    'exp.2.role': 'Analyste transformation digitale & BI',
    'exp.2.place': 'Montréal (en partie à distance)',
    'exp.2.b1': 'Automatisation de flux documentaires avec Power Automate, faisant gagner 20 heures par semaine.',
    'exp.2.b2': 'Création de 3 tableaux de bord Power BI de suivi des KPI de conformité pour la direction.',
    'exp.2.b3': 'Conseil à la direction sur les goulots d’étranglement de l’équipe et déploiement d’un système SharePoint pour plus de 100 utilisateurs.',
    'exp.3.date': 'nov. 2022 — juil. 2024',
    'exp.3.role': 'Analyste d’affaires',
    'exp.3.b1': 'Automatisation des approbations de soumissions et de la logistique de formation (VBA, PowerApps), réduisant un poste de deux personnes à une.',
    'exp.3.b2': 'Revue de soumissions ayant contribué à remporter 5 M$ de contrats en énergie et développement durable.',
    'exp.4.date': 'mai — juin 2023',
    'exp.4.role': 'Consultante en étude de marché',
    'exp.4.org': '· mission de l’Université Laval',
    'exp.4.place': 'Medellín & Bogotá, Colombie',
    'exp.4.b1': 'Feuille de route d’entrée sur le marché espagnol pour une startup colombienne d’UX/UI, présentée à son CEO.',
    'exp.4.b2': 'Rencontres avec l’ambassade du Canada et de grandes entreprises colombiennes pour évaluer les échanges bilatéraux.',
    'exp.5.date': 'mai — juil. 2022',
    'exp.5.role': 'Stagiaire en développement commercial',
    'exp.5.place': 'Querétaro, Mexique',
    'exp.5.b1': 'Optimisation des opérations d’une startup locale.',
    'edu.kicker': 'formation', 'edu.title': 'L’école de commerce, puis la data',
    'edu.1.deg': 'MSc Data Analytics & IA',
    'edu.1.desc': 'Classée 1re de la promotion avec des modèles de tarification du risque incendie pour Crédit Agricole. Machine learning (forêts aléatoires, CNN, RNN, NLP) et pipelines de données cloud (GCP, BigQuery).',
    'edu.2.deg': 'MBA en gestion internationale',
    'edu.laval': 'Université Laval, Canada',
    'edu.2.desc': 'Mémoire : stratégie d’expansion européenne pour BRIQUE RECYC, entreprise de matériaux recyclés qui grandit par licences.',
    'edu.3.deg': 'BAA en affaires internationales',
    'edu.3.desc': 'Commerce international, management interculturel et chaîne d’approvisionnement mondiale.',
    'skills.kicker': 'compétences', 'skills.title': 'Ce que j’apporte à un projet',
    'skills.data': 'Data & IA',
    'skills.data.3': 'Pipelines, modélisation et qualité des données', 'skills.data.4': 'LLM & outils de code IA',
    'skills.bi': 'BI & automatisation',
    'skills.consult': 'Client & conseil',
    'skills.consult.1': 'Audits face aux clients', 'skills.consult.2': 'Gestion des parties prenantes',
    'skills.consult.3': 'Recueil des besoins', 'skills.consult.4': 'Ateliers & formation',
    'skills.consult.5': 'Gestion de projet (CAPM en préparation)',
    'skills.domain': 'Domaine',
    'skills.domain.1': 'Responsabilité élargie du producteur (REP)', 'skills.domain.2': 'Conformité réglementaire',
    'skills.domain.3': 'Données produits', 'skills.domain.4': 'Développement durable',
    'lang.native': 'Langue maternelle', 'lang.native_list': 'anglais · français · roumain',
    'lang.beg': 'Débutant', 'lang.beg_list': 'espagnol · russe',
    'contact.title': 'Parlons circularité.',
    'contact.desc': 'Toujours ravie d’échanger sur la data et l’IA au service de l’économie circulaire, la REP et le recyclage.',
    'contact.copied': 'Copié',
    'footer.made': 'HTML, CSS & un peu de JS · Paris'
  };

  renderProjects('en');
  var nodes = document.querySelectorAll('[data-i18n]');
  var EN = {};
  nodes.forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (!(k in EN)) EN[k] = el.textContent;
  });

  function setLang(lang) {
    var dict = lang === 'fr' ? FR : EN;
    nodes.forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      var v = dict[k] != null ? dict[k] : EN[k];
      if (v != null) el.textContent = v;
    });
    document.documentElement.lang = lang;
    currentLang = lang;
    renderProjects(lang);
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    try { localStorage.setItem('cg-lang', lang); } catch (e) { /* storage unavailable */ }
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });
  var saved = null;
  try { saved = localStorage.getItem('cg-lang'); } catch (e) { saved = null; }
  if (saved === 'fr' || (!saved && /^fr\b/i.test(navigator.language || ''))) setLang('fr');

  /* ---------------- Nav ---------------- */
  var nav = document.getElementById('nav');
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 12); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    links.classList.toggle('open', open);
    nav.classList.toggle('menu-open', open);
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      toggle.setAttribute('aria-expanded', 'false');
      links.classList.remove('open');
      nav.classList.remove('menu-open');
    });
  });

  // Active section highlight
  if ('IntersectionObserver' in window) {
    var map = {};
    links.querySelectorAll('a').forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && en.target.id === 'home') {
          links.querySelectorAll('a').forEach(function (a) { a.classList.remove('active'); });
        } else if (en.isIntersecting && map[en.target.id]) {
          links.querySelectorAll('a').forEach(function (a) { a.classList.remove('active'); });
          map[en.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).concat('home').forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------------- Reveal & counters ---------------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var pre = el.getAttribute('data-prefix') || '';
    var suf = el.getAttribute('data-suffix') || '';
    if (reduceMotion || isNaN(target)) return;
    var start = null, dur = 1100;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(target * e).toLocaleString(currentLang === 'fr' ? 'fr-FR' : 'en-US') + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && !reduceMotion) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        en.target.querySelectorAll('[data-count]').forEach(countUp);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12 });
  }
  revealReady = true;
  observeReveal(document.querySelectorAll('[data-reveal]'));

  /* ---------------- ASCII loop ---------------- */
  var stages = [];
  document.querySelectorAll('.ascii [data-stage]').forEach(function (s) {
    stages[+s.getAttribute('data-stage')] = s;
  });
  if (stages.length) {
    var cur = 0;
    stages[0].classList.add('on');
    if (!reduceMotion) {
      setInterval(function () {
        stages[cur].classList.remove('on');
        cur = (cur + 1) % stages.length;
        stages[cur].classList.add('on');
      }, 1300);
    }
  }

  drawPixels();

  /* ---------------- Pixel grass ---------------- */
  function rng(seed) {
    return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  }
  function grassSvg(seed, W, H) {
    var rand = rng(seed);
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.style.shapeRendering = 'crispEdges';
    var tones = ['#c2d0ba', '#a9bc9f', '#8ea587', '#6f8a6b'];
    var base = document.createElementNS(SVGNS, 'rect');
    base.setAttribute('x', 0); base.setAttribute('y', H - 2);
    base.setAttribute('width', W); base.setAttribute('height', 2);
    base.setAttribute('fill', '#a9bc9f');
    svg.appendChild(base);
    for (var x = 0; x < W; x += 1) {
      if (rand() < 0.42) continue;
      var bladeH = 2 + Math.floor(Math.pow(rand(), 2.2) * (H - 2));
      var tone = tones[Math.min(tones.length - 1, Math.floor(rand() * tones.length))];
      var r = document.createElementNS(SVGNS, 'rect');
      r.setAttribute('x', x); r.setAttribute('y', H - bladeH);
      r.setAttribute('width', 1); r.setAttribute('height', bladeH);
      r.setAttribute('fill', tone);
      svg.appendChild(r);
      if (rand() < 0.012) {
        var f = document.createElementNS(SVGNS, 'rect');
        f.setAttribute('x', x); f.setAttribute('y', H - bladeH - 1);
        f.setAttribute('width', 1); f.setAttribute('height', 1);
        f.setAttribute('fill', '#c2958b');
        svg.appendChild(f);
      }
    }
    return svg;
  }
  var PX = 4; // one grass pixel = 4 css px
  function drawGrass() {
    document.querySelectorAll('[data-grass]').forEach(function (el, i) {
      var W = Math.max(40, Math.ceil(el.clientWidth / PX));
      var H = Math.max(4, Math.round(el.clientHeight / PX));
      el.innerHTML = '';
      el.appendChild(grassSvg(i === 0 ? 4271 : 913, W, H));
    });
  }
  drawGrass();
  var gw = window.innerWidth, gt;
  window.addEventListener('resize', function () {
    clearTimeout(gt);
    gt = setTimeout(function () { if (window.innerWidth !== gw) { gw = window.innerWidth; drawGrass(); } }, 200);
  });

  /* ---------------- Visit statistics: count clicks (GoatCounter) ---------------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-track]') : null;
    if (!el) return;
    try {
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: 'click-' + el.getAttribute('data-track'), title: el.textContent.trim().slice(0, 60), event: true });
      }
    } catch (err) { /* statistics are optional */ }
  });

  /* ---------------- Copy email ---------------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () {
        btn.classList.add('copied');
        setTimeout(function () { btn.classList.remove('copied'); }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { window.location.href = 'mailto:' + text; });
      } else {
        window.location.href = 'mailto:' + text;
      }
    });
  });
})();
