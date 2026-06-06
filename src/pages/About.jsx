import ahmedPhoto from "../assets/AhmedYafeai.jpeg";

function About() {
  return (
    <main className="page">
      <h1>About Me</h1>

      <div className="card">
        <img className="profile-photo" src={ahmedPhoto} alt="Ahmed Yafeai" />

        <h2>Ahmed Yafeai</h2>

        <p>
          I am a Software Engineering Technology student learning web application
          development. I am building my skills in React, JavaScript, and modern
          web development.
        </p>

        <a className="button" href="/resume.pdf" target="_blank">
          View My Resume
        </a>
      </div>
    </main>
  );
}

export default About;