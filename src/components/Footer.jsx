import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <h3 className="footer-name">
        D Chandana
      </h3>

      <p className="footer-role">
        Software Engineer | Full Stack Developer
      </p>

      <div className="footer-divider"></div>

      <p className="footer-copy">
        © {new Date().getFullYear()} D Chandana. All Rights Reserved.
      </p>

      <p className="footer-built">
        Built with React + Vite
      </p>

    </footer>
  );
}

export default Footer;