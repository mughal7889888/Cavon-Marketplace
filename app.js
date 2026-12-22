/* ==========================================================================
   CAVON MARKETPLACE — Interactive Client-Side Engine
   ========================================================================== */

(() => {
  'use strict';

  // Currency Conversion Rates (base USD)
  const CURRENCIES = {
    USD: { symbol: '$', rate: 1, prefix: true },
    EUR: { symbol: '€', rate: 0.92, prefix: true },
    GBP: { symbol: '£', rate: 0.79, prefix: true },
    SAR: { symbol: ' SAR', rate: 3.75, prefix: false },
  };

  // Authentic Catalog of 12 Marketplace Items
  const ITEMS = [
    {
      id: 1,
      title: 'NexaCRM — Multi-Tenant SaaS CRM, Invoicing & Client Portal',
      author: 'CodestarLab',
      category: 'PHP Scripts',
      subcategory: 'CRM & Invoicing',
      price: 59,
      extendedPrice: 249,
      supportPrice: 18,
      rating: 4.9,
      reviewsCount: 318,
      sales: 4210,
      badge: 'Best Seller',
      badgeClass: 'badge-bestseller',
      featured: true,
      dateAdded: '2026-12-10',
      lastUpdated: '18 Dec 2026',
      version: '4.2.1',
      image: 'assets/nexacrm.jpg',
      tags: ['PHP 8.3', 'Laravel', 'SaaS', 'Stripe'],
      compatibleBrowsers: 'Chrome, Firefox, Safari, Edge',
      softwareVersion: 'PHP 8.2 – 8.3, MySQL 8',
      filesIncluded: 'PHP, Blade, JS, CSS, SQL, Docs',
      demoUrl: 'https://demo.cavonmarket.com/nexacrm',
      summary: 'A production-ready multi-tenant CRM, project pipeline, and recurring invoicing suite built with Laravel 11. Includes Stripe/PayPal billing, white-label client portals, and automated tax PDF invoices.',
      features: [
        'Multi-tenant SaaS workspaces with custom domains',
        'Kanban deal pipeline with win probability forecasts',
        'Automated recurring invoices & Stripe webhooks',
        'Role-based permissions & full REST API',
        'Clean dark/light dashboard & RTL ready',
        'One-click web installer & thorough documentation',
      ],
      changelog: [
        { ver: 'v4.2.1', date: '18 Dec 2026', notes: 'Added PHP 8.3 compatibility, VAT invoice templates, and faster CSV import.' },
        { ver: 'v4.1.0', date: '02 Nov 2026', notes: 'Introduced team Slack notifications and client approval signatures.' },
        { ver: 'v4.0.0', date: '15 Sep 2026', notes: 'Major UI refresh with redesigned analytics cards and keyboard shortcuts.' },
      ],
      reviews: [
        { user: 'David K.', rating: 5, date: '14 Dec 2026', text: 'Replaced three separate SaaS tools for our agency. Cleanest Laravel codebase I have purchased all year.' },
        { user: 'Nadia R.', rating: 5, date: '29 Nov 2026', text: 'Setup took less than 15 minutes and support answered our custom webhook question within two hours.' },
      ],
      comments: [
        { user: 'Omar S.', date: '19 Dec 2026', text: 'Does it support Arabic RTL invoice PDFs?', reply: 'Yes! RTL layout and UTF-8 Arabic font rendering are bundled out of the box.' },
      ],
    },
    {
      id: 2,
      title: 'ShopFlow — Flutter eCommerce & Checkout Mobile App Kit',
      author: 'AppForge Studio',
      category: 'Mobile',
      subcategory: 'eCommerce Apps',
      price: 49,
      extendedPrice: 199,
      supportPrice: 15,
      rating: 4.8,
      reviewsCount: 204,
      sales: 2890,
      badge: 'Featured',
      badgeClass: 'badge-featured',
      featured: true,
      dateAdded: '2026-12-06',
      lastUpdated: '15 Dec 2026',
      version: '3.5.0',
      image: 'assets/shopflow.jpg',
      tags: ['Flutter', 'iOS', 'Android', 'eCommerce'],
      compatibleBrowsers: 'N/A (Native Mobile)',
      softwareVersion: 'Flutter 3.24+, Dart 3.5',
      filesIncluded: 'Dart Source, Figma Kit, Firebase Rules',
      demoUrl: 'https://demo.cavonmarket.com/shopflow',
      summary: '40+ pixel-accurate Flutter screens for iOS & Android shopping apps. Features smart product filtering, promo codes, Apple Pay / Stripe checkout, dark mode, and REST API adapters for WooCommerce or Shopify.',
      features: [
        '40+ modular screens with Riverpod state management',
        'WooCommerce, Shopify & custom REST API ready',
        'Complete cart, promo code & multi-step checkout',
        'Light & dark theme tokens matching Figma source',
        'Biometric login & push notification hooks',
        'Smooth 60fps micro-transitions across both platforms',
      ],
      changelog: [
        { ver: 'v3.5.0', date: '15 Dec 2026', notes: 'Updated for Flutter 3.24, added Apple Pay sheet, and improved skeleton loaders.' },
        { ver: 'v3.3.0', date: '20 Oct 2026', notes: 'Added RTL layout mirroring and multi-currency formatting helpers.' },
      ],
      reviews: [
        { user: 'Liam H.', rating: 5, date: '10 Dec 2026', text: 'Folder structure is spotless and the Figma files matched pixel for pixel.' },
      ],
      comments: [
        { user: 'Tariq A.', date: '12 Dec 2026', text: 'Can I connect this to Laravel backend?', reply: 'Absolutely — all API calls sit behind a single typed repository interface.' },
      ],
    },
    {
      id: 3,
      title: 'AI Support Chatbot & Knowledge Base Web Widget Plugin',
      author: 'NeuralKit',
      category: 'Plugins',
      subcategory: 'AI & Automation',
      price: 39,
      extendedPrice: 179,
      supportPrice: 12,
      rating: 4.9,
      reviewsCount: 162,
      sales: 1940,
      badge: 'Trending',
      badgeClass: 'badge-trending',
      featured: true,
      dateAdded: '2026-12-16',
      lastUpdated: '20 Dec 2026',
      version: '2.4.0',
      image: 'assets/ai-chatbot.jpg',
      tags: ['AI', 'JavaScript', 'SaaS', 'WordPress'],
      compatibleBrowsers: 'Chrome, Firefox, Safari, Edge',
      softwareVersion: 'Node 20+, ES2022, WP 6.7',
      filesIncluded: 'JS Widget, API Server, WP Plugin, Docs',
      demoUrl: 'https://demo.cavonmarket.com/ai-chatbot',
      summary: 'Drop-in AI customer support widget with instant knowledge-base indexing, human handoff, CSAT ratings, and real-time resolution analytics. Embeds in any site with a single 4KB script tag.',
      features: [
        'One-line script embed for HTML, React, Vue & WordPress',
        'Automatic PDF / URL / Markdown knowledge indexing',
        'Real-time CSAT analytics & deflection dashboard',
        'Multi-language detection with instant responses',
        'Seamless Slack / Email human agent handoff',
        'Custom brand colors, avatars, and greeting triggers',
      ],
      changelog: [
        { ver: 'v2.4.0', date: '20 Dec 2026', notes: 'Added citation link cards, voice input toggle, and reduced bundle to 4.1KB gzip.' },
      ],
      reviews: [
        { user: 'Sofia M.', rating: 5, date: '18 Dec 2026', text: 'Deflected over 60% of our repetitive billing tickets within the first week.' },
      ],
      comments: [],
    },
    {
      id: 4,
      title: 'BooklyPro — WordPress Appointment Booking & Calendar Suite',
      author: 'WPMatrix',
      category: 'WordPress',
      subcategory: 'Booking & Calendars',
      price: 42,
      extendedPrice: 185,
      supportPrice: 14,
      rating: 4.8,
      reviewsCount: 289,
      sales: 3650,
      badge: 'Best Seller',
      badgeClass: 'badge-bestseller',
      featured: true,
      dateAdded: '2026-11-28',
      lastUpdated: '12 Dec 2026',
      version: '5.1.2',
      image: 'assets/wp-booking.jpg',
      tags: ['WordPress', 'PHP 8.3', 'Booking', 'Stripe'],
      compatibleBrowsers: 'Chrome, Firefox, Safari, Edge',
      softwareVersion: 'WordPress 6.2 – 6.7',
      filesIncluded: 'PHP, JS, CSS, Gutenberg Blocks, POT',
      demoUrl: 'https://demo.cavonmarket.com/booklypro',
      summary: 'Complete scheduling and reservation engine for WordPress. Syncs seamlessly with Google Calendar, Outlook, Zoom, and Stripe deposits with automated email and SMS reminders.',
      features: [
        'Drag-and-drop service & staff availability matrix',
        'Two-way Google Calendar, Outlook & iCal sync',
        'Built-in Stripe, PayPal & WooCommerce checkout',
        'Gutenberg & Elementor booking widgets included',
        'Automated time-zone conversion for global clients',
        'Custom confirmation cards & intake form builder',
      ],
      changelog: [
        { ver: 'v5.1.2', date: '12 Dec 2026', notes: 'Verified WordPress 6.7 compatibility and added recurring group sessions.' },
      ],
      reviews: [
        { user: 'Hannah L.', rating: 5, date: '08 Dec 2026', text: 'Our clinic moved from Calendly to this plugin and saved hundreds per year.' },
      ],
      comments: [],
    },
    {
      id: 5,
      title: 'FormCraft JS — Visual Drag & Drop Form & Page Builder',
      author: 'ScriptWorks',
      category: 'JavaScript',
      subcategory: 'UI Builders',
      price: 34,
      extendedPrice: 149,
      supportPrice: 11,
      rating: 4.7,
      reviewsCount: 143,
      sales: 1620,
      badge: 'New',
      badgeClass: 'badge-new',
      featured: false,
      dateAdded: '2026-12-14',
      lastUpdated: '19 Dec 2026',
      version: '1.9.4',
      image: 'assets/formcraft.jpg',
      tags: ['JavaScript', 'React', 'Zero-Dep', 'HTML5'],
      compatibleBrowsers: 'Chrome, Firefox, Safari, Edge',
      softwareVersion: 'ES2022, TypeScript 5',
      filesIncluded: 'ESM/UMD Bundles, TypeScript, CSS, Demos',
      demoUrl: 'https://demo.cavonmarket.com/formcraft',
      summary: 'Embeddable drag-and-drop form and micro-landing page builder written in pure zero-dependency JavaScript with full TypeScript types and clean JSON schema export.',
      features: [
        'Zero external dependencies & tiny 28KB bundle',
        '22 ready-made input, rating, upload & layout blocks',
        'Conditional logic rules & multi-step wizard mode',
        'One-click clean HTML & JSON schema export',
        'Responsive desktop, tablet & mobile preview toggles',
        'Official React, Vue 3, and vanilla JS adapters',
      ],
      changelog: [
        { ver: 'v1.9.4', date: '19 Dec 2026', notes: 'Added keyboard drag accessibility and undo/redo history stack.' },
      ],
      reviews: [
        { user: 'Ben T.', rating: 5, date: '15 Dec 2026', text: 'Dropped right into our React SaaS app in an afternoon. Exported HTML is super clean.' },
      ],
      comments: [],
    },
    {
      id: 6,
      title: 'DineSync POS — Restaurant POS, KDS & QR Table Ordering Script',
      author: 'CodestarLab',
      category: 'PHP Scripts',
      subcategory: 'POS & Restaurants',
      price: 45,
      extendedPrice: 219,
      supportPrice: 15,
      rating: 4.9,
      reviewsCount: 198,
      sales: 2410,
      badge: 'Best Seller',
      badgeClass: 'badge-bestseller',
      featured: false,
      dateAdded: '2026-11-21',
      lastUpdated: '17 Dec 2026',
      version: '3.8.0',
      image: 'assets/dinesync.jpg',
      tags: ['PHP 8.3', 'Laravel', 'POS', 'SaaS'],
      compatibleBrowsers: 'Chrome, Firefox, Safari, Edge',
      softwareVersion: 'PHP 8.2 – 8.3, MySQL 8',
      filesIncluded: 'PHP, Laravel, JS, CSS, SQL, Thermal Print',
      demoUrl: 'https://demo.cavonmarket.com/dinesync',
      summary: 'Complete cloud restaurant POS with live Kitchen Display System, QR table menu ordering, split bills, multi-branch inventory, and ESC/POS thermal receipt printing.',
      features: [
        'Touch-friendly POS terminal & offline order queue',
        'Auto-generated QR codes for contactless table orders',
        'Real-time Kitchen Display System (KDS) with timers',
        'Recipe-level inventory & supplier purchase orders',
        'Multi-branch reporting with tax & tip breakdowns',
        'Supports ESC/POS thermal printers via WebUSB',
      ],
      changelog: [
        { ver: 'v3.8.0', date: '17 Dec 2026', notes: 'Added combo modifiers, ZATCA QR receipt support, and dark kitchen screen.' },
      ],
      reviews: [
        { user: 'Faisal A.', rating: 5, date: '11 Dec 2026', text: 'Deployed across 4 cafe branches in Riyadh. The QR table flow cut wait times dramatically.' },
      ],
      comments: [],
    },
    {
      id: 7,
      title: 'EduPulse LMS — Online Course & Live Classroom PHP Platform',
      author: 'ByteCraft',
      category: 'PHP Scripts',
      subcategory: 'LMS & Education',
      price: 52,
      extendedPrice: 229,
      supportPrice: 16,
      rating: 4.7,
      reviewsCount: 112,
      sales: 1380,
      badge: 'Featured',
      badgeClass: 'badge-featured',
      featured: false,
      dateAdded: '2026-11-12',
      lastUpdated: '05 Dec 2026',
      version: '2.7.2',
      image: null,
      mockCover: {
        theme: 'mock-theme-lms',
        kicker: 'PHP Laravel Script',
        title: 'EduPulse LMS',
        sub: 'Courses, quizzes, live classes & verified certificates',
        pills: ['Zoom Live', 'Quiz Engine'],
        bars: [35, 58, 44, 72, 85, 68, 94],
        barColor: '#2563eb',
        rows: [
          ['Active Students', '4,820'],
          ['Completion Rate', '88.4%'],
        ],
      },
      tags: ['PHP 8.3', 'Laravel', 'LMS', 'Stripe'],
      compatibleBrowsers: 'Chrome, Firefox, Safari, Edge',
      softwareVersion: 'PHP 8.2 – 8.3, MySQL',
      filesIncluded: 'PHP, Blade, JS, CSS, SQL, Docs',
      demoUrl: 'https://demo.cavonmarket.com/edupulse',
      summary: 'Launch an Udemy-style multi-instructor marketplace or branded corporate academy with DRM video streaming, interactive quizzes, assignments, and verifiable QR certificates.',
      features: [
        'Instructor dashboard with commission payouts',
        'Adaptive quizzes, timers & automated grading',
        'Zoom & Google Meet live session scheduling',
        'PDF certificate builder with QR verification',
        'Subscription bundles & coupon campaigns',
        'HLS video playback protection',
      ],
      changelog: [
        { ver: 'v2.7.2', date: '05 Dec 2026', notes: 'Improved video resume timestamps and instructor CSV reports.' },
      ],
      reviews: [
        { user: 'Priya S.', rating: 5, date: '01 Dec 2026', text: 'Great balance of rich LMS features without feeling bloated.' },
      ],
      comments: [],
    },
    {
      id: 8,
      title: 'ShieldGuard WP — Firewall, Malware Scanner & Login Hardening',
      author: 'SecurePress',
      category: 'WordPress',
      subcategory: 'Security & Firewall',
      price: 29,
      extendedPrice: 129,
      supportPrice: 10,
      rating: 4.8,
      reviewsCount: 256,
      sales: 3120,
      badge: 'Trending',
      badgeClass: 'badge-trending',
      featured: false,
      dateAdded: '2026-10-30',
      lastUpdated: '14 Dec 2026',
      version: '6.0.3',
      image: null,
      mockCover: {
        theme: 'mock-theme-security',
        kicker: 'WordPress Security',
        title: 'ShieldGuard',
        sub: 'Real-time WAF firewall, malware scan & 2FA protection',
        pills: ['100% Protected', 'WAF v6'],
        bars: [88, 65, 92, 54, 78, 96, 82],
        barColor: '#10b981',
        rows: [
          ['Threats Blocked', '1,492'],
          ['System Status', 'Clean'],
        ],
      },
      tags: ['WordPress', 'Security', 'PHP 8.3'],
      compatibleBrowsers: 'Chrome, Firefox, Safari, Edge',
      softwareVersion: 'WordPress 6.0 – 6.7',
      filesIncluded: 'PHP, JS, CSS, Signature DB',
      demoUrl: 'https://demo.cavonmarket.com/shieldguard',
      summary: 'Enterprise-grade WordPress security suite with zero performance drag. Includes Web Application Firewall, daily checksum malware scans, TOTP 2FA, and brute-force IP rate limiting.',
      features: [
        'Endpoint WAF blocking SQLi & XSS signatures',
        'Scheduled core, theme & plugin integrity scans',
        'Authenticator app 2FA & magic login links',
        'Country & IP range access control lists',
        'Tamper-evident audit activity timeline',
        'Email & Slack instant security alerts',
      ],
      changelog: [
        { ver: 'v6.0.3', date: '14 Dec 2026', notes: 'Updated malware signatures and added WebAuthn passkey support.' },
      ],
      reviews: [
        { user: 'Mark D.', rating: 5, date: '09 Dec 2026', text: 'Zero false positives on our WooCommerce checkout and super lightweight.' },
      ],
      comments: [],
    },
    {
      id: 9,
      title: 'FinKit HTML5 — Banking, Analytics & Financial UI Component Pack',
      author: 'Northstar UI',
      category: 'HTML5',
      subcategory: 'UI Templates',
      price: 24,
      extendedPrice: 99,
      supportPrice: 9,
      rating: 4.6,
      reviewsCount: 88,
      sales: 1140,
      badge: 'New',
      badgeClass: 'badge-new',
      featured: false,
      dateAdded: '2026-12-18',
      lastUpdated: '21 Dec 2026',
      version: '1.4.0',
      image: null,
      mockCover: {
        theme: 'mock-theme-finkit',
        kicker: 'HTML5 & CSS3 Kit',
        title: 'FinKit UI',
        sub: '65+ responsive fintech screens, charts & cards',
        pills: ['Zero Framework', 'WCAG AA'],
        bars: [42, 68, 55, 80, 62, 95, 74],
        barColor: '#0f766e',
        rows: [
          ['Net Balance', '$84,290'],
          ['Monthly ROI', '+14.8%'],
        ],
      },
      tags: ['HTML5', 'CSS', 'JavaScript'],
      compatibleBrowsers: 'Chrome, Firefox, Safari, Edge',
      softwareVersion: 'HTML5, CSS3, ES2022',
      filesIncluded: 'HTML, CSS, Vanilla JS, SVG Icons',
      demoUrl: 'https://demo.cavonmarket.com/finkit',
      summary: 'Clean, accessible HTML5 & Vanilla CSS UI kit built specifically for fintech startups, billing portals, crypto wallets, and executive reporting views.',
      features: [
        '65+ responsive screens with zero CSS framework bloat',
        'Crisp SVG chart, sparkline & card components',
        'CSS custom property theming for instant rebrands',
        'Accessible keyboard navigation & contrast checks',
        'Tabular numeric styling for financial tables',
        'RTL-compatible logical CSS properties',
      ],
      changelog: [
        { ver: 'v1.4.0', date: '21 Dec 2026', notes: 'Added virtual card reveal toggle and invoice print stylesheet.' },
      ],
      reviews: [
        { user: 'Elena G.', rating: 5, date: '19 Dec 2026', text: 'Refined typography and zero messy dependencies. Easy to drop into any backend.' },
      ],
      comments: [],
    },
    {
      id: 10,
      title: 'MotionCSS — 120+ Hardware-Accelerated Micro-Interaction Library',
      author: 'StudioKinetix',
      category: 'CSS',
      subcategory: 'Animations & Effects',
      price: 19,
      extendedPrice: 79,
      supportPrice: 7,
      rating: 4.8,
      reviewsCount: 94,
      sales: 1870,
      badge: 'New',
      badgeClass: 'badge-new',
      featured: false,
      dateAdded: '2026-12-03',
      lastUpdated: '16 Dec 2026',
      version: '2.2.0',
      image: null,
      mockCover: {
        theme: 'mock-theme-css',
        kicker: 'Pure CSS3 Library',
        title: 'MotionCSS',
        sub: 'Smooth 60fps buttons, loaders, cards & scroll reveals',
        pills: ['3.8KB Gzip', 'Reduced Motion'],
        bars: [50, 85, 62, 92, 48, 76, 98],
        barColor: '#06b6d4',
        rows: [
          ['Animations', '124 Classes'],
          ['Bundle Size', '3.8 KB'],
        ],
      },
      tags: ['CSS', 'HTML5', 'Zero-Dep'],
      compatibleBrowsers: 'Chrome, Firefox, Safari, Edge',
      softwareVersion: 'CSS3 Modern',
      filesIncluded: 'CSS, SCSS, Minified, Playground HTML',
      demoUrl: 'https://demo.cavonmarket.com/motioncss',
      summary: 'A tasteful collection of 124 pure CSS hover transitions, button presses, skeleton shimmers, and scroll-triggered entrances built for high frame rates and prefers-reduced-motion compliance.',
      features: [
        '124 composable CSS utility classes & SCSS mixins',
        'Respects prefers-reduced-motion automatically',
        'Interactive copy-paste documentation playground',
        'GPU-composited transform & opacity keyframes only',
        'Works with React, Vue, Svelte, WordPress & static HTML',
      ],
      changelog: [
        { ver: 'v2.2.0', date: '16 Dec 2026', notes: 'Added CSS scroll-driven reveal presets and improved easing curves.' },
      ],
      reviews: [
        { user: 'Chris P.', rating: 5, date: '12 Dec 2026', text: 'Tasteful, subtle animations that immediately elevate UI polish without feeling gimmicky.' },
      ],
      comments: [],
    },
    {
      id: 11,
      title: 'SwiftPay Wallet — Multi-Currency Fintech & P2P Transfer App Kit',
      author: 'AppForge Studio',
      category: 'Mobile',
      subcategory: 'Fintech & Wallets',
      price: 54,
      extendedPrice: 239,
      supportPrice: 17,
      rating: 4.9,
      reviewsCount: 131,
      sales: 1520,
      badge: 'Featured',
      badgeClass: 'badge-featured',
      featured: false,
      dateAdded: '2026-11-18',
      lastUpdated: '10 Dec 2026',
      version: '2.1.0',
      image: null,
      mockCover: {
        theme: 'mock-theme-wallet',
        kicker: 'Flutter & SwiftUI',
        title: 'SwiftPay',
        sub: 'Digital wallet, virtual cards & instant QR transfers',
        pills: ['Biometric', 'Multi-FX'],
        bars: [64, 48, 75, 92, 80, 68, 95],
        barColor: '#82b440',
        rows: [
          ['FX Rates', 'Live API'],
          ['Transfers', 'Instant'],
        ],
      },
      tags: ['Flutter', 'iOS', 'Android', 'Security'],
      compatibleBrowsers: 'N/A (Native Mobile)',
      softwareVersion: 'Flutter 3.24+, Dart 3.5',
      filesIncluded: 'Dart Source, Figma Kit, API Spec',
      demoUrl: 'https://demo.cavonmarket.com/swiftpay',
      summary: 'Complete mobile banking & digital wallet UI kit supporting virtual cards, instant P2P QR payments, multi-currency FX conversion, and biometric PIN lock.',
      features: [
        '35+ fintech screens including virtual card controls',
        'QR scan-to-pay & contact quick-send flows',
        'Real-time FX rate converter & fee breakdown',
        'FaceID / TouchID & PIN pad security screens',
        'Exportable statement receipts & spending analytics',
      ],
      changelog: [
        { ver: 'v2.1.0', date: '10 Dec 2026', notes: 'Added SAR/EUR/GBP preset currency flags and haptic feedback.' },
      ],
      reviews: [
        { user: 'Youssef B.', rating: 5, date: '03 Dec 2026', text: 'Saved our engineering team at least six weeks of mobile UI work.' },
      ],
      comments: [],
    },
    {
      id: 12,
      title: 'TaskFlow JS — Kanban Board, Gantt Timeline & Sprint Plugin',
      author: 'ScriptWorks',
      category: 'JavaScript',
      subcategory: 'Project Management',
      price: 36,
      extendedPrice: 159,
      supportPrice: 12,
      rating: 4.5,
      reviewsCount: 76,
      sales: 980,
      badge: 'Trending',
      badgeClass: 'badge-trending',
      featured: false,
      dateAdded: '2026-12-08',
      lastUpdated: '18 Dec 2026',
      version: '1.6.1',
      image: null,
      mockCover: {
        theme: 'mock-theme-kanban',
        kicker: 'JS Component Plugin',
        title: 'TaskFlow JS',
        sub: 'Drag-drop Kanban, swimlanes & Gantt sprint bars',
        pills: ['TypeScript', 'RTL Ready'],
        bars: [30, 52, 74, 60, 88, 70, 82],
        barColor: '#4f46e5',
        rows: [
          ['Sprint 14', '82% Done'],
          ['Open Tasks', '14'],
        ],
      },
      tags: ['JavaScript', 'React', 'SaaS'],
      compatibleBrowsers: 'Chrome, Firefox, Safari, Edge',
      softwareVersion: 'TypeScript 5, ES2022',
      filesIncluded: 'ESM/CJS, React Hook, CSS, Docs',
      demoUrl: 'https://demo.cavonmarket.com/taskflow',
      summary: 'High-performance project planning library combining Trello-style Kanban boards, sprint swimlanes, and interactive Gantt timelines with virtualized rendering for 10,000+ tasks.',
      features: [
        'Virtualized columns handling 10,000+ cards smoothly',
        'Multi-select card dragging & touch mobile support',
        'Interactive Gantt dependency lines & milestones',
        'Built-in filtering, assignee avatars & priority labels',
        'Framework-agnostic core with React wrapper',
      ],
      changelog: [
        { ver: 'v1.6.1', date: '18 Dec 2026', notes: 'Fixed touch scrolling inertia on iOS Safari and added keyboard move.' },
      ],
      reviews: [
        { user: 'Kevin W.', rating: 5, date: '14 Dec 2026', text: 'Smooth even with huge backlogs. Worth every dollar.' },
      ],
      comments: [],
    },
  ];

  // Application State (persisted where appropriate)
  const state = {
    currency: loadJSON('cavon_currency', 'USD'),
    cart: loadJSON('cavon_cart', []),
    wishlist: loadJSON('cavon_wishlist', []),
    user: loadJSON('cavon_user', null),
    promoApplied: false,
    category: 'All',
    searchQuery: '',
    priceMin: null,
    priceMax: null,
    minRating: 0,
    selectedTag: null,
    sortBy: 'bestsellers',
    viewMode: 'grid',
    activeItemId: null,
    activeDetailTab: 'details',
    selectedLicense: 'regular',
    extendSupport: false,
    previewItemId: null,
    authMode: 'signin',
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage quota issues
    }
  }

  function formatMoney(usdAmount) {
    const cfg = CURRENCIES[state.currency] || CURRENCIES.USD;
    const converted = Math.round(usdAmount * cfg.rate);
    return cfg.prefix
      ? `${cfg.symbol}${converted.toLocaleString()}`
      : `${converted.toLocaleString()}${cfg.symbol}`;
  }

  function formatSales(n) {
    return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : String(n);
  }

  function renderStars(rating) {
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[m]));
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span style="color:#a8df65;">✓</span><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 180ms, transform 180ms';
      setTimeout(() => toast.remove(), 200);
    }, 3000);
  }

  // Render Cover Media (Generated JPG OR Crisp Miniature UI Artwork)
  function renderItemMedia(item, altSuffix = '') {
    if (item.image) {
      return `<img src="${item.image}" alt="${escapeHTML(item.title)}${altSuffix}" decoding="async">`;
    }
    const mc = item.mockCover;
    const barsHTML = mc.bars
      .map((h) => `<span style="height:${h}%;background:${mc.barColor};"></span>`)
      .join('');
    const rowsHTML = mc.rows
      .map(([k, v]) => `<div class="mock-row"><span>${escapeHTML(k)}</span><span>${escapeHTML(v)}</span></div>`)
      .join('');
    const pillsHTML = mc.pills
      .map((p) => `<span class="mock-pill">${escapeHTML(p)}</span>`)
      .join('');

    return `
      <div class="mock-cover ${mc.theme}" aria-label="${escapeHTML(item.title)} preview">
        <div class="mock-cover-left">
          <span class="mock-cover-kicker">${escapeHTML(mc.kicker)}</span>
          <span class="mock-cover-title">${escapeHTML(mc.title)}</span>
          <span class="mock-cover-sub">${escapeHTML(mc.sub)}</span>
          <div class="mock-cover-pills">${pillsHTML}</div>
        </div>
        <div class="mock-ui-frame" aria-hidden="true">
          <div class="mock-ui-dots"><span></span><span></span><span></span></div>
          <div class="mock-bars">${barsHTML}</div>
          ${rowsHTML}
        </div>
      </div>
    `;
  }

  // Render Product Card HTML
  function createProductCardHTML(item) {
    const isSaved = state.wishlist.includes(item.id);
    const badgeHTML = item.badge
      ? `<span class="product-badge ${item.badgeClass}">${escapeHTML(item.badge)}</span>`
      : '';
    const tagsHTML = item.tags
      .slice(0, 3)
      .map((t) => `<span class="tech-tag">${escapeHTML(t)}</span>`)
      .join('');
    const featuresHTML = item.features
      .slice(0, 3)
      .map((f) => `<li>${escapeHTML(f)}</li>`)
      .join('');

    return `
      <article class="product-card" data-item-id="${item.id}">
        <div class="product-media" data-open-item="${item.id}">
          ${badgeHTML}
          ${renderItemMedia(item)}
          <div class="media-overlay">
            <button type="button" class="overlay-btn" data-preview-item="${item.id}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              Live Preview
            </button>
            <button type="button" class="overlay-btn" data-open-item="${item.id}">Details</button>
          </div>
        </div>

        <div class="product-body">
          <button type="button" class="product-title" data-open-item="${item.id}">${escapeHTML(item.title)}</button>
          <div class="product-author">
            by <strong>${escapeHTML(item.author)}</strong> in <span class="cat-text">${escapeHTML(item.category)}</span>
          </div>
          <ul class="product-features-list">${featuresHTML}</ul>
          <div class="product-tags-row">${tagsHTML}</div>
        </div>

        <div class="product-footer">
          <div class="product-meta-left">
            <div class="product-price tabular-nums">${formatMoney(item.price)}</div>
            <div class="product-rating-sales">
              <span class="stars" title="${item.rating} out of 5">${renderStars(item.rating)}</span>
              <span class="tabular-nums">(${item.reviewsCount})</span>
              <span>·</span>
              <span class="tabular-nums">${formatSales(item.sales)} Sales</span>
            </div>
            <div class="list-updated-note">Updated ${escapeHTML(item.lastUpdated)}</div>
          </div>
          <div class="product-actions">
            <button
              type="button"
              class="card-icon-btn ${isSaved ? 'is-wishlisted' : ''}"
              data-toggle-wishlist="${item.id}"
              aria-label="${isSaved ? 'Remove from wishlist' : 'Add to wishlist'}"
              title="${isSaved ? 'Saved in wishlist' : 'Save to wishlist'}"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <button
              type="button"
              class="card-icon-btn card-cart-btn"
              data-quick-cart="${item.id}"
              aria-label="Add ${escapeHTML(item.title)} to cart"
              title="Add to cart"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // Filtering & Sorting Logic
  function getFilteredItems() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = ITEMS.filter((item) => {
      if (state.category !== 'All' && item.category !== state.category) return false;
      if (q) {
        const hay = `${item.title} ${item.author} ${item.category} ${item.subcategory} ${item.tags.join(' ')} ${item.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (state.priceMin !== null && item.price < state.priceMin) return false;
      if (state.priceMax !== null && item.price > state.priceMax) return false;
      if (state.minRating > 0 && item.rating < state.minRating) return false;
      if (state.selectedTag && !item.tags.includes(state.selectedTag)) return false;
      return true;
    });

    filtered.sort((a, b) => {
      switch (state.sortBy) {
        case 'rating':
          return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
        case 'newest':
          return new Date(b.dateAdded) - new Date(a.dateAdded);
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'bestsellers':
        default:
          return b.sales - a.sales;
      }
    });

    return filtered;
  }

  // Render All Dynamic Currency Prices in Static Markup
  function updateStaticPrices() {
    document.querySelectorAll('[data-price-usd]').forEach((el) => {
      const usd = Number(el.getAttribute('data-price-usd'));
      el.textContent = formatMoney(usd);
    });
  }

  // Render Featured Bestsellers Row
  function renderFeatured() {
    const grid = document.getElementById('featured-grid');
    const featured = ITEMS.filter((i) => i.featured);
    grid.innerHTML = featured.map(createProductCardHTML).join('');
  }

  // Render Sidebar Categories & Tags
  function renderSidebar() {
    const categories = ['All', 'PHP Scripts', 'WordPress', 'Mobile', 'JavaScript', 'HTML5', 'Plugins', 'CSS'];
    const catContainer = document.getElementById('sidebar-categories');
    catContainer.innerHTML = categories
      .map((cat) => {
        const count = cat === 'All' ? ITEMS.length : ITEMS.filter((i) => i.category === cat).length;
        const active = state.category === cat ? 'is-active' : '';
        return `
          <button type="button" class="filter-cat-btn ${active}" data-filter-cat="${cat}">
            <span>${cat === 'All' ? 'All Items' : escapeHTML(cat)}</span>
            <span class="filter-count tabular-nums">${count}</span>
          </button>
        `;
      })
      .join('');

    // Mobile nav categories too
    const mobileCats = document.getElementById('mobile-cat-links');
    mobileCats.innerHTML = categories
      .map((cat) => {
        const active = state.category === cat ? 'is-active' : '';
        return `<button type="button" class="mobile-nav-link ${active}" data-mobile-cat="${cat}">${cat === 'All' ? 'All Items' : escapeHTML(cat)}</button>`;
      })
      .join('');

    // Unique tech tags
    const tagSet = new Set();
    ITEMS.forEach((i) => i.tags.forEach((t) => tagSet.add(t)));
    const tags = Array.from(tagSet);
    const tagWrap = document.getElementById('sidebar-tags');
    tagWrap.innerHTML = tags
      .map((t) => {
        const active = state.selectedTag === t ? 'is-active' : '';
        return `<button type="button" class="filter-tag-btn ${active}" data-filter-tag="${escapeHTML(t)}">${escapeHTML(t)}</button>`;
      })
      .join('');
  }

  // Render Active Filter Chips
  function renderActiveChips() {
    const bar = document.getElementById('active-filters-bar');
    const chips = [];
    if (state.category !== 'All') {
      chips.push(`<span class="active-chip">Category: ${escapeHTML(state.category)} <button type="button" data-remove-filter="category" aria-label="Remove category filter">×</button></span>`);
    }
    if (state.searchQuery.trim()) {
      chips.push(`<span class="active-chip">Search: "${escapeHTML(state.searchQuery.trim())}" <button type="button" data-remove-filter="search" aria-label="Remove search filter">×</button></span>`);
    }
    if (state.priceMin !== null || state.priceMax !== null) {
      const label = `${state.priceMin !== null ? formatMoney(state.priceMin) : 'Any'} – ${state.priceMax !== null ? formatMoney(state.priceMax) : 'Any'}`;
      chips.push(`<span class="active-chip">Price: ${label} <button type="button" data-remove-filter="price" aria-label="Remove price filter">×</button></span>`);
    }
    if (state.minRating > 0) {
      chips.push(`<span class="active-chip">Rating: ${state.minRating}+ ★ <button type="button" data-remove-filter="rating" aria-label="Remove rating filter">×</button></span>`);
    }
    if (state.selectedTag) {
      chips.push(`<span class="active-chip">Tech: ${escapeHTML(state.selectedTag)} <button type="button" data-remove-filter="tag" aria-label="Remove tech tag filter">×</button></span>`);
    }
    bar.innerHTML = chips.join('');
  }

  // Sync Active States Across Subnav & Category Cards
  function syncCategoryHighlight() {
    document.querySelectorAll('.cat-nav-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.category === state.category);
    });
    document.querySelectorAll('.category-card').forEach((card) => {
      card.classList.toggle('is-active', card.dataset.cat === state.category);
    });
    document.getElementById('hero-category-select').value = state.category;
  }

  // Render Catalog Grid / List
  function renderCatalog() {
    const items = getFilteredItems();
    const grid = document.getElementById('catalog-grid');
    grid.classList.toggle('is-list-view', state.viewMode === 'list');

    document.getElementById('results-count').innerHTML = `Showing <strong>${items.length}</strong> of ${ITEMS.length} items`;

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="var(--text-light)" stroke-width="1.6" style="margin:0 auto;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <h3>No matching scripts found</h3>
          <p>Try adjusting your search keywords, clearing a technology tag, or expanding the price range.</p>
          <button type="button" class="btn btn-primary" id="empty-reset-btn">Reset all filters</button>
        </div>
      `;
    } else {
      grid.innerHTML = items.map(createProductCardHTML).join('');
    }

    renderSidebar();
    renderActiveChips();
    syncCategoryHighlight();
  }

  function refreshAllViews() {
    updateStaticPrices();
    renderFeatured();
    renderCatalog();
    renderCart();
    renderWishlist();
    updateHeaderBadges();
    updateUserUI();
  }

  function updateHeaderBadges() {
    const cartBadge = document.getElementById('cart-badge');
    cartBadge.textContent = String(state.cart.length);
    cartBadge.classList.toggle('is-empty', state.cart.length === 0);

    const wishBadge = document.getElementById('wishlist-badge');
    wishBadge.textContent = String(state.wishlist.length);
    wishBadge.classList.toggle('is-empty', state.wishlist.length === 0);
  }

  function updateUserUI() {
    const label = document.getElementById('user-pill-label');
    const avatar = document.getElementById('user-avatar-dot');
    if (state.user) {
      const firstName = state.user.name.split(' ')[0];
      label.textContent = firstName;
      avatar.textContent = firstName.charAt(0).toUpperCase();
    } else {
      label.textContent = 'Sign In';
      avatar.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
    }
  }

  // Cart Actions
  function addToCart(itemId, license = 'regular', extendedSupport = false) {
    const item = ITEMS.find((i) => i.id === itemId);
    if (!item) return;

    const existing = state.cart.find((c) => c.id === itemId && c.license === license);
    if (existing) {
      existing.extendedSupport = existing.extendedSupport || extendedSupport;
      showToast(`Updated "${item.title.split('—')[0].trim()}" in cart.`);
    } else {
      state.cart.push({
        id: item.id,
        license,
        extendedSupport,
      });
      showToast(`Added "${item.title.split('—')[0].trim()}" to cart.`);
    }
    saveJSON('cavon_cart', state.cart);
    renderCart();
    updateHeaderBadges();
  }

  function removeFromCart(index) {
    state.cart.splice(index, 1);
    saveJSON('cavon_cart', state.cart);
    renderCart();
    updateHeaderBadges();
  }

  function calcCartTotals() {
    let subtotal = 0;
    state.cart.forEach((entry) => {
      const item = ITEMS.find((i) => i.id === entry.id);
      if (!item) return;
      subtotal += entry.license === 'extended' ? item.extendedPrice : item.price;
      if (entry.extendedSupport) subtotal += item.supportPrice;
    });
    const discount = state.promoApplied ? Math.round(subtotal * 0.2) : 0;
    return { subtotal, discount, total: Math.max(0, subtotal - discount) };
  }

  function renderCart() {
    const body = document.getElementById('cart-drawer-body');
    const footer = document.getElementById('cart-drawer-footer');
    document.getElementById('cart-drawer-count').textContent = String(state.cart.length);

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div class="empty-state" style="border:none;padding:48px 16px;">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--text-light)" stroke-width="1.6" style="margin:0 auto;"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <h3>Your cart is empty</h3>
          <p>Explore our marketplace to add PHP scripts, WordPress plugins, or mobile app kits.</p>
          <button type="button" class="btn btn-primary" data-close-drawer="cart-drawer">Browse Items</button>
        </div>
      `;
      footer.style.display = 'none';
      return;
    }

    footer.style.display = 'block';
    body.innerHTML = state.cart
      .map((entry, idx) => {
        const item = ITEMS.find((i) => i.id === entry.id);
        if (!item) return '';
        const base = entry.license === 'extended' ? item.extendedPrice : item.price;
        const linePrice = base + (entry.extendedSupport ? item.supportPrice : 0);
        return `
          <div class="drawer-item">
            <div class="drawer-item-thumb">${renderItemMedia(item)}</div>
            <div style="min-width:0;">
              <div class="drawer-item-title">${escapeHTML(item.title)}</div>
              <div class="drawer-item-meta">${entry.license === 'extended' ? 'Extended License' : 'Regular License'}${entry.extendedSupport ? ' + 12m Support' : ''}</div>
              <div class="drawer-item-controls">
                <span class="drawer-item-price tabular-nums">${formatMoney(linePrice)}</span>
                <button type="button" class="drawer-item-remove" data-remove-cart="${idx}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const { subtotal, discount, total } = calcCartTotals();
    document.getElementById('cart-subtotal').textContent = formatMoney(subtotal);
    document.getElementById('cart-discount').textContent = `-${formatMoney(discount)}`;
    document.getElementById('cart-discount-row').style.display = state.promoApplied ? 'flex' : 'none';
    document.getElementById('cart-total').textContent = formatMoney(total);
  }

  // Wishlist Actions
  function toggleWishlist(itemId) {
    const idx = state.wishlist.indexOf(itemId);
    const item = ITEMS.find((i) => i.id === itemId);
    if (idx === -1) {
      state.wishlist.push(itemId);
      if (item) showToast(`Saved "${item.title.split('—')[0].trim()}" to wishlist.`);
    } else {
      state.wishlist.splice(idx, 1);
      if (item) showToast('Removed item from wishlist.');
    }
    saveJSON('cavon_wishlist', state.wishlist);
    renderFeatured();
    renderCatalog();
    renderWishlist();
    updateHeaderBadges();
  }

  function renderWishlist() {
    const body = document.getElementById('wishlist-drawer-body');
    document.getElementById('wishlist-drawer-count').textContent = String(state.wishlist.length);

    if (state.wishlist.length === 0) {
      body.innerHTML = `
        <div class="empty-state" style="border:none;padding:48px 16px;">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--text-light)" stroke-width="1.6" style="margin:0 auto;"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <h3>No saved items yet</h3>
          <p>Tap the heart icon on any script or plugin to bookmark it for later comparison.</p>
        </div>
      `;
      return;
    }

    body.innerHTML = state.wishlist
      .map((id) => {
        const item = ITEMS.find((i) => i.id === id);
        if (!item) return '';
        return `
          <div class="drawer-item">
            <div class="drawer-item-thumb">${renderItemMedia(item)}</div>
            <div style="min-width:0;">
              <div class="drawer-item-title">${escapeHTML(item.title)}</div>
              <div class="drawer-item-meta">by ${escapeHTML(item.author)} · ${escapeHTML(item.category)}</div>
              <div class="drawer-item-controls">
                <span class="drawer-item-price tabular-nums">${formatMoney(item.price)}</span>
                <div style="display:flex;gap:8px;">
                  <button type="button" class="btn btn-primary btn-sm" style="min-height:28px;padding:0 10px;font-size:11.5px;" data-move-cart="${item.id}">Add to Cart</button>
                  <button type="button" class="drawer-item-remove" data-toggle-wishlist="${item.id}">Remove</button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // Open / Close Overlays
  function openOverlay(id) {
    document.getElementById(id).classList.add('is-open');
    document.getElementById(id).setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeOverlay(id) {
    document.getElementById(id).classList.remove('is-open');
    document.getElementById(id).setAttribute('aria-hidden', 'true');
    const anyOpen = document.querySelector('.modal.is-open, .slide-drawer.is-open, .mobile-nav-drawer.is-open');
    if (!anyOpen) document.body.classList.remove('modal-open');
  }

  function closeAllOverlays() {
    document.querySelectorAll('.modal.is-open, .slide-drawer.is-open, .mobile-nav-drawer.is-open').forEach((el) => {
      el.classList.remove('is-open');
      el.setAttribute('aria-hidden', 'true');
    });
    document.body.classList.remove('modal-open');
  }

  // Item Detail Modal Rendering
  function openItemDetail(itemId) {
    const item = ITEMS.find((i) => i.id === itemId);
    if (!item) return;

    state.activeItemId = item.id;
    state.activeDetailTab = 'details';
    state.selectedLicense = 'regular';
    state.extendSupport = false;

    document.getElementById('detail-breadcrumb').textContent = `Home > ${item.category} > ${item.subcategory}`;
    document.getElementById('detail-title').textContent = item.title;
    renderItemDetailBody(item);
    openOverlay('item-modal');
  }

  function renderItemDetailBody(item) {
    const basePrice = state.selectedLicense === 'extended' ? item.extendedPrice : item.price;
    const total = basePrice + (state.extendSupport ? item.supportPrice : 0);
    const isSaved = state.wishlist.includes(item.id);

    const featuresHTML = item.features
      .map(
        (f) => `
          <div class="feature-check-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            <span>${escapeHTML(f)}</span>
          </div>
        `
      )
      .join('');

    const reviewsHTML = item.reviews
      .map(
        (r) => `
          <div class="review-card">
            <div class="review-header">
              <strong>${escapeHTML(r.user)}</strong>
              <span style="color:var(--text-muted);">${escapeHTML(r.date)}</span>
            </div>
            <div class="stars" style="margin-bottom:5px;">${renderStars(r.rating)}</div>
            <p style="font-size:13px;">${escapeHTML(r.text)}</p>
          </div>
        `
      )
      .join('');

    const commentsHTML = item.comments.length
      ? item.comments
          .map(
            (c) => `
              <div class="review-card">
                <div class="review-header"><strong>${escapeHTML(c.user)}</strong><span style="color:var(--text-muted);">${escapeHTML(c.date)}</span></div>
                <p style="font-size:13px;margin-bottom:8px;">${escapeHTML(c.text)}</p>
                ${c.reply ? `<div style="padding:8px 12px;border-left:3px solid var(--cavon-green);background:#fff;font-size:12.5px;"><strong>${escapeHTML(item.author)} (Author):</strong> ${escapeHTML(c.reply)}</div>` : ''}
              </div>
            `
          )
          .join('')
      : `<p style="color:var(--text-muted);font-size:13px;">No pre-sale comments yet. Ask the author a question below.</p>`;

    const changelogHTML = item.changelog
      .map(
        (log) => `
          <div class="changelog-entry">
            <div style="margin-bottom:4px;">
              <span class="changelog-ver">${escapeHTML(log.ver)}</span>
              <span style="font-size:12px;color:var(--text-muted);">${escapeHTML(log.date)}</span>
            </div>
            <p style="font-size:13px;">${escapeHTML(log.notes)}</p>
          </div>
        `
      )
      .join('');

    const body = document.getElementById('item-modal-body');
    body.innerHTML = `
      <div class="detail-grid">
        <div>
          <div class="detail-preview-frame">${renderItemMedia(item)}</div>
          <div class="detail-preview-actions">
            <div style="display:flex;align-items:center;gap:10px;font-size:13px;">
              <span class="stars">${renderStars(item.rating)}</span>
              <strong>${item.rating}</strong>
              <span style="color:var(--text-muted);">(${item.reviewsCount} reviews)</span>
              <span style="color:var(--text-light);">·</span>
              <span class="tabular-nums"><strong>${item.sales.toLocaleString()}</strong> sales</span>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-blue btn-sm" data-preview-item="${item.id}">Live Preview</button>
              <button type="button" class="btn btn-secondary btn-sm" data-toggle-wishlist="${item.id}">
                ${isSaved ? '♥ Saved' : '♡ Save'}
              </button>
            </div>
          </div>

          <div class="detail-tabs" role="tablist">
            <button type="button" class="detail-tab-btn ${state.activeDetailTab === 'details' ? 'is-active' : ''}" data-detail-tab="details">Item Details</button>
            <button type="button" class="detail-tab-btn ${state.activeDetailTab === 'reviews' ? 'is-active' : ''}" data-detail-tab="reviews">Reviews (${item.reviews.length})</button>
            <button type="button" class="detail-tab-btn ${state.activeDetailTab === 'comments' ? 'is-active' : ''}" data-detail-tab="comments">Comments (${item.comments.length})</button>
            <button type="button" class="detail-tab-btn ${state.activeDetailTab === 'changelog' ? 'is-active' : ''}" data-detail-tab="changelog">Changelog</button>
          </div>

          <div class="detail-tab-panel ${state.activeDetailTab === 'details' ? 'is-active' : ''}">
            <h3 style="font-size:16px;margin-bottom:8px;">Overview</h3>
            <p style="font-size:14px;line-height:1.65;margin-bottom:16px;">${escapeHTML(item.summary)}</p>
            <h3 style="font-size:16px;margin-bottom:6px;">Key Features</h3>
            <div class="feature-checklist">${featuresHTML}</div>
            <div class="product-tags-row">
              ${item.tags.map((t) => `<span class="tech-tag">${escapeHTML(t)}</span>`).join('')}
            </div>
          </div>

          <div class="detail-tab-panel ${state.activeDetailTab === 'reviews' ? 'is-active' : ''}">
            ${reviewsHTML}
            <form id="review-form" style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border-light);">
              <h4 style="font-size:14px;margin-bottom:10px;">Write a review</h4>
              <div class="form-field">
                <label for="review-rating">Rating</label>
                <select id="review-rating" class="form-control">
                  <option value="5">★★★★★ (5/5) — Excellent</option>
                  <option value="4">★★★★☆ (4/5) — Good</option>
                  <option value="3">★★★☆☆ (3/5) — Average</option>
                </select>
              </div>
              <div class="form-field">
                <label for="review-text">Your Feedback</label>
                <textarea id="review-text" class="form-control" placeholder="Share how this script performed for your project..." required></textarea>
              </div>
              <button type="submit" class="btn btn-secondary btn-sm">Post Review</button>
            </form>
          </div>

          <div class="detail-tab-panel ${state.activeDetailTab === 'comments' ? 'is-active' : ''}">
            ${commentsHTML}
            <form id="comment-form" style="margin-top:14px;">
              <div class="form-field">
                <label for="comment-text">Ask a pre-sale question</label>
                <textarea id="comment-text" class="form-control" placeholder="Ask about compatibility, licensing, or setup..." required></textarea>
              </div>
              <button type="submit" class="btn btn-secondary btn-sm">Post Comment</button>
            </form>
          </div>

          <div class="detail-tab-panel ${state.activeDetailTab === 'changelog' ? 'is-active' : ''}">
            ${changelogHTML}
          </div>
        </div>

        <!-- Sticky Purchase Rail -->
        <aside>
          <div class="purchase-box">
            <div class="purchase-box-top">
              <div class="license-price-row">
                <select id="detail-license-select" class="license-select" aria-label="Select license type">
                  <option value="regular" ${state.selectedLicense === 'regular' ? 'selected' : ''}>Regular License</option>
                  <option value="extended" ${state.selectedLicense === 'extended' ? 'selected' : ''}>Extended License</option>
                </select>
                <span class="purchase-total-price tabular-nums" id="detail-total-price">${formatMoney(total)}</span>
              </div>

              <ul class="license-perks">
                <li>✓ Quality checked by Cavon engineers</li>
                <li>✓ Future updates included for life</li>
                <li>✓ ${state.selectedLicense === 'extended' ? 'Allows end product resale / SaaS charging' : 'Use in a single end product (free to users)'}</li>
              </ul>

              <label class="support-addon">
                <input type="checkbox" id="detail-support-check" ${state.extendSupport ? 'checked' : ''}>
                <span>
                  <strong>Extend support to 12 months</strong><br>
                  <span style="color:var(--text-muted);">6 months included · Add 6 more for ${formatMoney(item.supportPrice)}</span>
                </span>
              </label>

              <div class="purchase-cta-stack">
                <button type="button" class="btn btn-primary btn-lg btn-block" id="detail-add-cart-btn">Add to Cart — ${formatMoney(total)}</button>
                <button type="button" class="btn btn-secondary btn-block" data-preview-item="${item.id}">Open Live Preview</button>
              </div>
            </div>
          </div>

          <div class="meta-table-box">
            <div class="meta-row"><span class="meta-label">Author</span><span class="meta-val"><strong>${escapeHTML(item.author)}</strong></span></div>
            <div class="meta-row"><span class="meta-label">Last Update</span><span class="meta-val">${escapeHTML(item.lastUpdated)}</span></div>
            <div class="meta-row"><span class="meta-label">Version</span><span class="meta-val">${escapeHTML(item.version)}</span></div>
            <div class="meta-row"><span class="meta-label">Browsers</span><span class="meta-val">${escapeHTML(item.compatibleBrowsers)}</span></div>
            <div class="meta-row"><span class="meta-label">Software</span><span class="meta-val">${escapeHTML(item.softwareVersion)}</span></div>
            <div class="meta-row"><span class="meta-label">Files Included</span><span class="meta-val">${escapeHTML(item.filesIncluded)}</span></div>
          </div>
        </aside>
      </div>
    `;
  }

  // Live Preview Fullscreen Modal
  function openLivePreview(itemId) {
    const item = ITEMS.find((i) => i.id === itemId);
    if (!item) return;

    state.previewItemId = item.id;
    document.getElementById('preview-item-name').textContent = item.title;
    document.getElementById('preview-url').textContent = item.demoUrl;
    document.getElementById('preview-buy-btn').textContent = `Buy now (${formatMoney(item.price)})`;

    const vp = document.getElementById('preview-viewport');
    vp.classList.remove('is-tablet', 'is-mobile');
    document.querySelectorAll('.device-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.device === 'desktop'));

    document.getElementById('preview-canvas').innerHTML = `
      <div style="background:#f8fafc;">
        <div style="aspect-ratio:16/9;max-height:430px;width:100%;overflow:hidden;border-bottom:1px solid #e2e8f0;">
          ${renderItemMedia(item)}
        </div>
        <div style="padding:24px;background:#ffffff;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
            <div>
              <h3 style="font-size:20px;margin-bottom:4px;">${escapeHTML(item.title)}</h3>
              <p style="font-size:13px;color:#64748b;">Interactive Preview Mode · Version ${escapeHTML(item.version)} by ${escapeHTML(item.author)}</p>
            </div>
            <span style="padding:4px 10px;border-radius:99px;background:#f0f7e6;color:#4c751a;font-size:12px;font-weight:700;">Live Sandbox Demo</span>
          </div>
          <p style="font-size:14px;color:#475569;line-height:1.6;margin-bottom:16px;">${escapeHTML(item.summary)}</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
            ${item.features.map((f) => `<div style="padding:10px 12px;border:1px solid #e2e8f0;border-radius:6px;font-size:13px;background:#f8fafc;">✓ ${escapeHTML(f)}</div>`).join('')}
          </div>
        </div>
      </div>
    `;
    openOverlay('preview-modal');
  }

  // Search Autocomplete Suggestions
  function updateSearchSuggestions() {
    const input = document.getElementById('hero-search-input');
    const box = document.getElementById('search-suggestions');
    const q = input.value.trim().toLowerCase();

    if (q.length < 1) {
      box.classList.remove('is-visible');
      box.innerHTML = '';
      return;
    }

    const matches = ITEMS.filter((i) =>
      `${i.title} ${i.category} ${i.author} ${i.tags.join(' ')}`.toLowerCase().includes(q)
    ).slice(0, 5);

    if (matches.length === 0) {
      box.innerHTML = `<div style="padding:12px 14px;font-size:13px;color:var(--text-muted);">No quick matches for "${escapeHTML(input.value.trim())}". Press Enter to search catalog.</div>`;
      box.classList.add('is-visible');
      return;
    }

    box.innerHTML = matches
      .map(
        (m) => `
          <button type="button" class="suggestion-item" data-open-item="${m.id}">
            <div class="suggestion-thumb">${renderItemMedia(m)}</div>
            <div class="suggestion-meta">
              <div class="suggestion-title">${escapeHTML(m.title)}</div>
              <div class="suggestion-sub">in ${escapeHTML(m.category)} · by ${escapeHTML(m.author)}</div>
            </div>
            <span class="suggestion-price tabular-nums">${formatMoney(m.price)}</span>
          </button>
        `
      )
      .join('');
    box.classList.add('is-visible');
  }

  function clearAllFilters() {
    state.category = 'All';
    state.searchQuery = '';
    state.priceMin = null;
    state.priceMax = null;
    state.minRating = 0;
    state.selectedTag = null;
    document.getElementById('hero-search-input').value = '';
    document.getElementById('min-price-input').value = '';
    document.getElementById('max-price-input').value = '';
    document.querySelector('input[name="price-preset"][value="all"]').checked = true;
    document.querySelector('input[name="rating-filter"][value="0"]').checked = true;
    renderCatalog();
  }

  function scrollToCatalog() {
    document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ==========================================================================
  // Event Delegation & Initialization
  // ==========================================================================
  function bindEvents() {
    // Currency Switcher
    const currencySelect = document.getElementById('currency-select');
    currencySelect.value = state.currency;
    currencySelect.addEventListener('change', (e) => {
      state.currency = e.target.value;
      saveJSON('cavon_currency', state.currency);
      refreshAllViews();
      showToast(`Prices updated to ${state.currency}.`);
    });

    // Promo Code Chip
    document.getElementById('promo-code-chip').addEventListener('click', () => {
      navigator.clipboard?.writeText('CAVON20').catch(() => {});
      state.promoApplied = true;
      renderCart();
      showToast('Code CAVON20 copied & ready — 20% off applied to cart!');
    });

    // Hero Search Input & Submit
    const searchInput = document.getElementById('hero-search-input');
    searchInput.addEventListener('input', () => {
      updateSearchSuggestions();
      state.searchQuery = searchInput.value;
      renderCatalog();
    });
    searchInput.addEventListener('blur', () => {
      setTimeout(() => document.getElementById('search-suggestions').classList.remove('is-visible'), 180);
    });
    document.getElementById('hero-search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.searchQuery = searchInput.value;
      state.category = document.getElementById('hero-category-select').value;
      document.getElementById('search-suggestions').classList.remove('is-visible');
      renderCatalog();
      scrollToCatalog();
    });

    // Category Nav Dropdown & Top Tabs
    document.querySelectorAll('.cat-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.category;
        renderCatalog();
        scrollToCatalog();
      });
    });

    document.querySelectorAll('.cat-dropdown-link').forEach((link) => {
      link.addEventListener('click', () => {
        state.category = link.dataset.category;
        state.searchQuery = link.dataset.query || '';
        document.getElementById('hero-search-input').value = state.searchQuery;
        renderCatalog();
        scrollToCatalog();
      });
    });

    // Category Showcase Cards
    document.querySelectorAll('.category-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.category = card.dataset.cat;
        renderCatalog();
        scrollToCatalog();
      });
    });

    // Quick Search Chips
    document.querySelectorAll('[data-quick-search]').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.searchQuery = chip.dataset.quickSearch;
        state.category = 'All';
        document.getElementById('hero-search-input').value = state.searchQuery;
        renderCatalog();
        scrollToCatalog();
      });
    });

    // Author Portfolio Button
    document.getElementById('view-author-items-btn').addEventListener('click', () => {
      clearAllFilters();
      state.searchQuery = 'CodestarLab';
      document.getElementById('hero-search-input').value = 'CodestarLab';
      renderCatalog();
      scrollToCatalog();
    });

    // Sorting & Grid/List View
    document.getElementById('sort-select').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });

    document.getElementById('view-grid-btn').addEventListener('click', () => {
      state.viewMode = 'grid';
      document.getElementById('view-grid-btn').classList.add('is-active');
      document.getElementById('view-list-btn').classList.remove('is-active');
      renderCatalog();
    });

    document.getElementById('view-list-btn').addEventListener('click', () => {
      state.viewMode = 'list';
      document.getElementById('view-list-btn').classList.add('is-active');
      document.getElementById('view-grid-btn').classList.remove('is-active');
      renderCatalog();
    });

    // Price Presets & Custom Inputs
    document.querySelectorAll('input[name="price-preset"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        const val = e.target.value;
        if (val === 'all') {
          state.priceMin = null;
          state.priceMax = null;
        } else {
          const [min, max] = val.split('-').map(Number);
          state.priceMin = min;
          state.priceMax = max;
        }
        document.getElementById('min-price-input').value = state.priceMin ?? '';
        document.getElementById('max-price-input').value = state.priceMax ?? '';
        renderCatalog();
      });
    });

    const handleCustomPrice = () => {
      const minV = document.getElementById('min-price-input').value.trim();
      const maxV = document.getElementById('max-price-input').value.trim();
      state.priceMin = minV === '' ? null : Number(minV);
      state.priceMax = maxV === '' ? null : Number(maxV);
      renderCatalog();
    };
    document.getElementById('min-price-input').addEventListener('input', handleCustomPrice);
    document.getElementById('max-price-input').addEventListener('input', handleCustomPrice);

    // Rating Radio Filter
    document.querySelectorAll('input[name="rating-filter"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        state.minRating = Number(e.target.value);
        renderCatalog();
      });
    });

    // Clear Filters
    document.getElementById('clear-filters-btn').addEventListener('click', clearAllFilters);

    // Header Drawers & Modals Triggers
    document.getElementById('open-cart-btn').addEventListener('click', () => openOverlay('cart-drawer'));
    document.getElementById('open-wishlist-btn').addEventListener('click', () => openOverlay('wishlist-drawer'));
    document.getElementById('open-auth-btn').addEventListener('click', () => openOverlay('auth-modal'));
    document.getElementById('open-auth-seller-btn').addEventListener('click', () => openOverlay('auth-modal'));
    document.getElementById('open-seller-nav-btn').addEventListener('click', () => openOverlay('seller-modal'));
    document.getElementById('open-seller-cta-btn').addEventListener('click', () => openOverlay('seller-modal'));
    document.getElementById('footer-seller-link').addEventListener('click', () => openOverlay('seller-modal'));

    // Mobile Navigation Drawer
    document.getElementById('mobile-menu-open').addEventListener('click', () => openOverlay('mobile-nav-drawer'));
    document.getElementById('mobile-menu-close').addEventListener('click', () => closeOverlay('mobile-nav-drawer'));
    document.getElementById('mobile-auth-trigger').addEventListener('click', () => {
      closeOverlay('mobile-nav-drawer');
      openOverlay('auth-modal');
    });
    document.getElementById('mobile-wishlist-trigger').addEventListener('click', () => {
      closeOverlay('mobile-nav-drawer');
      openOverlay('wishlist-drawer');
    });
    document.getElementById('mobile-cart-trigger').addEventListener('click', () => {
      closeOverlay('mobile-nav-drawer');
      openOverlay('cart-drawer');
    });
    document.getElementById('mobile-seller-trigger').addEventListener('click', () => {
      closeOverlay('mobile-nav-drawer');
      openOverlay('seller-modal');
    });

    // Mobile Filter Sidebar Drawer
    const openMobileFilters = () => {
      document.getElementById('filter-sidebar').classList.add('is-open');
      document.getElementById('filter-backdrop').classList.add('is-open');
    };
    const closeMobileFilters = () => {
      document.getElementById('filter-sidebar').classList.remove('is-open');
      document.getElementById('filter-backdrop').classList.remove('is-open');
    };
    document.getElementById('mobile-filter-open').addEventListener('click', openMobileFilters);
    document.getElementById('filter-close-mobile').addEventListener('click', closeMobileFilters);
    document.getElementById('filter-backdrop').addEventListener('click', closeMobileFilters);

    // Promo Code Form inside Cart
    document.getElementById('promo-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const code = document.getElementById('promo-input').value.trim().toUpperCase();
      if (code === 'CAVON20') {
        state.promoApplied = true;
        renderCart();
        showToast('Promo code CAVON20 applied — 20% off!');
      } else {
        showToast('Invalid code. Try CAVON20 for 20% off.');
      }
    });

    // Checkout Simulation & License Receipt
    document.getElementById('checkout-btn').addEventListener('click', () => {
      if (state.cart.length === 0) return;
      const { total } = calcCartTotals();
      const orderId = `CVN-${Math.floor(100000 + Math.random() * 900000)}`;
      const count = state.cart.length;
      const keysHTML = state.cart
        .map((c) => {
          const item = ITEMS.find((i) => i.id === c.id);
          const key = `CAVON-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
          return `<div style="padding:8px 10px;background:#f5f5f5;border:1px solid #e1e8ed;border-radius:4px;font-size:12px;margin-bottom:6px;"><strong>${escapeHTML(item ? item.title.split('—')[0].trim() : 'Item')}</strong><br><code style="color:#4c751a;">${key}</code></div>`;
        })
        .join('');

      document.getElementById('receipt-modal-body').innerHTML = `
        <div style="text-align:center;margin-bottom:16px;">
          <div style="width:48px;height:48px;border-radius:50%;background:var(--cavon-green-soft);color:var(--cavon-green-text);display:inline-flex;align-items:center;justify-content:center;font-size:22px;font-weight:800;margin-bottom:8px;">✓</div>
          <h3 style="font-size:19px;">Thank you for your demo purchase!</h3>
          <p style="font-size:13px;color:var(--text-muted);margin-top:4px;">Order <strong>#${orderId}</strong> · ${count} item(s) · Total <strong>${formatMoney(total)}</strong></p>
        </div>
        <div style="margin-bottom:16px;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:var(--text-muted);margin-bottom:6px;">Generated Purchase Codes</div>
          ${keysHTML}
        </div>
        <p style="font-size:11.5px;color:var(--text-muted);margin-bottom:14px;">This is a simulated checkout inside the Cavon Marketplace demo. No payment was processed.</p>
        <button type="button" class="btn btn-primary btn-block" data-close-modal="receipt-modal">Continue Browsing</button>
      `;

      state.cart = [];
      state.promoApplied = false;
      saveJSON('cavon_cart', state.cart);
      renderCart();
      updateHeaderBadges();
      closeOverlay('cart-drawer');
      openOverlay('receipt-modal');
    });

    // Live Preview Viewport Toggle
    document.querySelectorAll('.device-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.device-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const vp = document.getElementById('preview-viewport');
        vp.classList.toggle('is-tablet', btn.dataset.device === 'tablet');
        vp.classList.toggle('is-mobile', btn.dataset.device === 'mobile');
      });
    });

    document.getElementById('preview-buy-btn').addEventListener('click', () => {
      if (state.previewItemId) {
        addToCart(state.previewItemId);
        closeOverlay('preview-modal');
        openOverlay('cart-drawer');
      }
    });

    // Auth Tabs & Form
    document.querySelectorAll('.auth-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.authMode = tab.dataset.authTab;
        document.querySelectorAll('.auth-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
        const isReg = state.authMode === 'register';
        document.getElementById('auth-name-field').style.display = isReg ? 'block' : 'none';
        document.getElementById('auth-submit-btn').textContent = isReg ? 'Create Account' : 'Sign In';
      });
    });

    document.getElementById('auth-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('auth-email').value.trim();
      const nameInput = document.getElementById('auth-name').value.trim();
      const name = state.authMode === 'register' && nameInput ? nameInput : email.split('@')[0];
      state.user = { name, email };
      saveJSON('cavon_user', state.user);
      updateUserUI();
      closeOverlay('auth-modal');
      showToast(`Signed in as ${name}.`);
    });

    // Seller Application Form
    document.getElementById('seller-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const studio = document.getElementById('seller-studio').value.trim();
      closeOverlay('seller-modal');
      e.target.reset();
      showToast(`Application received for ${studio}! We will reply within 24–48h.`);
    });

    // Global Click Delegation
    document.addEventListener('click', (e) => {
      const target = e.target;

      // Close modal/drawer buttons or backdrop click
      if (target.closest('[data-close-overlay]')) {
        const parentOverlay = target.closest('.modal, .slide-drawer, .mobile-nav-drawer');
        if (parentOverlay) closeOverlay(parentOverlay.id);
        return;
      }

      const closeModalBtn = target.closest('[data-close-modal]');
      if (closeModalBtn) {
        closeOverlay(closeModalBtn.dataset.closeModal);
        return;
      }

      const closeDrawerBtn = target.closest('[data-close-drawer]');
      if (closeDrawerBtn) {
        closeOverlay(closeDrawerBtn.dataset.closeDrawer);
        return;
      }

      const toastTrigger = target.closest('[data-toast]');
      if (toastTrigger) {
        showToast(toastTrigger.dataset.toast);
        return;
      }

      const previewTrigger = target.closest('[data-preview-item]');
      if (previewTrigger) {
        e.stopPropagation();
        openLivePreview(Number(previewTrigger.dataset.previewItem));
        return;
      }

      const wishlistBtn = target.closest('[data-toggle-wishlist]');
      if (wishlistBtn) {
        e.stopPropagation();
        toggleWishlist(Number(wishlistBtn.dataset.toggleWishlist));
        if (state.activeItemId && document.getElementById('item-modal').classList.contains('is-open')) {
          const item = ITEMS.find((i) => i.id === state.activeItemId);
          if (item) renderItemDetailBody(item);
        }
        return;
      }

      const quickCartBtn = target.closest('[data-quick-cart]');
      if (quickCartBtn) {
        e.stopPropagation();
        addToCart(Number(quickCartBtn.dataset.quickCart));
        return;
      }

      const moveCartBtn = target.closest('[data-move-cart]');
      if (moveCartBtn) {
        addToCart(Number(moveCartBtn.dataset.moveCart));
        closeOverlay('wishlist-drawer');
        openOverlay('cart-drawer');
        return;
      }

      const removeCartBtn = target.closest('[data-remove-cart]');
      if (removeCartBtn) {
        removeFromCart(Number(removeCartBtn.dataset.removeCart));
        return;
      }

      const openItemTrigger = target.closest('[data-open-item]');
      if (openItemTrigger) {
        document.getElementById('search-suggestions').classList.remove('is-visible');
        openItemDetail(Number(openItemTrigger.dataset.openItem));
        return;
      }

      const catFilterBtn = target.closest('[data-filter-cat]');
      if (catFilterBtn) {
        state.category = catFilterBtn.dataset.filterCat;
        renderCatalog();
        closeMobileFilters();
        return;
      }

      const mobileCatBtn = target.closest('[data-mobile-cat]');
      if (mobileCatBtn) {
        state.category = mobileCatBtn.dataset.mobileCat;
        renderCatalog();
        closeOverlay('mobile-nav-drawer');
        scrollToCatalog();
        return;
      }

      const tagBtn = target.closest('[data-filter-tag]');
      if (tagBtn) {
        const tag = tagBtn.dataset.filterTag;
        state.selectedTag = state.selectedTag === tag ? null : tag;
        renderCatalog();
        return;
      }

      const removeChip = target.closest('[data-remove-filter]');
      if (removeChip) {
        const kind = removeChip.dataset.removeFilter;
        if (kind === 'category') state.category = 'All';
        if (kind === 'search') {
          state.searchQuery = '';
          document.getElementById('hero-search-input').value = '';
        }
        if (kind === 'price') {
          state.priceMin = null;
          state.priceMax = null;
          document.getElementById('min-price-input').value = '';
          document.getElementById('max-price-input').value = '';
          document.querySelector('input[name="price-preset"][value="all"]').checked = true;
        }
        if (kind === 'rating') {
          state.minRating = 0;
          document.querySelector('input[name="rating-filter"][value="0"]').checked = true;
        }
        if (kind === 'tag') state.selectedTag = null;
        renderCatalog();
        return;
      }

      if (target.id === 'empty-reset-btn') {
        clearAllFilters();
        return;
      }

      const tabBtn = target.closest('[data-detail-tab]');
      if (tabBtn && state.activeItemId) {
        state.activeDetailTab = tabBtn.dataset.detailTab;
        const item = ITEMS.find((i) => i.id === state.activeItemId);
        if (item) renderItemDetailBody(item);
        return;
      }

      if (target.id === 'detail-add-cart-btn' && state.activeItemId) {
        addToCart(state.activeItemId, state.selectedLicense, state.extendSupport);
        closeOverlay('item-modal');
        openOverlay('cart-drawer');
      }
    });

    // Delegated Change & Submit inside Dynamic Item Modal
    document.addEventListener('change', (e) => {
      if (e.target.id === 'detail-license-select' && state.activeItemId) {
        state.selectedLicense = e.target.value;
        const item = ITEMS.find((i) => i.id === state.activeItemId);
        if (item) renderItemDetailBody(item);
      }
      if (e.target.id === 'detail-support-check' && state.activeItemId) {
        state.extendSupport = e.target.checked;
        const item = ITEMS.find((i) => i.id === state.activeItemId);
        if (item) renderItemDetailBody(item);
      }
    });

    document.addEventListener('submit', (e) => {
      if (e.target.id === 'review-form' && state.activeItemId) {
        e.preventDefault();
        const item = ITEMS.find((i) => i.id === state.activeItemId);
        if (!item) return;
        const rating = Number(document.getElementById('review-rating').value);
        const text = document.getElementById('review-text').value.trim();
        item.reviews.unshift({
          user: state.user ? state.user.name : 'Verified Buyer',
          rating,
          date: 'Just now',
          text,
        });
        item.reviewsCount += 1;
        state.activeDetailTab = 'reviews';
        renderItemDetailBody(item);
        renderFeatured();
        renderCatalog();
        showToast('Your review has been posted!');
      }

      if (e.target.id === 'comment-form' && state.activeItemId) {
        e.preventDefault();
        const item = ITEMS.find((i) => i.id === state.activeItemId);
        if (!item) return;
        const text = document.getElementById('comment-text').value.trim();
        item.comments.unshift({
          user: state.user ? state.user.name : 'Guest Developer',
          date: 'Just now',
          text,
          reply: null,
        });
        state.activeDetailTab = 'comments';
        renderItemDetailBody(item);
        showToast('Your question has been posted for the author.');
      }
    });

    // Escape closes active modal/drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllOverlays();
        closeMobileFilters();
      }
    });
  }

  // Boot
  bindEvents();
  refreshAllViews();
})();
