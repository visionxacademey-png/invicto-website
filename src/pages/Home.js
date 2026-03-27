import "../styles/Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (

    <div className="home-future-white">

      {/* HERO */}
      <section className="hero-future-white">

        <h1>
          Future-Ready <span>Software</span> <br />
          & Cybersecurity Solutions
        </h1>

        <p>
          INVICTO builds intelligent systems, secure infrastructures,
          and empowers developers through real-world training.
        </p>

        <div className="hero-buttons">
          <Link to="/services">
            <button className="primary-btn">Get Started</button>
          </Link>
          <Link to="/internships">
            <button className="secondary-btn">Explore</button>
          </Link>
        </div>

        {/* glow background */}
        <div className="hero-glow-white"></div>

      </section>


      {/* ABOUT PREVIEW */}
      <section className="home-about">

        <div className="about-left">
          <h2>About INVICTO</h2>

          <p>
            INVICTO is a next-generation software and cybersecurity company
            focused on building secure digital solutions and training future
            professionals through real-world courses and internships.
          </p>
          <Link to="/about">
            <button className="primary-btn">Learn More</button>
          </Link>
        </div>

        <div className="about-right">

          <div className="why-card">
            <h3>🔐 Security First</h3>
            <p>We ensure strong protection for systems and data.</p>
          </div>

          <div className="why-card">
            <h3>⚡ Modern Technologies</h3>
            <p>We use the latest tools and frameworks.</p>
          </div>

          <div className="why-card">
            <h3>🎓 Real-World Learning</h3>
            <p>Hands-on projects and internship experience.</p>
          </div>

          <div className="why-card">
            <h3>🚀 Growth Focused</h3>
            <p>Helping students and businesses grow together.</p>
          </div>

        </div>

      </section>

      {/* FLOATING CARDS */}
      <section className="floating-cards">

        <div className="float-card">
          <h3>🔐 Security</h3>
          <p>Advanced cyber protection systems.</p>
        </div>

        <div className="float-card">
          <h3>⚡ Performance</h3>
          <p>Fast and scalable applications.</p>
        </div>

        <div className="float-card">
          <h3>🎓 Learning</h3>
          <p>Courses & internships with real projects.</p>
        </div>

      </section>

      {/* SERVICES */}
      <section className="services-white-future">

        <h2>Our Expertise</h2>

        <div className="services-grid">

          <div className="service-card-white">
            <h3>Web Development</h3>
          </div>

          <div className="service-card-white">
            <h3>Mobile Apps</h3>
          </div>

          <div className="service-card-white">
            <h3>Cybersecurity</h3>
          </div>

          <div className="service-card-white">
            <h3>Cloud Systems</h3>
          </div>

        </div>

      </section>




      {/* WHY CHOOSE US */}
      <section className="why-home">

        <h2>Why Choose INVICTO?</h2>

        <p className="why-subtext">
          We combine technology, security, and real-world learning to deliver
          impactful solutions and career growth.
        </p>

        <div className="why-container">

          <div className="why-box">
            <h3>🔐 Security First</h3>
            <p>We build systems with strong security at every level.</p>
          </div>

          <div className="why-box">
            <h3>⚡ Modern Tech</h3>
            <p>We use the latest frameworks and technologies.</p>
          </div>

          <div className="why-box">
            <h3>🎓 Practical Learning</h3>
            <p>Hands-on projects and real internship experience.</p>
          </div>

          <div className="why-box">
            <h3>🚀 Growth Driven</h3>
            <p>We help students and businesses grow together.</p>
          </div>

        </div>

      </section>




    </div>

  );
}

export default Home;