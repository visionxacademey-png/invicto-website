import "../styles/Services.css";

function Services() {
    return (

        <div className="services-page">

            {/* HERO */}
            <section className="services-hero">

                <h1>Our <span>Services</span></h1>

                <p>
                    We provide high-quality software development and advanced
                    cybersecurity solutions tailored for modern businesses.
                </p>

            </section>

            {/* SOFTWARE SERVICES */}
            <section className="services-section">

                <h2>Software Development</h2>

                <div className="services-grid">

                    <div className="service-card">
                        <h3>Web Development</h3>
                        <p>Responsive and scalable websites using modern technologies.</p>
                    </div>

                    <div className="service-card">
                        <h3>Mobile App Development</h3>
                        <p>High-performance Android and iOS applications.</p>
                    </div>

                    <div className="service-card">
                        <h3>Custom Software</h3>
                        <p>Tailored solutions to meet business needs.</p>
                    </div>

                    <div className="service-card">
                        <h3>Cloud Solutions</h3>
                        <p>Secure and scalable cloud infrastructure.</p>
                    </div>

                </div>

            </section>

            {/* CYBERSECURITY */}
            <section className="services-section dark">

                <h2>Cybersecurity Services</h2>

                <div className="services-grid">

                    <div className="service-card">
                        <h3>Ethical Hacking</h3>
                        <p>Identify vulnerabilities and secure your systems.</p>
                    </div>

                    <div className="service-card">
                        <h3>Network Security</h3>
                        <p>Protect networks from threats and unauthorized access.</p>
                    </div>

                    <div className="service-card">
                        <h3>Data Protection</h3>
                        <p>Ensure safety of sensitive business information.</p>
                    </div>

                    <div className="service-card">
                        <h3>Security Audits</h3>
                        <p>Comprehensive analysis of system vulnerabilities.</p>
                    </div>

                </div>

            </section>

            {/* CTA */}
            <section className="services-cta">

                <h2>Need a Custom Solution?</h2>
                <p>Let’s build something secure and powerful together.</p>

                <a
                    href="https://wa.me/919074450935"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <button className="primary-btn">Contact Us</button>
                </a>

            </section>

        </div>

    );
}

export default Services;