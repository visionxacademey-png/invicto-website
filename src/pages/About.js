import "../styles/About.css";

function About() {
  return (

    <div className="about">

      {/* HERO */}
      <section className="about-hero">

        <h1>About <span>INVICTO</span></h1>

        <p>
          INVICTO is a modern software and cybersecurity company focused on 
          building secure digital solutions while training the next generation 
          of developers through courses and internships.
        </p>

      </section>

      {/* MISSION & VISION */}
      <section className="about-section">

        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            Deliver high-quality software solutions and cybersecurity systems 
            while providing practical learning experiences for students.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Vision</h2>
          <p>
            To become a leading tech company known for innovation, security, 
            and empowering future professionals.
          </p>
        </div>

      </section>

      {/* WHY CHOOSE US */}
      <section className="why">

        <h2>Why Choose INVICTO?</h2>

        <div className="why-grid">

          <div className="why-card">
            <h3>🔐 Security First</h3>
            <p>Strong focus on protecting systems and data.</p>
          </div>

          <div className="why-card">
            <h3>⚡ Latest Technologies</h3>
            <p>We use modern frameworks and tools.</p>
          </div>

          <div className="why-card">
            <h3>🎓 Practical Learning</h3>
            <p>Real-world projects and internship experience.</p>
          </div>

          <div className="why-card">
            <h3>🚀 Growth Driven</h3>
            <p>Helping businesses and students grow together.</p>
          </div>

        </div>

      </section>

      {/* STATS */}
      <section className="about-stats">

        <div className="stat">
          <h2>50+</h2>
          <p>Projects Completed</p>
        </div>

        <div className="stat">
          <h2>100+</h2>
          <p>Students Trained</p>
        </div>

        <div className="stat">
          <h2>10+</h2>
          <p>Technologies</p>
        </div>

      </section>

    </div>

  );
}

export default About;