function Projects() {
  return (
    <section className="projects">
      <div className="projects-inner">
        <div className="contact-divider"></div>

        <h2 className="projects-title">Working on it</h2>

        <div className="project-item">
          <p className="project-name">Task & Habit Tracker</p>
          <p className="project-desc">
            A personal productivity app to track daily tasks and habits.
            Currently working on core features and UI structure.
          </p>
        </div>

        <div className="project-item">
          <p className="project-name">API-based Web App</p>
          <p className="project-desc">
            A frontend project consuming public APIs to display real-time data.
            Focused on clean UI and data handling.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
