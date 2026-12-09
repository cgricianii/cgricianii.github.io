/* ==========================================================================
   PROJECTS — edit this file to add, remove or reorder projects.

   Each project:
     featured : true for the large card at the top (only one)
     kinds    : any of 'data', 'consulting', 'epr', 'side' (small labels on the card)
     pixel    : icon name — chart, leaf, gear, flame, cycle, globe, nodes, tag, db, tree, yarn
     meta     : where / when, in English and French
     title    : { en, fr }
     desc     : { en, fr }
     tags     : list of short tools or topics
     link     : optional { href, en, fr, track } — the whole card becomes a link; track = name in visit stats
     stats    : (featured only) up to 4 { value, en, fr }
     steps    : (featured only) short pipeline steps { en, fr }
   ========================================================================== */
window.PROJECTS = [
  {
    featured: true,
    kinds: ['data', 'epr'],
    pixel: 'db',
    meta: { en: 'EPR audit firm · 2026', fr: 'Cabinet d’audit REP · 2026' },
    title: {
      en: 'One audit platform instead of ten spreadsheets',
      fr: 'Une plateforme d’audit à la place de dix tableurs'
    },
    desc: {
      en: 'EPR audits ran on ten separate Excel files shared by the whole team. I built a single audit platform on my own, with a PostgreSQL database, Docker and a Streamlit interface, now used by 13 auditors. Behind it, Python pipelines clean and classify up to 700 MB of marketplace sales data every quarter.',
      fr: 'Les audits REP reposaient sur dix fichiers Excel partagés par toute l’équipe. J’ai construit seule une plateforme d’audit unique, avec une base PostgreSQL, Docker et une interface Streamlit, aujourd’hui utilisée par 13 auditeurs. Derrière, des pipelines Python nettoient et classent jusqu’à 700 Mo de données de ventes de marketplaces chaque trimestre.'
    },
    tags: ['Python', 'PostgreSQL', 'Docker', 'Streamlit', 'pandas'],
    link: { href: 'projects/suivi-audits/', en: 'Try the demo (fictional data)', fr: 'Tester la démo (données fictives)', track: 'demo-suivi-audits' },
    stats: [
      { value: '10 → 1', en: 'Excel files replaced by one platform', fr: 'fichiers Excel remplacés par une plateforme' },
      { value: '13', en: 'auditors using it', fr: 'auditeurs l’utilisent' },
      { value: { en: '700 MB', fr: '700 Mo' }, en: 'of sales data cleaned per quarter', fr: 'de données de ventes nettoyées par trimestre' },
      { value: '~12', en: 'eco-organisations audited', fr: 'éco-organismes audités' }
    ],
    steps: [
      { en: 'Load declarations & sales data', fr: 'Charger déclarations et ventes' },
      { en: 'Clean & classify in Python', fr: 'Nettoyer et classer en Python' },
      { en: 'Store in PostgreSQL', fr: 'Stocker dans PostgreSQL' },
      { en: 'Review in Streamlit', fr: 'Revoir dans Streamlit' },
      { en: 'Present findings to executives', fr: 'Présenter les constats aux dirigeants' }
    ]
  },
  {
    kinds: ['data', 'epr'],
    pixel: 'tag',
    meta: { en: 'Crowe Praxiam · 2026', fr: 'Crowe Praxiam · 2026' },
    title: { en: 'AI product classifier', fr: 'Classification de produits par IA' },
    desc: {
      en: 'A prototype AI engine that assigns products to the right regulatory code among more than 4,700, a task usually done by hand line by line.',
      fr: 'Un prototype de moteur d’IA qui attribue à chaque produit le bon code réglementaire parmi plus de 4 700, une tâche habituellement faite à la main, ligne par ligne.'
    },
    tags: ['LLMs', 'Python', 'Product data']
  },
  {
    kinds: ['data', 'epr'],
    pixel: 'tree',
    meta: { en: 'Crowe Praxiam · 2026', fr: 'Crowe Praxiam · 2026' },
    title: { en: 'EPR codification: packaging tariff decision tree', fr: 'Codification REP : arbre de décision des tarifs emballages' },
    desc: {
      en: 'An interactive decision tree that tells an auditor which Citeo material tariff applies to each packaging unit, with the 2023 and 2024 rules side by side, the full tariff grid and what changed between the two years. Built to classify declared products quickly and consistently.',
      fr: 'Un arbre de décision interactif qui indique à l’auditeur quel tarif matériau Citeo s’applique à chaque unité d’emballage, avec les règles 2023 et 2024 côte à côte, la grille tarifaire complète et ce qui a changé d’une année sur l’autre. Conçu pour classer les produits déclarés vite et de façon homogène.'
    },
    tags: [{ en: 'Decision tree', fr: 'Arbre de décision' }, { en: 'EPR rules', fr: 'Règles REP' }, 'HTML · JS'],
    link: { href: 'projects/codif-rep/', en: 'Try the decision tree', fr: 'Tester l’arbre de décision', track: 'demo-codif-rep' }
  },
  {
    kinds: ['data'],
    pixel: 'flame',
    meta: { en: 'EDHEC × Crédit Agricole · 2026', fr: 'EDHEC × Crédit Agricole · 2026' },
    title: { en: 'Fire-risk pricing — ranked 1st', fr: 'Tarification du risque incendie — 1re place' },
    desc: {
      en: 'Fire-risk pricing models built on a 600-feature machine learning pipeline, with PCA and feature selection. Ranked first in the cohort.',
      fr: 'Des modèles de tarification du risque incendie construits sur un pipeline de machine learning de 600 variables, avec ACP et sélection de variables. Classée première de la promotion.'
    },
    tags: ['Python', 'scikit-learn', 'PCA']
  },
  {
    kinds: ['data'],
    pixel: 'chart',
    meta: { en: 'Siemens Mobility · 2025', fr: 'Siemens Mobility · 2025' },
    title: { en: 'Compliance dashboards & automation', fr: 'Tableaux de bord de conformité et automatisation' },
    desc: {
      en: 'Three Power BI dashboards tracking compliance KPIs for management, and Power Automate workflows that saved 20 hours a week.',
      fr: 'Trois tableaux de bord Power BI qui suivent les KPI de conformité pour la direction, et des flux Power Automate qui font gagner 20 heures par semaine.'
    },
    tags: ['Power BI', 'Power Automate', 'SharePoint']
  },
  {
    kinds: ['consulting'],
    pixel: 'cycle',
    meta: { en: 'MBA thesis · Université Laval · 2025', fr: 'Mémoire de MBA · Université Laval · 2025' },
    title: { en: 'Scaling a recycled-materials company', fr: 'Faire grandir une entreprise de matériaux recyclés' },
    desc: {
      en: 'An EU expansion strategy for BRIQUE RECYC, a recycled-materials company, growing through licensing rather than heavy investment.',
      fr: 'Une stratégie d’expansion européenne pour BRIQUE RECYC, entreprise de matériaux recyclés, qui grandit par licences plutôt que par investissements lourds.'
    },
    tags: [{ en: 'Strategy', fr: 'Stratégie' }, { en: 'Circular economy', fr: 'Économie circulaire' }, { en: 'Licensing', fr: 'Licences' }]
  },
  {
    kinds: ['consulting'],
    pixel: 'globe',
    meta: { en: 'Medellín & Bogotá · 2023', fr: 'Medellín & Bogotá · 2023' },
    title: { en: 'Market-entry roadmap', fr: 'Feuille de route d’entrée sur un marché' },
    desc: {
      en: 'A market-entry roadmap for a Colombian UX/UI startup targeting Spain, presented to its CEO, with meetings at the Canadian Embassy.',
      fr: 'Une feuille de route d’entrée sur le marché espagnol pour une startup colombienne d’UX/UI, présentée à son CEO, avec des rencontres à l’ambassade du Canada.'
    },
    tags: [{ en: 'Market research', fr: 'Étude de marché' }, { en: 'International', fr: 'International' }]
  },
  {
    kinds: ['side'],
    pixel: 'yarn',
    meta: { en: 'Built with Claude · 2026', fr: 'Construit avec Claude · 2026' },
    title: { en: 'Mes patrons tricot — a knitting companion app', fr: 'Mes patrons tricot — une appli compagnon de tricot' },
    desc: {
      en: 'A personal app built with Claude for learning to knit: each pattern shows the finished piece, animated diagrams of every new stitch with drawn hands, and a row tracker to tick off progress. New patterns plug into the same structure, and I am exploring it as a product idea.',
      fr: 'Une appli personnelle construite avec Claude pour apprendre à tricoter : chaque patron montre la pièce finie, des schémas animés de chaque nouveau geste avec des mains dessinées, et un suivi des rangs à cocher. Chaque nouveau patron reprend la même structure, et j’explore l’idée d’en faire un produit.'
    },
    tags: [{ en: 'Product design', fr: 'Design produit' }, { en: 'SVG animation', fr: 'Animation SVG' }, { en: 'Built with AI', fr: 'Construit avec l’IA' }],
    link: { href: 'projects/tricot/', en: 'Try the app (in French)', fr: 'Essayer l’appli', track: 'demo-tricot' }
  },
  {
    kinds: ['data'],
    pixel: 'nodes',
    meta: { en: 'GitHub', fr: 'GitHub' },
    title: { en: 'Deep learning projects', fr: 'Projets de deep learning' },
    desc: {
      en: 'Coursework and experiments in deep learning: CNNs, RNNs and NLP, with the code on GitHub.',
      fr: 'Travaux et expérimentations en deep learning : CNN, RNN et NLP, avec le code sur GitHub.'
    },
    tags: ['CNN · RNN', 'NLP', 'Keras'],
    link: { href: 'https://github.com/cgricianii/Deep-Learning', en: 'View on GitHub', fr: 'Voir sur GitHub', track: 'github-deep-learning' }
  }
];
