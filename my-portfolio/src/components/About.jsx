function About() {
  return (
    <section id="about" className="about">
      <div className="about-content">
        <p className="section-subtitle">Get To Know More</p>
        <h2 className="section-title">About Me</h2>
        <p className="about-description">
          I'm Snowlin Felcitta, a B.Sc Computer Science graduate and aspiring React Developer. I enjoy turning ideas into clean, responsive and user-friendly web applications while continuously improving my development skills.
        </p>

        <div className="about-details">
          <div className="about-card">
            <span>EDUCATION</span>
            <h3>B.Sc Computer Science</h3>
            <p>Computer Science graduate with a strong interest in web development.</p>
          </div>
          <div className="about-card">
            <span>FOCUS</span>
            <h3>React & Web Development</h3>
            <p>Building responsive interfaces and practical applications with modern technologies.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
