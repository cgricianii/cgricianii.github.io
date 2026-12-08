/* Cristina GRICIANII — portfolio interactions
   i18n (EN/FR), nav, reveal, counters, ASCII loop, pixel art and grass. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- i18n ---------------- */
  var FR = {
    'page.title': 'Cristina Gricianii — Data & IA pour l’économie circulaire',
    'nav.skip': 'Aller au contenu',
    'nav.about': 'À propos', 'nav.work': 'Projets', 'nav.experience': 'Expérience',
    'nav.education': 'Formation', 'nav.skills': 'Compétences', 'nav.contact': 'Contact',
    'hero.status': 'Consultante Data & REP · Crowe Praxiam',
    'hero.lead': 'Data & IA pour l’économie circulaire',
    'hero.desc': 'Je travaille à la croisée de la data et du conseil. J’audite les filières à Responsabilité Élargie du Producteur (REP) pour des metteurs sur le marché et des éco-organismes, et je construis les outils, les pipelines et les processus qui accélèrent la conformité et rendent la circularité mesurable.',
    'hero.btn_work': 'Voir mes projets',
    'hero.btn_cv': 'Télécharger le CV',
    'ascii.l1': 'traçabilité', 'ascii.l2': 'conformité', 'ascii.l3': 'du temps pour l’analyse',
    'about.kicker': 'data × conseil',
    'about.title': 'Deux métiers, un objectif : garder les matières dans la boucle',
    'pillar.data.title': 'Data & IA',
    'pillar.data.desc': 'Je transforme des données éparses en pipelines, tableaux de bord et automatisations réellement utilisés, et je cherche où le machine learning apporte vraiment quelque chose.',
    'pillar.data.1': 'Pipelines Python & SQL', 'pillar.data.2': 'Suites de KPI Power BI',
    'pillar.data.3': 'Automatisation des processus et des audits', 'pillar.data.4': 'Machine learning & NLP',
    'pillar.consult.title': 'Conseil & REP',
    'pillar.consult.desc': 'Je travaille avec la réglementation et avec les gens : comprendre les règles, les parties prenantes et ce dont une décision a vraiment besoin avant de proposer une solution.',
    'pillar.consult.1': 'Audits réglementaires REP', 'pillar.consult.2': 'Conseil aux producteurs et éco-organismes',
    'pillar.consult.3': 'Conseil interne & conception de processus', 'pillar.consult.4': 'Stratégie de marché et d’expansion',
    'about.how': 'Ma façon de travailler',
    'about.body': 'Je pars des personnes qui utiliseront le résultat. Chez Siemens, cela voulait dire automatiser le reporting que personne n’avait le temps de faire. Chez Crowe Praxiam, cela veut dire comprendre chaque filière REP assez bien pour l’auditer, puis construire des outils qui laissent l’équipe se concentrer sur l’analyse plutôt que sur la manipulation de données.',
    'about.based': 'Basée à Paris · Canadienne, à l’aise en français comme en anglais',
    'about.now': 'Actuellement',
    'about.now_body': 'Le cabinet du réseau Crowe Global spécialiste des filières REP françaises. J’audite des filières et je conçois les outils et processus qui font gagner du temps à l’équipe.',
    'stat.contracts': 'de contrats en performance énergétique et développement durable soutenus par mes analyses de soumissions',
    'stat.hours': 'de travail manuel supprimées chaque semaine grâce à des pipelines Power Automate et Python',
    'stat.bids': 'd’approbations de soumissions plus rapides grâce aux outils d’automatisation que j’ai créés',
    'stat.langs': 'langues : anglais, français, roumain, espagnol, russe',
    'work.kicker': 'projets choisis', 'work.title': 'Des audits aux modèles',
    'work.1.title': 'Automatisation des audits REP',
    'work.1.desc': 'Automatiser les étapes récurrentes des audits et construire une application web interne, pour que les auditeurs consacrent leur temps à l’analyse plutôt qu’aux données.',
    'tag.epr': 'Audits REP',
    'work.2.title': 'Suite de KPI de conformité',
    'work.2.desc': 'Trois suites Power BI qui transforment des données de conformité brutes en KPI temps réel pour la direction, appuyées sur un système SharePoint pour plus de 100 utilisateurs.',
    'work.3.title': 'Prédiction du risque incendie — 3e place',
    'work.3.desc': 'Un modèle de prédiction du risque incendie à partir de plus de 600 variables, avec ACP et sélection automatique des variables en amont d’un classifieur LightGBM.',
    'work.4.meta': 'Mémoire de MBA · Université Laval · 2025',
    'work.4.title': 'Faire grandir une entreprise de l’économie circulaire',
    'work.4.desc': 'Une stratégie d’expansion européenne pour BRIQUE RECYC, entreprise de matériaux de construction recyclés, fondée sur des licences pour étendre son impact sans investissement lourd.',
    'tag.strategy': 'Stratégie', 'tag.circular': 'Économie circulaire', 'tag.construction': 'Construction',
    'work.5.meta': 'Medellín & Bogotá · 2023',
    'work.5.title': 'Feuille de route d’entrée sur un marché',
    'work.5.desc': 'Une étude de marché et une feuille de route stratégique pour une startup colombienne d’UX/UI visant l’Espagne, présentées directement à son CEO.',
    'tag.market': 'Étude de marché', 'tag.intl': 'International',
    'work.6.title': 'Projets de deep learning',
    'work.6.desc': 'Travaux et expérimentations en deep learning : CNN, RNN et NLP, avec le code sur GitHub.',
    'exp.kicker': 'expérience', 'exp.title': 'Mon parcours',
    'exp.1.date': 'juil. 2026 — aujourd’hui',
    'exp.1.role': 'Consultante Data & Audit REP',
    'exp.1.place': 'Paris · réseau Crowe Global',
    'exp.1.b1': 'Audit des filières REP pour des éco-organismes, des metteurs sur le marché et des fédérations professionnelles, au sein d’un organisme d’inspection accrédité Cofrac (ISO/CEI 17020).',
    'exp.1.b2': 'Conception d’outils d’automatisation des audits et d’une application web interne qui centralise les données de conformité.',
    'exp.1.b3': 'Création de processus et d’outils internes qui font gagner du temps à l’équipe, et propositions de solutions data & IA pour de nouvelles offres REP.',
    'exp.2.date': 'avr. 2025 — juin 2026',
    'exp.2.role': 'Spécialiste digitalisation opérationnelle',
    'exp.2.b1': 'Pilotage du développement de plus de 3 suites Power BI traduisant les données de conformité en KPI temps réel pour la direction.',
    'exp.2.b2': 'Conception d’un écosystème SharePoint et d’un système de gestion documentaire pour plus de 100 utilisateurs.',
    'exp.2.b3': 'Création de pipelines Power Automate et Python pour la génération et la diffusion de PDF, supprimant 20 heures de travail manuel par semaine.',
    'exp.2.b4': 'Rôle de conseil interne : identification des goulots d’étranglement par la donnée, puis choix et déploiement d’un outil de suivi qui a augmenté la productivité.',
    'exp.3.date': 'nov. 2022 — juin 2024',
    'exp.3.role': 'Assistante business, data & opérations',
    'exp.3.b1': 'Création d’outils d’automatisation (Python, VBA, PowerApps) accélérant de 45 % les approbations de soumissions et augmentant de 35 % le débit de gestion.',
    'exp.3.b2': 'Revues juridiques et financières de soumissions stratégiques, contribuant à 5 M$ de contrats en performance énergétique et développement durable.',
    'exp.3.b3': 'Gestion d’un budget de 15 k$ pour des événements de plus de 250 personnes, en alignant des parties prenantes partout au Canada.',
    'exp.4.role': 'Missions à l’international',
    'exp.4.b1': 'Consultante en étude de marché, Colombie (2023) : analyse de marché et feuille de route présentées au CEO d’une startup ; échanges avec l’ambassade du Canada.',
    'exp.4.b2': 'Stagiaire en développement commercial, Querétaro, Mexique (2022) : optimisation des opérations d’une startup et formation à la négociation interculturelle.',
    'edu.kicker': 'formation', 'edu.title': 'L’école de commerce, puis la data',
    'edu.double': 'Double diplôme',
    'edu.1.deg': 'MSc Data Analytics & IA',
    'edu.1.desc': 'Machine learning appliqué (CNN, RNN, forêts aléatoires), NLP et LLM, pipelines cloud sur GCP et BigQuery.',
    'edu.2.deg': 'MBA en gestion internationale',
    'edu.laval': 'Université Laval, Québec',
    'edu.2.desc': 'Mémoire sur l’expansion européenne de BRIQUE RECYC, une entreprise de l’économie circulaire.',
    'edu.3.deg': 'BAA en affaires internationales',
    'edu.3.desc': 'Commerce international, management interculturel et chaîne d’approvisionnement mondiale.',
    'skills.kicker': 'compétences', 'skills.title': 'Ce que j’apporte à un projet',
    'skills.epr': 'REP & économie circulaire',
    'skills.epr.1': 'Filières REP françaises', 'skills.epr.2': 'Audits réglementaires & conformité',
    'skills.epr.3': 'Déclarations des producteurs & éco-modulation', 'skills.epr.4': 'Stratégie d’économie circulaire',
    'skills.data': 'Data & IA',
    'skills.data.2': 'SQL & statistiques (ARIMA, ACP)', 'skills.data.3': 'Machine learning, NLP & LLM',
    'skills.data.5': 'Développement d’applications web',
    'skills.consult': 'Conseil & réalisation',
    'skills.consult.1': 'Alignement des parties prenantes', 'skills.consult.2': 'Conception et automatisation de processus',
    'skills.consult.3': 'Gestion de projet', 'skills.consult.4': 'Stratégie de marché et d’expansion',
    'skills.consult.5': 'Communication interculturelle',
    'skills.tools': 'outils',
    'lang.native': 'Langue maternelle', 'lang.native_list': 'anglais · français · roumain',
    'lang.pro': 'Professionnel', 'lang.spanish': 'espagnol', 'lang.beg': 'Débutant', 'lang.russian': 'russe',
    'contact.title': 'Parlons circularité.',
    'contact.desc': 'Toujours ravie d’échanger sur la data et l’IA au service de l’économie circulaire, la REP et le recyclage.',
    'contact.copied': 'Copié',
    'footer.made': 'HTML, CSS & un peu de JS · Paris'
  };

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
      el.textContent = pre + Math.round(target * e) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        en.target.querySelectorAll('[data-count]').forEach(countUp);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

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
  document.querySelectorAll('[data-pixel]').forEach(function (el) {
    var s = pixelSvg(el.getAttribute('data-pixel'));
    if (s) el.appendChild(s);
  });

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
