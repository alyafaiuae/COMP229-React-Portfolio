import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="page">
      <h1>Welcome to My Portfolio</h1>
      <p>
        My mission is to build clean, useful, and user-friendly web applications
        while improving my skills in software engineering and web development welcome to my world.
      </p>

      <Link className="button" to="/about">
        Learn More About Me
      </Link>
    </main>
  );
}

export default Home;