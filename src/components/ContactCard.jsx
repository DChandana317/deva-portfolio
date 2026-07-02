import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "../styles/ContactCard.css";

function ContactCard() {
  return (
    <section className="card contact-card" id="contact">

      <p className="section-label">
        GET IN TOUCH
      </p>

      <h2 className="contact-title">
        Ready for the Next Opportunity
      </h2>

      <p className="contact-subtitle">
        I'm currently seeking Software Engineering opportunities where I can
        apply my skills, contribute to impactful products, and continue
        growing as a developer.
      </p>

      <div className="contact-info">

        <div className="contact-box">

          <div className="contact-icon">
            <FaEnvelope />
          </div>

          <div>
            <h3>Email</h3>

            <a href="mailto:YOUR_EMAIL@gmail.com">
              devachandanachinnu@gmail.com
            </a>

          </div>

        </div>

        <div className="contact-box">

          <div className="contact-icon">
            <FaPhoneAlt />
          </div>

          <div>
            <h3>Phone</h3>

            <a href="tel:+91XXXXXXXXXX">
              +91 63044 73722
            </a>

          </div>

        </div>

        <div className="contact-box">

          <div className="contact-icon">
            <FaMapMarkerAlt />
          </div>

          <div>
            <h3>Location</h3>

            <p>Andhra Pradesh, India</p>

          </div>

        </div>

      </div>

      <div className="contact-buttons">

        <a
          href="https://github.com/DChandana317"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
          GitHub
        </a>

        <a href="mailto:YOUR_EMAIL@gmail.com">
          <FaEnvelope />
          Email Me
        </a>

      </div>

    </section>
  );
}

export default ContactCard;