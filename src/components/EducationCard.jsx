import { FaGraduationCap } from "react-icons/fa";
import "../styles/EducationCard.css";

function EducationCard() {
  return (
    <section className="card education-card" id="education">

      <p className="section-label">
        EDUCATION
      </p>

      <h2 className="education-title">
        Academic Background
      </h2>

      {/* MCA */}

      <div className="education-box">

        <div className="education-icon">
          <FaGraduationCap />
        </div>

        <div className="education-content">

          <h3>Master of Computer Applications (MCA)</h3>

          <p className="college-name">
            Ashoka Women's Engineering College
          </p>

          <p className="university-name">
            JNTU Anantapur
          </p>

          <p className="education-duration">
            2023 – 2025
          </p>

        </div>

      </div>

      {/* B.Sc */}

      <div className="education-box">

        <div className="education-icon">
          <FaGraduationCap />
        </div>

        <div className="education-content">

          <h3>Bachelor of Science (B.Sc.)</h3>

          <p className="college-name">
            Vasavi Mahila Kalasala
          </p>

          <p className="university-name">
            Rayalaseema University
          </p>

          <p className="education-duration">
            2020 – 2023
          </p>

        </div>

      </div>

    </section>
  );
}

export default EducationCard;