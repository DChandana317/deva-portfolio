import "../styles/AboutCard.css";

function AboutCard() {
  return (
    <section className="card about-card" id="about">

      <p className="section-label">ABOUT</p>

      <h2 className="about-title">
        Passionate about building modern software
        that solves real-world problems.
      </h2>

      <div className="about-tags">

        <span>MCA Graduate</span>

        <span>Full Stack Development</span>

        <span>AI Enthusiast</span>

        <span>Problem Solver</span>

        <span>Continuous Learner</span>

      </div>

      <p className="about-description">
        I'm an MCA graduate passionate about Full Stack Development. 
        I enjoy building modern web applications and continuously 
        learning new technologies to grow as a Software Engineer.

        <br /><br />

        I enjoy building real-world projects and continuously 
        improving my skills through hands-on learning. 
        My goal is to grow as a Software Engineer and 
        contribute to meaningful software solutions.

      </p>

    </section>
  );
}

export default AboutCard;