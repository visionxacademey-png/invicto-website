import "../styles/Courses.css";

function Courses() {

  // Your WhatsApp number (change this)
  const phone = "919876543210";

  // Function to open WhatsApp
  const openWhatsApp = (course) => {
    const message = `Hi INVICTO, I am interested in the ${course} course.`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (

    <div className="courses-page">

      {/* HERO */}
      <section className="courses-hero">

        <h1>Our <span>Courses</span></h1>

        <p>
          Learn industry-relevant skills with hands-on projects,
          expert guidance, and real internship opportunities.
        </p>

      </section>

      {/* COURSES LIST */}
      <section className="courses-section">

        <div className="courses-grid">

          <div className="course-card">
            <h3>Web Development</h3>
            <p>HTML, CSS, JavaScript, React & Backend development.</p>
            <button onClick={() => openWhatsApp("Web Development")}>
              Enroll Now
            </button>
          </div>

          <div className="course-card">
            <h3>Cybersecurity</h3>
            <p>Ethical hacking, network security & vulnerability testing.</p>
            <button onClick={() => openWhatsApp("Cybersecurity")}>
              Enroll Now
            </button>
          </div>

          <div className="course-card">
            <h3>App Development</h3>
            <p>Build Android and iOS apps with modern frameworks.</p>
            <button onClick={() => openWhatsApp("App Development")}>
              Enroll Now
            </button>
          </div>

          <div className="course-card">
            <h3>Cloud & DevOps</h3>
            <p>Learn deployment, CI/CD, and cloud infrastructure.</p>
            <button onClick={() => openWhatsApp("Cloud & DevOps")}>
              Enroll Now
            </button>
          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="course-features">

        <h2>What You Get</h2>

        <div className="features-grid">

          <div className="feature">
            <h3>🎓 Hands-on Training</h3>
            <p>Work on real-world projects.</p>
          </div>

          <div className="feature">
            <h3>💼 Internship Opportunity</h3>
            <p>Gain real industry experience.</p>
          </div>

          <div className="feature">
            <h3>📜 Certification</h3>
            <p>Receive course completion certificates.</p>
          </div>

          <div className="feature">
            <h3>🚀 Career Support</h3>
            <p>Guidance for placements and freelancing.</p>
          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="courses-cta">

        <h2>Start Your Tech Journey Today</h2>
        <p>Upgrade your skills with INVICTO courses.</p>

        <button
          className="primary-btn"
          onClick={() => openWhatsApp("Courses")}
        >
          Join Now
        </button>

      </section>

    </div>

  );
}

export default Courses;