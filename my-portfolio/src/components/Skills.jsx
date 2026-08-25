function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React JS", "Bootstrap", "PHP", "Laravel", "MySQL", "Git & GitHub"];

  return (
    <section id="skills" className="skills">
      <div className="skills-content">
        <p className="section-subtitle">My Technical Skills</p>
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill}>
              <span>0{index + 1}</span>
              <h3>{skill}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
