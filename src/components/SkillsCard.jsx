import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaBootstrap,
  FaNodeJs,
  FaJava,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiJavascript,
  SiExpress,
  SiPython,
  SiMongodb,
  SiMysql,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

import "../styles/SkillsCard.css";

function SkillsCard() {
  return (
    <section className="card skills-card" id="skills">

      <p className="section-label">SKILLS</p>

      <h2 className="skills-title">
        Technologies I Work With
      </h2>

      <div className="skills-grid">

        {/* Frontend */}

        <div className="skill-box">

          <h3>Frontend</h3>

          <ul>

            <li><FaHtml5 /> HTML5</li>

            <li><FaCss3Alt /> CSS3</li>

            <li><SiJavascript /> JavaScript</li>

            <li><FaReact /> React.js</li>

            <li><FaBootstrap /> Bootstrap</li>

          </ul>

        </div>

        {/* Backend */}

        <div className="skill-box">

          <h3>Backend</h3>

          <ul>

            <li><FaNodeJs /> Node.js</li>

            <li><SiExpress /> Express.js</li>

            <li><FaJava /> Java</li>

            <li><SiPython /> Python</li>

          </ul>

        </div>

        {/* Database */}

        <div className="skill-box">

          <h3>Database</h3>

          <ul>

            <li><SiMongodb /> MongoDB</li>

            <li><SiMysql /> SQL</li>

          </ul>

        </div>

        {/* Tools */}

        <div className="skill-box">

          <h3>Tools</h3>

          <ul>

            <li><FaGitAlt /> Git</li>

            <li><FaGithub /> GitHub</li>

            <li><VscVscode /> VS Code</li>

          </ul>

        </div>

      </div>

    </section>
  );
}

export default SkillsCard;