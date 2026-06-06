function Projects() {
  return (
    <main className="page">
      <h1>Projects</h1>

      <section className="grid">
        <div className="card">
          <div className="project-placeholder">Habbari Trading</div>
          <h2>Habbari Trading</h2>
          <p>
            A business website created to present company information, services,
            and contact details in a clean and professional way.
          </p>
          <p><strong>Role:</strong> Website Developer</p>
          <p><strong>Completion Date:</strong> 2026</p>
          <a className="button" href="https://habbaritrading.com/" target="_blank">
            View Project
          </a>
        </div>

        <div className="card">
          <div className="project-placeholder">MapleSouq</div>
          <h2>MapleSouq</h2>
          <p>
            A marketplace website idea for the Canadian market where users can
            buy, sell, and browse listings in different categories.
          </p>
          <p><strong>Role:</strong> Front-End Developer</p>
          <p><strong>Completion Date:</strong> 2026</p>
        </div>

        <div className="card">
          <div className="project-placeholder">BizCardAI</div>
          <h2>BizCardAI</h2>
          <p>
            A smart digital business card project that helps small businesses
            create a simple online profile with contact information and services.
          </p>
          <p><strong>Role:</strong> React Developer</p>
          <p><strong>Completion Date:</strong> 2026</p>
        </div>
      </section>
    </main>
  );
}

export default Projects;