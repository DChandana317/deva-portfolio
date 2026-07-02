import Navbar from "./components/Navbar";
import HeroCard from "./components/HeroCard";
import ProfileCard from "./components/ProfileCard";
import AboutCard from "./components/AboutCard";
import SkillsCard from "./components/SkillsCard";
import ProjectsCard from "./components/ProjectsCard";
import ExperienceCard from "./components/ExperienceCard";
import EducationCard from "./components/EducationCard";
import ContactCard from "./components/ContactCard";
import Footer from "./components/Footer";

import "./styles/App.css";

function App() {
  return (
    <>
      <Navbar />

      <main className="container">

        {/* Hero Section */}
        <section className="hero-section">
          <HeroCard />
          <ProfileCard />
        </section>

        {/* About + Skills */}
        <section className="about-section">
          <AboutCard />
          <SkillsCard />
        </section>

        {/* Projects */}
        <section className="projects-section">
          <ProjectsCard />
        </section>

        {/* Education */}
          <section className="education-section">
           <EducationCard />
          </section>

        {/* Experience */}
          <section className="experience-section">
           <ExperienceCard />
          </section>

        {/* Contact */}
        <section className="contact-section">
          <ContactCard />
        </section>

      </main>

      <Footer />
    </>
  );
}

export default App;