function Projects({ onProjectClick }) {
  const projects = [
    {
      id: "ecommerce",
      number: "01",
      title: "E-Commerce Product Catalog",
      description:
        "A modern product catalog built with React, including product browsing, search, category filtering, sorting, product details and shopping cart functionality.",
      tech: ["React JS", "Redux Toolkit", "React Router", "Fake Store API"],
      type: "Frontend Web Application",
      github: "https://github.com/snowlinfelzi05-ops/ecommerce-catalog",
    },
    {
      id: "expense-tracker",
      number: "02",
      title: "Expense Tracker",
      description:
        "A responsive expense management application for adding, editing, deleting, searching and tracking daily expenses with summary and chart-based insights.",
      tech: ["React JS", "Recharts", "LocalStorage", "CSS"],
      type: "Expense Management Application",
      github: "https://github.com/snowlinfelzi05-ops/expense-tracker",
    },
    {
      id: "student-management",
      number: "03",
      title: "Student Management System",
      description:
        "A student management application with authentication, dashboard, student CRUD operations, search and database integration.",
      tech: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
      type: "Management System",
      github: "https://github.com/snowlinfelzi05-ops/student-management-system",
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-content">
        <p className="section-subtitle">My Recent Work</p>
        <h2 className="section-title">Projects</h2>
        <p className="section-description">
          A selection of applications I have built while learning and working with modern web technologies.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-type">{project.type}</span>
              </div>

              <div className="project-icon">
                {project.id === "ecommerce" ? "🛒" : project.id === "expense-tracker" ? "💰" : "🎓"}
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="view-project-link"
                >
                  <button type="button">
                    View Project <span>→</span>
                  </button>
                </a>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;