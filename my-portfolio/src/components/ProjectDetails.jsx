function ProjectDetails({ project, onBack }) {
  const details = {
    ecommerce: {
      overview:
        "This project is a responsive e-commerce product catalog created with React. It focuses on presenting products clearly and providing a smooth browsing and shopping experience.",
      features: [
        "Fetch and display products from an API",
        "Search and category filtering",
        "Price and name sorting",
        "Individual product details",
        "Add to cart and manage cart items",
        "Responsive layout for desktop and mobile",
      ],
      role: "Frontend Development",
    },
    "expense-tracker": {
      overview:
        "This project helps users manage their daily expenses in a simple and organized interface. It includes expense management, search, categories, summary information and visual analytics.",
      features: [
        "Add new expenses",
        "Edit and delete expenses",
        "Search expenses",
        "Category-based organization",
        "Expense summary and totals",
        "Charts for expense analysis",
        "LocalStorage data persistence",
      ],
      role: "Frontend Development",
    },
    "student-management": {
      overview:
        "This project is a web-based student management system designed to manage student information through a clean dashboard and database-driven workflow.",
      features: [
        "User authentication",
        "Dashboard overview",
        "Add student records",
        "Edit and update student details",
        "Delete student records",
        "Search student records",
        "MySQL database integration",
      ],
      role: "Full Stack Development",
    },
  };

  const content = details[project.id];

  return (
    <main className="project-details">
      <div className="project-details-container">
        <button type="button" className="back-button" onClick={onBack}>
          ← Back to Projects
        </button>

        <div className="project-details-header">
          <span className="details-label">PROJECT {project.number}</span>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
        </div>

        <div className="details-grid">
          <div className="details-main">
            <div className="details-card">
              <span className="details-label">OVERVIEW</span>
              <h2>About This Project</h2>
              <p>{content.overview}</p>
            </div>

            <div className="details-card">
              <span className="details-label">FEATURES</span>
              <h2>What I Built</h2>
              <ul className="feature-list">
                {content.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="details-sidebar">
            <div className="details-card">
              <span className="details-label">TECHNOLOGIES</span>
              <div className="details-tech-list">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="details-card project-meta">
              <span className="details-label">MY ROLE</span>
              <strong>{content.role}</strong>
            </div>
          </aside>
        </div>

        <div className="details-bottom">
          <button type="button" className="primary-btn" onClick={onBack}>
            Back to Projects
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProjectDetails;
