import "../styles/ExperienceCard.css";
import smartInternzLogo from "../assets/images/companies/smartinternz.png";
import infosysLogo from "../assets/images/companies/infosys.png";

function ExperienceCard() {
  return (
    <section className="card experience-card" id="experience">

      <p className="section-label">
        PROFESSIONAL EXPERIENCE
      </p>

      <h2 className="experience-title">
        Internship & Industry Training
      </h2>

      {/* Infosys Training */}

      <div className="experience-box">

        <div className="company-logo-container">
          <img
            src={infosysLogo}
            alt="Infosys"
            className="company-logo"
          />
        </div>

        <div className="experience-content">

          <h3>System Engineer Trainee</h3>

          <p className="company-name">
            Infosys Limited
          </p>

          <p className="experience-duration">
            September 2025 – March 2026
          </p>

          <p className="experience-description">
            Completed System Engineer training with practical exposure to 
            Java, SQL, Full Stack Development, Git, and software engineering practices.
          </p>

        </div>

      </div>

      {/* Salesforce Internship */}

      <div className="experience-box">

        <div className="company-logo-container">
          <img
             src={smartInternzLogo}
             alt="SmartInternz"
             className="company-logo"
          />
        </div>

        <div className="experience-content">

          <h3>Salesforce Developer Intern</h3>

          <p className="company-name">
            SmartInternz
          </p>

          <p className="experience-duration">
            August 2022 – October 2022
          </p>

          <p className="experience-description">
            Completed a Salesforce Developer Internship with hands-on experience 
            in Apex, LWC, SOQL, CRM concepts, and Salesforce application development.
          </p>

        </div>

      </div>

    </section>
  );
}

export default ExperienceCard;