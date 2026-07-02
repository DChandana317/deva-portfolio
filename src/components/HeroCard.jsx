import {
  FaGithub,
  FaReact,
  FaJava
} from "react-icons/fa";

import {
  SiNodedotjs,
  SiPython,
  SiMongodb,
  SiMysql
} from "react-icons/si";

import "../styles/HeroCard.css";

function HeroCard() {
  return (
    <section className="card hero-card">

      <div className="status-badge">
        <span className="status-dot"></span>
        Open to Software Engineering Opportunities
      </div>

      <h1 className="hero-title">
        Deva <br />
        Chandana
      </h1>

      <h2 className="hero-role">
        Aspiring Software Engineer
      </h2>

      <p className="hero-description">
        Building scalable Full Stack web applications and
        AI-powered solutions using React.js, Node.js,
        Java, Python & MongoDB.
      </p>

      <div className="hero-buttons">

        <a href="#projects" className="primary-btn">
          Explore Projects
        </a>

        <a
          href="/Deva_Chandana_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="secondary-btn"
        >
          Download Resume
        </a>

        <a
          href="https://github.com/DChandana317"
          target="_blank"
          rel="noreferrer"
          className="github-btn"
        >
          <FaGithub />
          GitHub
        </a>

      </div>

      <div className="tech-stack">

        <span><FaReact /> React</span>

        <span><SiNodedotjs /> Node.js</span>

        <span><FaJava /> Java</span>

        <span><SiPython /> Python</span>

        <span><SiMongodb /> MongoDB</span>

        <span><SiMysql /> SQL</span>

      </div>

    </section>
  );
}

export default HeroCard;