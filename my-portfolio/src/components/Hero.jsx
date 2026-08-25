function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-small-text">Hello, I'm</p>
          <h1>Snowlin Felcitta</h1>
          <h2>React <span>Developer</span></h2>
          <p className="hero-description">
            I build modern, responsive and user-friendly web applications with React JS and modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">View My Work →</a>
            <a href="#contact" className="secondary-btn">Contact Me</a>
          </div>

          <div className="hero-social">
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>

        <div className="hero-image-area">
          <div className="hero-circle">
            <img src="/src/assets/hero.png" alt="Snowlin Felcitta" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
