import "../styles/Internships.css";

function Internships() {
  return (

    <div className="intern-page">

      {/* HERO */}
      <section className="intern-hero">

        <h1>Internship <span>Program</span></h1>

        <p>
          Gain real-world experience, work on live projects, and 
          build your career with INVICTO.
        </p>

      </section>

      {/* ROLES */}
      <section className="intern-section">

        <h2>Available Roles</h2>

        <div className="intern-grid">

          <div className="intern-card">
            <h3>Web Development Intern</h3>
            <p>Work on real web projects using modern technologies.</p>
          </div>

          <div className="intern-card">
            <h3>Cybersecurity Intern</h3>
            <p>Learn ethical hacking and security practices.</p>
          </div>

          <div className="intern-card">
            <h3>App Development Intern</h3>
            <p>Build mobile apps with real-world use cases.</p>
          </div>

          <div className="intern-card">
            <h3>Cloud & DevOps Intern</h3>
            <p>Learn deployment and cloud infrastructure.</p>
          </div>

        </div>

      </section>

      {/* BENEFITS */}
      <section className="intern-benefits">

        <h2>Why Join Our Internship?</h2>

        <div className="benefits-grid">

          <div className="benefit">
            <h3>💼 Real Projects</h3>
            <p>Work on industry-level applications.</p>
          </div>

          <div className="benefit">
            <h3>🎓 Skill Development</h3>
            <p>Learn practical skills beyond theory.</p>
          </div>

          <div className="benefit">
            <h3>📜 Certificate</h3>
            <p>Get recognized certification.</p>
          </div>

          <div className="benefit">
            <h3>🚀 Career Growth</h3>
            <p>Boost your resume and job opportunities.</p>
          </div>

        </div>

      </section>

     

    </div>

  );
}

export default Internships;