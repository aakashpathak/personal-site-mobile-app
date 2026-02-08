import "./About.css";

export default function About() {
  return (
    <section id="about" className="section about">
      <p className="section-label">// about me</p>
      <h2 className="section-title">A bit about myself</h2>

      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm a developer who enjoys building software that solves real
            problems. My journey started with curiosity about how things work on
            the internet, and it's grown into a deep passion for software
            engineering.
          </p>
          <p>
            I work across the stack — from crafting responsive UIs with React and
            TypeScript to designing APIs and services on the backend. I care
            about clean code, thoughtful architecture, and shipping products that
            people actually enjoy using.
          </p>
          <p>
            When I'm not coding, you'll find me exploring new technologies,
            contributing to open source, or learning something new.
          </p>
        </div>

        <div className="about-details">
          <div className="about-detail-card">
            <span className="detail-label">Location</span>
            <span className="detail-value">India</span>
          </div>
          <div className="about-detail-card">
            <span className="detail-label">Focus</span>
            <span className="detail-value">Full-Stack Development</span>
          </div>
          <div className="about-detail-card">
            <span className="detail-label">Interests</span>
            <span className="detail-value">Web, Mobile, Open Source</span>
          </div>
          <div className="about-detail-card">
            <span className="detail-label">Currently</span>
            <span className="detail-value">Building cool things</span>
          </div>
        </div>
      </div>
    </section>
  );
}
