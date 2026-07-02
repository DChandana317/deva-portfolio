import profile from "../assets/images/profile.jpg";

import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaDownload
} from "react-icons/fa";

import "../styles/ProfileCard.css";

function ProfileCard() {
  return (
    <section className="card profile-card">

      <img
        src={profile}
        alt="Deva Chandana"
        className="profile-image"
      />

      <h2>Deva Chandana</h2>

      <p className="profile-role">
        Aspiring Software Engineer
      </p>

      <div className="availability">

        <span className="online-dot"></span>

        Open to Work

      </div>

      <div className="profile-info">

        <p>
          <FaMapMarkerAlt />
          Andhra Pradesh, India
        </p>

        <p>
          <FaEnvelope />
          devachandanachinnu@gmail.com
        </p>

      </div>

      <a
        href="/Deva_Chandana_Resume.pdf"
        target="_blank"
        rel="noreferrer"
        className="resume-download"
      >
        <FaDownload />
        Download Resume
      </a>

    </section>
  );
}

export default ProfileCard;