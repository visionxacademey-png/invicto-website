import "../styles/Contact.css";

function Contact() {

  const phone = "919074450935"; // 🔁 Replace with your number

  const openWhatsApp = () => {
    const message = "Hi INVICTO, I would like to get in touch regarding your services.";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (

    <div className="contact-page">

      {/* HERO */}
      <section className="contact-hero">

        <h1>Contact <span>INVICTO</span></h1>

        <p>
          Have a project or want to join our programs? 
          Reach out to us — we’d love to hear from you.
        </p>

      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section">

        {/* LEFT INFO */}
        <div className="contact-info">

          <h2>Get in Touch</h2>

          <p>Email: info@invicto.com</p>
          <p>Phone: +91 XXXXX XXXXX</p>
          <p>Location: India</p>

          <p className="contact-desc">
            We provide software solutions, cybersecurity services, 
            and training programs. Feel free to contact us anytime.
          </p>

          <button className="primary-btn" onClick={openWhatsApp}>
            Chat on WhatsApp
          </button>

        </div>

      </section>

    </div>

  );
}

export default Contact;