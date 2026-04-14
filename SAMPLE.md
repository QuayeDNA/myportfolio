```html

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>David Quaye — Full-Stack Developer & Designer</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink: #111008;
    --paper: #F4F0E6;
    --paper-dark: #E8E2D0;
    --paper-mid: #EDE8D8;
    --accent: #C8521A;
    --accent-light: #F2D4C0;
    --rule: 2px solid #111008;
    --rule-thin: 1px solid #111008;
    --ff-display: 'Playfair Display', Georgia, serif;
    --ff-body: 'Instrument Sans', sans-serif;
    --ff-mono: 'DM Mono', monospace;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--paper);
    color: var(--ink);
    font-family: var(--ff-body);
    font-size: 15px;
    line-height: 1.6;
    overflow-x: hidden;
  }

  /* ─── NOISE TEXTURE OVERLAY ─── */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 9999;
    opacity: 0.5;
  }

  /* ─── MASTHEAD ─── */
  .masthead {
    border-bottom: var(--rule);
    padding: 10px 0 0;
  }
  .masthead-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 0 32px;
    border-bottom: var(--rule-thin);
    padding-bottom: 8px;
    margin-bottom: 8px;
  }
  .masthead-location {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: #666;
    padding-top: 4px;
  }
  .masthead-date {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.06em;
    color: #666;
    text-align: right;
    padding-top: 4px;
  }
  .masthead-logo-row {
    text-align: center;
    padding: 8px 32px 0;
    position: relative;
  }
  .masthead-rule-left, .masthead-rule-right {
    position: absolute;
    top: 50%;
    width: calc(50% - 200px);
    height: 2px;
    background: var(--ink);
  }
  .masthead-rule-left { left: 32px; }
  .masthead-rule-right { right: 32px; }
  .site-name {
    font-family: var(--ff-display);
    font-size: clamp(42px, 8vw, 88px);
    font-weight: 900;
    letter-spacing: -0.02em;
    line-height: 1;
    display: inline-block;
  }
  .site-sub {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #666;
    text-align: center;
    padding: 6px 0 10px;
  }
  .nav-strip {
    border-top: var(--rule-thin);
    display: flex;
    justify-content: center;
    gap: 0;
  }
  .nav-strip a {
    font-family: var(--ff-mono);
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--ink);
    text-decoration: none;
    padding: 8px 24px;
    border-right: var(--rule-thin);
    transition: background 0.15s;
  }
  .nav-strip a:first-child { border-left: var(--rule-thin); }
  .nav-strip a:hover { background: var(--ink); color: var(--paper); }

  /* ─── BREAKING TICKER ─── */
  .ticker-wrap {
    background: var(--ink);
    color: var(--paper);
    overflow: hidden;
    border-bottom: var(--rule);
    display: flex;
    align-items: center;
  }
  .ticker-label {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.14em;
    background: var(--accent);
    color: #fff;
    padding: 7px 14px;
    white-space: nowrap;
    flex-shrink: 0;
    border-right: 2px solid var(--accent);
  }
  .ticker-track {
    display: flex;
    animation: ticker 28s linear infinite;
    gap: 64px;
    padding: 7px 32px;
  }
  .ticker-track span {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    white-space: nowrap;
    opacity: 0.8;
  }
  .ticker-track span::before { content: '◆ '; color: var(--accent); opacity: 1; }
  @keyframes ticker {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  /* ─── GRID LAYOUT ─── */
  .page { max-width: 1200px; margin: 0 auto; }

  /* ─── HERO SECTION ─── */
  .hero {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-bottom: var(--rule);
  }
  .hero-left {
    border-right: var(--rule);
    padding: 36px 32px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 360px;
  }
  .hero-eyebrow {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #888;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .hero-eyebrow::after { content: ''; flex: 1; height: 1px; background: #ccc; }
  .hero-headline {
    font-family: var(--ff-display);
    font-size: clamp(36px, 5vw, 60px);
    font-weight: 900;
    line-height: 1.08;
    letter-spacing: -0.02em;
    margin-bottom: 24px;
  }
  .hero-headline em { font-style: italic; color: var(--accent); }
  .hero-body {
    font-size: 15px;
    line-height: 1.75;
    color: #444;
    max-width: 420px;
    margin-bottom: 28px;
  }
  .hero-actions { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
  .btn-primary {
    font-family: var(--ff-mono);
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    background: var(--ink);
    color: var(--paper);
    padding: 11px 24px;
    text-decoration: none;
    border: 2px solid var(--ink);
    transition: background 0.15s, color 0.15s;
    display: inline-block;
  }
  .btn-primary:hover { background: var(--accent); border-color: var(--accent); }
  .btn-ghost {
    font-family: var(--ff-mono);
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    background: transparent;
    color: var(--ink);
    padding: 11px 24px;
    text-decoration: none;
    border: 2px solid var(--ink);
    transition: background 0.15s, color 0.15s;
    display: inline-block;
  }
  .btn-ghost:hover { background: var(--paper-dark); }

  .hero-right {
    display: grid;
    grid-template-rows: 1fr auto;
  }
  .hero-visual {
    background: var(--ink);
    padding: 36px 32px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    position: relative;
    overflow: hidden;
    min-height: 260px;
  }
  .hero-visual-bg {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    grid-template-rows: repeat(6, 1fr);
    opacity: 0.06;
  }
  .hero-visual-bg span {
    border-right: 1px solid var(--paper);
    border-bottom: 1px solid var(--paper);
  }
  .hero-available {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.12em;
    color: #4ADE80;
    background: rgba(74,222,128,0.1);
    border: 1px solid rgba(74,222,128,0.3);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    margin-bottom: 14px;
    width: fit-content;
  }
  .hero-available::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: #4ADE80; animation: pulse 2s ease-in-out infinite; }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }
  .hero-visual-title {
    font-family: var(--ff-display);
    font-size: 38px;
    font-weight: 900;
    color: var(--paper);
    line-height: 1.1;
    position: relative;
  }
  .hero-visual-sub {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: #666;
    margin-top: 8px;
    position: relative;
  }

  .hero-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-top: var(--rule);
  }
  .stat {
    padding: 18px 20px;
    border-right: var(--rule-thin);
  }
  .stat:last-child { border-right: none; }
  .stat-num {
    font-family: var(--ff-display);
    font-size: 28px;
    font-weight: 900;
    line-height: 1;
    margin-bottom: 4px;
  }
  .stat-label {
    font-family: var(--ff-mono);
    font-size: 9px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #888;
  }

  /* ─── SECTION HEADERS ─── */
  .section-header {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 14px 32px;
    border-bottom: var(--rule);
    border-top: var(--rule);
    background: var(--paper-mid);
  }
  .section-num {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.12em;
    color: var(--accent);
  }
  .section-title {
    font-family: var(--ff-display);
    font-size: 18px;
    font-weight: 700;
    flex: 1;
  }
  .section-rule { flex: 1; height: 1px; background: #bbb; }

  /* ─── WORK / PROJECTS ─── */
  .projects-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    border-bottom: var(--rule);
  }
  .project-feature {
    border-right: var(--rule);
    padding: 32px;
  }
  .project-feature-tag {
    font-family: var(--ff-mono);
    font-size: 9px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    background: var(--accent);
    color: #fff;
    padding: 3px 10px;
    display: inline-block;
    margin-bottom: 14px;
  }
  .project-feature-title {
    font-family: var(--ff-display);
    font-size: 32px;
    font-weight: 900;
    line-height: 1.15;
    margin-bottom: 12px;
    letter-spacing: -0.01em;
  }
  .project-feature-desc {
    font-size: 14px;
    color: #555;
    line-height: 1.75;
    margin-bottom: 18px;
    max-width: 360px;
  }
  .project-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 20px;
  }
  .tech-pill {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    border: 1px solid var(--ink);
    padding: 3px 10px;
    color: var(--ink);
  }
  .project-link {
    font-family: var(--ff-mono);
    font-size: 11px;
    letter-spacing: 0.1em;
    text-decoration: none;
    color: var(--ink);
    border-bottom: 2px solid var(--ink);
    padding-bottom: 2px;
    transition: color 0.15s, border-color 0.15s;
  }
  .project-link:hover { color: var(--accent); border-color: var(--accent); }

  .project-feature-visual {
    background: var(--paper-dark);
    margin-top: 24px;
    height: 180px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: var(--rule-thin);
    position: relative;
    overflow: hidden;
  }
  .mock-browser {
    width: 90%;
    height: 80%;
    background: var(--paper);
    border: 1px solid #bbb;
    display: flex;
    flex-direction: column;
  }
  .mock-bar {
    height: 22px;
    background: var(--paper-dark);
    border-bottom: 1px solid #bbb;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 0 8px;
  }
  .mock-dot { width: 7px; height: 7px; border-radius: 50%; }
  .mock-content { flex: 1; padding: 8px; display: flex; flex-direction: column; gap: 4px; }
  .mock-line { height: 6px; background: #ddd; border-radius: 2px; }

  .projects-sidebar {
    display: flex;
    flex-direction: column;
  }
  .project-card {
    padding: 24px;
    border-bottom: var(--rule-thin);
    flex: 1;
    transition: background 0.15s;
    cursor: pointer;
  }
  .project-card:hover { background: var(--paper-dark); }
  .project-card:last-child { border-bottom: none; }
  .project-card-num {
    font-family: var(--ff-mono);
    font-size: 10px;
    color: #aaa;
    margin-bottom: 6px;
  }
  .project-card-title {
    font-family: var(--ff-display);
    font-size: 18px;
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 6px;
  }
  .project-card-type {
    font-family: var(--ff-mono);
    font-size: 9px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--accent);
  }

  /* ─── SKILLS SECTION ─── */
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border-bottom: var(--rule);
  }
  .skill-col {
    padding: 28px 24px;
    border-right: var(--rule-thin);
  }
  .skill-col:last-child { border-right: none; }
  .skill-col-title {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #888;
    margin-bottom: 14px;
    padding-bottom: 10px;
    border-bottom: var(--rule-thin);
  }
  .skill-item {
    font-size: 13px;
    padding: 5px 0;
    border-bottom: 1px solid #e0dace;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--ink);
  }
  .skill-item:last-child { border-bottom: none; }
  .skill-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent);
    flex-shrink: 0;
  }

  /* ─── ABOUT SECTION ─── */
  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-bottom: var(--rule);
  }
  .about-left {
    padding: 36px 32px;
    border-right: var(--rule);
  }
  .about-pull-quote {
    font-family: var(--ff-display);
    font-size: 24px;
    font-weight: 700;
    line-height: 1.3;
    margin-bottom: 20px;
    padding-left: 20px;
    border-left: 4px solid var(--accent);
  }
  .about-body {
    font-size: 14px;
    color: #555;
    line-height: 1.85;
  }
  .about-body p + p { margin-top: 14px; }
  .about-right {
    padding: 36px 32px;
    display: flex;
    flex-direction: column;
    gap: 0;
  }
  .about-fact {
    padding: 14px 0;
    border-bottom: var(--rule-thin);
    display: flex;
    align-items: baseline;
    gap: 12px;
  }
  .about-fact:last-child { border-bottom: none; }
  .about-fact-label {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #888;
    flex-shrink: 0;
    width: 100px;
  }
  .about-fact-value {
    font-size: 14px;
    color: var(--ink);
  }

  /* ─── CONTACT ─── */
  .contact-section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-bottom: var(--rule);
  }
  .contact-left {
    padding: 40px 32px;
    border-right: var(--rule);
  }
  .contact-headline {
    font-family: var(--ff-display);
    font-size: clamp(28px, 4vw, 48px);
    font-weight: 900;
    line-height: 1.1;
    margin-bottom: 16px;
    letter-spacing: -0.02em;
  }
  .contact-sub {
    font-size: 14px;
    color: #555;
    line-height: 1.75;
    margin-bottom: 28px;
  }
  .contact-links {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .contact-link {
    font-family: var(--ff-mono);
    font-size: 12px;
    letter-spacing: 0.08em;
    color: var(--ink);
    text-decoration: none;
    padding: 12px 0;
    border-bottom: 1px solid #ccc;
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: color 0.15s;
  }
  .contact-link:hover { color: var(--accent); }
  .contact-link:hover .contact-arrow { transform: translateX(4px); }
  .contact-arrow { transition: transform 0.15s; }
  .contact-right {
    background: var(--ink);
    padding: 40px 32px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .contact-cta-label {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #666;
    margin-bottom: 16px;
  }
  .contact-cta-text {
    font-family: var(--ff-display);
    font-size: 36px;
    font-weight: 900;
    color: var(--paper);
    line-height: 1.15;
    margin-bottom: 24px;
  }
  .contact-cta-text em { color: var(--accent); font-style: italic; }
  .btn-accent {
    font-family: var(--ff-mono);
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    background: var(--accent);
    color: #fff;
    padding: 13px 28px;
    text-decoration: none;
    border: 2px solid var(--accent);
    display: inline-block;
    width: fit-content;
    transition: background 0.15s;
  }
  .btn-accent:hover { background: #A03E10; border-color: #A03E10; }

  /* ─── FOOTER ─── */
  footer {
    padding: 20px 32px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: var(--rule-thin);
  }
  .footer-copy {
    font-family: var(--ff-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: #888;
  }
  .footer-mark {
    font-family: var(--ff-display);
    font-size: 20px;
    font-weight: 900;
    color: var(--ink);
  }

  /* ─── ANIMATIONS ─── */
  .reveal {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.55s ease, transform 0.55s ease;
  }
  .reveal.visible { opacity: 1; transform: none; }

  /* ─── RESPONSIVE ─── */
  @media (max-width: 768px) {
    .hero, .projects-grid, .about-grid, .contact-section { grid-template-columns: 1fr; }
    .hero-left, .hero-right, .project-feature, .about-left, .contact-left { border-right: none; border-bottom: var(--rule); }
    .skills-grid { grid-template-columns: 1fr 1fr; }
    .skill-col:nth-child(2n) { border-right: none; }
    .masthead-rule-left, .masthead-rule-right { display: none; }
    .nav-strip { flex-wrap: wrap; }
    .site-name { font-size: 48px; }
  }
</style>
</head>
<body>

<!-- ─── MASTHEAD ─── -->
<header class="masthead">
  <div class="page">
    <div class="masthead-top">
      <span class="masthead-location">ACCRA, GHANA · EST. 2019</span>
      <span class="masthead-date" id="live-date"></span>
    </div>
    <div class="masthead-logo-row">
      <div class="masthead-rule-left"></div>
      <div class="masthead-rule-right"></div>
      <div class="site-name">DAVID QUAYE</div>
    </div>
    <div class="site-sub">Full-Stack Developer &amp; Designer — Portfolio</div>
    <nav class="nav-strip">
      <a href="#work">Work</a>
      <a href="#skills">Skills</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>
  </div>
</header>

<!-- ─── TICKER ─── -->
<div class="ticker-wrap">
  <span class="ticker-label">LATEST</span>
  <div class="ticker-track" id="ticker">
    <span>Available for freelance &amp; full-time roles</span>
    <span>React · Next.js · Node.js · TypeScript</span>
    <span>UI/UX Design &amp; Full-Stack Engineering</span>
    <span>Based in Accra, working globally</span>
    <span>5+ years building digital products</span>
    <span>Open to collaborations worldwide</span>
    <span>Available for freelance &amp; full-time roles</span>
    <span>React · Next.js · Node.js · TypeScript</span>
    <span>UI/UX Design &amp; Full-Stack Engineering</span>
    <span>Based in Accra, working globally</span>
    <span>5+ years building digital products</span>
    <span>Open to collaborations worldwide</span>
  </div>
</div>

<!-- ─── HERO ─── -->
<section class="page">
  <div class="hero reveal">
    <div class="hero-left">
      <div>
        <div class="hero-eyebrow">Portfolio — Issue 2025</div>
        <h1 class="hero-headline">Building things<br>people actually <em>use.</em></h1>
        <p class="hero-body">I'm a full-stack developer and designer who works end-to-end — from interface pixels to backend infrastructure. I build digital products that are fast, functional, and considered.</p>
      </div>
      <div class="hero-actions">
        <a href="#work" class="btn-primary">View Work</a>
        <a href="#contact" class="btn-ghost">Let's Talk</a>
      </div>
    </div>
    <div class="hero-right">
      <div class="hero-visual">
        <div class="hero-visual-bg" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span>
          <span></span><span></span><span></span><span></span><span></span><span></span>
          <span></span><span></span><span></span><span></span><span></span><span></span>
          <span></span><span></span><span></span><span></span><span></span><span></span>
          <span></span><span></span><span></span><span></span><span></span><span></span>
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="hero-available">Open to new projects</div>
        <div class="hero-visual-title">Full-Stack<br>Dev &amp; Design</div>
        <div class="hero-visual-sub">END-TO-END · ACCRA TO GLOBAL</div>
      </div>
      <div class="hero-stats">
        <div class="stat">
          <div class="stat-num">12+</div>
          <div class="stat-label">Projects shipped</div>
        </div>
        <div class="stat">
          <div class="stat-num">5yr</div>
          <div class="stat-label">Experience</div>
        </div>
        <div class="stat">
          <div class="stat-num">2</div>
          <div class="stat-label">Disciplines</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ─── WORK ─── -->
<section id="work" class="page reveal">
  <div class="section-header">
    <span class="section-num">§ 01</span>
    <h2 class="section-title">Selected Work</h2>
    <div class="section-rule"></div>
    <span style="font-family: var(--ff-mono); font-size: 10px; letter-spacing: 0.1em; color: #888;">RECENT PROJECTS</span>
  </div>
  <div class="projects-grid">
    <div class="project-feature">
      <span class="project-feature-tag">Featured Project</span>
      <h3 class="project-feature-title">E-Commerce<br>Platform Redesign</h3>
      <p class="project-feature-desc">A complete ground-up rebuild of a retail platform serving thousands of customers — new design system, optimised checkout flow, and a Node.js backend rewrite that cut load times by 60%.</p>
      <div class="project-tech">
        <span class="tech-pill">React</span>
        <span class="tech-pill">Node.js</span>
        <span class="tech-pill">PostgreSQL</span>
        <span class="tech-pill">Figma</span>
        <span class="tech-pill">Stripe</span>
      </div>
      <a href="#" class="project-link">View Case Study →</a>
      <div class="project-feature-visual" aria-hidden="true">
        <div class="mock-browser">
          <div class="mock-bar">
            <div class="mock-dot" style="background:#ff5f57;"></div>
            <div class="mock-dot" style="background:#febc2e;"></div>
            <div class="mock-dot" style="background:#28c840;"></div>
          </div>
          <div class="mock-content">
            <div class="mock-line" style="width: 40%; background: #c8b89a;"></div>
            <div class="mock-line" style="width: 75%;"></div>
            <div class="mock-line" style="width: 60%;"></div>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 6px; flex: 1;">
              <div style="background: var(--paper-dark); border: 1px solid #ccc; border-radius: 2px;"></div>
              <div style="background: var(--paper-dark); border: 1px solid #ccc; border-radius: 2px;"></div>
              <div style="background: var(--paper-dark); border: 1px solid #ccc; border-radius: 2px;"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="projects-sidebar">
      <div class="project-card">
        <div class="project-card-num">02 ——</div>
        <h3 class="project-card-title">SaaS Dashboard & Analytics</h3>
        <div class="project-card-type">React · TypeScript · D3.js</div>
      </div>
      <div class="project-card">
        <div class="project-card-num">03 ——</div>
        <h3 class="project-card-title">Mobile Banking UI</h3>
        <div class="project-card-type">React Native · Figma</div>
      </div>
      <div class="project-card">
        <div class="project-card-num">04 ——</div>
        <h3 class="project-card-title">Healthcare Booking System</h3>
        <div class="project-card-type">Next.js · Node · MySQL</div>
      </div>
      <div class="project-card">
        <div class="project-card-num">05 ——</div>
        <h3 class="project-card-title">Brand Identity & Web</h3>
        <div class="project-card-type">UI Design · Webflow</div>
      </div>
    </div>
  </div>
</section>

<!-- ─── SKILLS ─── -->
<section id="skills" class="page reveal">
  <div class="section-header">
    <span class="section-num">§ 02</span>
    <h2 class="section-title">Skills &amp; Tools</h2>
    <div class="section-rule"></div>
    <span style="font-family: var(--ff-mono); font-size: 10px; letter-spacing: 0.1em; color: #888;">TECHNICAL STACK</span>
  </div>
  <div class="skills-grid">
    <div class="skill-col">
      <div class="skill-col-title">Frontend</div>
      <div class="skill-item">React / Next.js <span class="skill-dot"></span></div>
      <div class="skill-item">TypeScript <span class="skill-dot"></span></div>
      <div class="skill-item">HTML / CSS <span class="skill-dot"></span></div>
      <div class="skill-item">Tailwind CSS <span class="skill-dot"></span></div>
      <div class="skill-item">React Native <span class="skill-dot"></span></div>
    </div>
    <div class="skill-col">
      <div class="skill-col-title">Backend</div>
      <div class="skill-item">Node.js <span class="skill-dot"></span></div>
      <div class="skill-item">Express.js <span class="skill-dot"></span></div>
      <div class="skill-item">PostgreSQL <span class="skill-dot"></span></div>
      <div class="skill-item">MongoDB <span class="skill-dot"></span></div>
      <div class="skill-item">REST APIs <span class="skill-dot"></span></div>
    </div>
    <div class="skill-col">
      <div class="skill-col-title">Design</div>
      <div class="skill-item">Figma <span class="skill-dot"></span></div>
      <div class="skill-item">UI / UX Design <span class="skill-dot"></span></div>
      <div class="skill-item">Design Systems <span class="skill-dot"></span></div>
      <div class="skill-item">Prototyping <span class="skill-dot"></span></div>
      <div class="skill-item">Brand Identity <span class="skill-dot"></span></div>
    </div>
    <div class="skill-col">
      <div class="skill-col-title">Infrastructure</div>
      <div class="skill-item">Git / GitHub <span class="skill-dot"></span></div>
      <div class="skill-item">Vercel / Netlify <span class="skill-dot"></span></div>
      <div class="skill-item">Docker <span class="skill-dot"></span></div>
      <div class="skill-item">AWS (basics) <span class="skill-dot"></span></div>
      <div class="skill-item">CI / CD <span class="skill-dot"></span></div>
    </div>
  </div>
</section>

<!-- ─── ABOUT ─── -->
<section id="about" class="page reveal">
  <div class="section-header">
    <span class="section-num">§ 03</span>
    <h2 class="section-title">About</h2>
    <div class="section-rule"></div>
    <span style="font-family: var(--ff-mono); font-size: 10px; letter-spacing: 0.1em; color: #888;">WHO I AM</span>
  </div>
  <div class="about-grid">
    <div class="about-left">
      <blockquote class="about-pull-quote">"I care about the whole product — not just how it looks or how it's built, but how it works for people."</blockquote>
      <div class="about-body">
        <p>I'm David Quaye — a full-stack developer and designer based in Accra, Ghana. I work across the entire product stack: designing interfaces in Figma, building them in React, and wiring them up to robust backends in Node.js.</p>
        <p>My background in both design and engineering means I can move fluidly between the visual and the technical — I don't just hand off wireframes or hand off specs. I own the full thing.</p>
        <p>I've worked with startups, agencies, and individual founders across Africa, Europe, and North America — helping them ship products that are fast, usable, and genuinely useful.</p>
      </div>
    </div>
    <div class="about-right">
      <div class="about-fact">
        <span class="about-fact-label">Based in</span>
        <span class="about-fact-value">Accra, Ghana</span>
      </div>
      <div class="about-fact">
        <span class="about-fact-label">Availability</span>
        <span class="about-fact-value" style="color: #2a8a4a; font-weight: 500;">Open to opportunities</span>
      </div>
      <div class="about-fact">
        <span class="about-fact-label">Experience</span>
        <span class="about-fact-value">5+ years</span>
      </div>
      <div class="about-fact">
        <span class="about-fact-label">Disciplines</span>
        <span class="about-fact-value">Development · Design</span>
      </div>
      <div class="about-fact">
        <span class="about-fact-label">Languages</span>
        <span class="about-fact-value">English (native)</span>
      </div>
      <div class="about-fact">
        <span class="about-fact-label">Education</span>
        <span class="about-fact-value">Computer Science, BSc</span>
      </div>
      <div class="about-fact">
        <span class="about-fact-label">Interests</span>
        <span class="about-fact-value">Typography · Music · Football</span>
      </div>
    </div>
  </div>
</section>

<!-- ─── CONTACT ─── -->
<section id="contact" class="page reveal">
  <div class="section-header">
    <span class="section-num">§ 04</span>
    <h2 class="section-title">Get In Touch</h2>
    <div class="section-rule"></div>
    <span style="font-family: var(--ff-mono); font-size: 10px; letter-spacing: 0.1em; color: #888;">CONTACT</span>
  </div>
  <div class="contact-section">
    <div class="contact-left">
      <h3 class="contact-headline">Let's build<br>something real.</h3>
      <p class="contact-sub">Whether you have a project in mind, need a collaborator, or just want to talk shop — I'm always open to a good conversation.</p>
      <div class="contact-links">
        <a href="mailto:hello@davidquaye.com" class="contact-link">
          <span>hello@davidquaye.com</span>
          <span class="contact-arrow">→</span>
        </a>
        <a href="https://linkedin.com/in/davidquaye" class="contact-link" target="_blank">
          <span>linkedin.com/in/davidquaye</span>
          <span class="contact-arrow">→</span>
        </a>
        <a href="https://github.com/quayedna" class="contact-link" target="_blank">
          <span>github.com/quayedna</span>
          <span class="contact-arrow">→</span>
        </a>
        <a href="https://twitter.com/quayedna" class="contact-link" target="_blank">
          <span>twitter.com/quayedna</span>
          <span class="contact-arrow">→</span>
        </a>
      </div>
    </div>
    <div class="contact-right">
      <div class="contact-cta-label">// Ready to work?</div>
      <div class="contact-cta-text">Have a project?<br>Let's make it <em>great.</em></div>
      <a href="mailto:hello@davidquaye.com" class="btn-accent">Send a message →</a>
    </div>
  </div>
</section>

<!-- ─── FOOTER ─── -->
<footer class="page">
  <span class="footer-copy">© 2025 David Quaye. All rights reserved.</span>
  <span class="footer-mark">DQ</span>
  <span class="footer-copy" style="font-family: var(--ff-mono); font-size: 10px;">Accra, Ghana</span>
</footer>

<script>
  // Live date
  const d = new Date();
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('live-date').textContent = d.toLocaleDateString('en-GB', opts).toUpperCase();

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.08 });
  reveals.forEach(el => observer.observe(el));
</script>
</body>
</html>

````