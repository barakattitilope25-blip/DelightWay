import React from 'react';
import { Link } from 'react-router-dom';
import './ProjectCards.css';
import { galleryContainers } from '../gallery/Gallery';

const ProjectCards = () => {
  return (
    <section className="project-cards-section">
      <div className="page-container">
        <div className="project-cards-header">
          <span className="project-eyebrow">OUR PROJECTS</span>
          <h2>Recent Work Portfolio</h2>
          <p>Explore our latest electrical installations and innovative solutions</p>
        </div>
        
        <div className="project-cards-grid">
          {galleryContainers.map((container, index) => (
            <Link 
              key={index}
              to={`/gallery/${container.id}`}
              className="project-card"
            >
              <div className="project-card-image">
                <img src={container.mainImage.src} alt={container.title} />
                <div className="project-card-overlay">
                  <div className="project-card-content">
                    <h3>{container.title}</h3>
                    <p>View {container.images.length} Projects</p>
                    <span className="project-card-arrow">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="project-cards-cta">
          <Link to="/gallery" className="view-all-btn">
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectCards;