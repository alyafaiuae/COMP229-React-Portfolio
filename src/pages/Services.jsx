function Services() {
  return (
    <main className="page">
      <h1>Services</h1>

      <section className="grid">
        <div className="card">
          <div className="service-icon">🌐</div>
          <h2>Web Development</h2>
          <p>
            Creating responsive and user-friendly websites using modern web
            technologies.
          </p>
        </div>

        <div className="card">
          <div className="service-icon">⚛️</div>
          <h2>JavaScript Programming</h2>
          <p>
            Building interactive web applications with JavaScript and React.
          </p>
        </div>

        <div className="card">
          <div className="service-icon">💻</div>
          <h2>Software Development</h2>
          <p>
            Developing software solutions while following good coding practices.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Services;