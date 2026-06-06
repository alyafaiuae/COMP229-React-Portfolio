import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();

  // Handles the contact form submission and redirects the user to the Home page
  function handleSubmit(event) {
    try {
      event.preventDefault();
      alert("Message submitted successfully!");
      navigate("/");
    } catch (error) {
      alert("An error occurred. Please try again.");
      console.log(error);
    }
  }

  return (
    <main className="page">
      <h1>Contact Me</h1>

      <div className="card">
        <p>
          <strong>Email:</strong> alyafuaae@gmail.com
        </p>
        <p>
          <strong>Phone:</strong> (289) 969-0883
        </p>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="First Name" required />

          <input type="text" placeholder="Last Name" required />

          <input type="text" placeholder="Contact Number" required />

          <input type="email" placeholder="Email Address" required />

          <textarea placeholder="Message" required></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </main>
  );
}

export default Contact;