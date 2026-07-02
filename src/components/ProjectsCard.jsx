import { useState } from "react";
import projects from "../data/projects";
import ImageModal from "./ImageModal";

import "../styles/ProjectsCard.css";



function ProjectsCard() {

  const [isOpen, setIsOpen] = useState(false);

  const [images, setImages] = useState([]);

  const [currentImage, setCurrentImage] = useState(0);

  return (
    <section className="projects-section" id="projects">

      <p className="section-label">
        FEATURED PROJECTS
      </p>

      <h2 className="projects-title">
        Projects That Reflect My Skills
      </h2>

      <p className="projects-subtitle">
        A collection of projects that showcase my Full Stack Development and
        problem-solving skills.
      </p>

      <div className="projects-grid">

        {projects.map((project) => (

          <div className="card project-card" key={project.id}>

            {/* Project Image */}

            <div className="project-image">

              <img
                src={project.image}
                alt={project.title}
              />

            </div>

            <span className="project-category">
              {project.category}
            </span>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="tech-list">

              {project.technologies.map((tech) => (

                <span key={tech}>
                  {tech}
                </span>

              ))}

            </div>

            <div className="project-buttons">

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <button disabled>
                Live Demo
              </button>

            </div>

            <button
              className="gallery-btn"
              onClick={() => {
                setImages(project.screenshots);
                setCurrentImage(0);
                setIsOpen(true);
              }}
            >
              View Screenshots
            </button>

          </div>

        ))}

      </div>

      <ImageModal
        images={images}
        currentImage={currentImage}
        setCurrentImage={setCurrentImage}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />

    </section>
  );
}

export default ProjectsCard;