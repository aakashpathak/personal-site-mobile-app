import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-name">Aakash Pathak</h1>
        <p className="hero-tagline">
          I build things for the web & mobile.
        </p>
        <p className="hero-description">
          A software developer passionate about creating elegant, performant
          applications. Currently focused on full-stack development and crafting
          delightful user experiences.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View My Work
          </a>
          <a href="#contact" className="btn btn-outline">
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
