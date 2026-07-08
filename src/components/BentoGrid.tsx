import "./BentoGrid.css";

export default function BentoGrid() {
  return (
    <div className="bento-wrapper">
      <div className="bento">
        {/* Hero — name / title card */}
        <article className="cell cell-hero">
          <div className="cell-hero-content">
            <h3 className="cell-hero-name">
              DAVID
              <br />
              QUAYE
            </h3>
            <p className="cell-hero-title">Developer & Designer</p>
          </div>
        </article>

        {/* Logo — brand wordmark */}
        <article className="cell cell-logo">
          <div className="cell-logo-mark">DNA</div>
        </article>

        {/* Labels — 4 discipline labels */}
        <article className="cell cell-labels" aria-label="Discipline labels">
          <span className="cell-label">DEV</span>
          <span className="cell-label">DESIGN</span>
          <span className="cell-label">CODE</span>
          <span className="cell-label">PLAY</span>
        </article>

        {/* Metrics — stat placeholders */}
        <article className="cell cell-metrics" aria-label="Stat metrics">
          <div className="metric-box">
            <span className="metric-value">12</span>
            <span className="metric-label">EXP</span>
          </div>
          <div className="metric-box">
            <span className="metric-value">34</span>
            <span className="metric-label">PROJECTS</span>
          </div>
          <div className="metric-box metric-box--wide">
            <span className="metric-value">56</span>
            <span className="metric-label">SKILLS</span>
          </div>
        </article>

        {/* Graph — skill proficiency chart */}
        <article className="cell cell-graph" aria-label="Skill proficiency chart">
          <div className="graph-head">
            <span className="graph-label">SKILL PROFICIENCY</span>
          </div>
          <svg viewBox="0 0 300 120" className="graph-svg" preserveAspectRatio="none">
            <rect x="30" y="60" width="40" height="50" fill="var(--color-accent)" />
            <rect x="90" y="40" width="40" height="70" fill="var(--color-accent)" />
            <rect x="150" y="25" width="40" height="85" fill="var(--color-accent)" />
            <rect x="210" y="10" width="40" height="100" fill="var(--color-accent-soft)" />
          </svg>
        </article>

        {/* Screen — minimal monitor placeholder */}
        <article className="cell cell-screen" aria-label="Screen preview">
          <div className="screen-frame">
            <div className="screen-display" />
          </div>
        </article>

        {/* About — placeholder description */}
        <article className="cell cell-about">
          <div className="about-content">
            <h3 className="about-heading">ABOUT</h3>
            <p className="about-text">
              Full-stack developer and UI/UX designer crafting digital
              experiences.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
