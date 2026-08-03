import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './GalleryDetail.css';
import { galleryContainers } from './Gallery';

const GalleryDetail = () => {
  const { id } = useParams();
  const [lightbox, setLightbox] = useState(null);
  
  // Find the container based on the ID
  const container = galleryContainers.find(c => c.id === id);
  
  if (!container) {
    return (
      <div className="gallery-detail-page">
        <div className="page-container">
          <h1>Gallery not found</h1>
          <Link to="/gallery" className="back-btn">← Back to Gallery</Link>
        </div>
      </div>
    );
  }

  const openLightbox = (index) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  const prev = () => setLightbox((lightbox - 1 + container.images.length) % container.images.length);
  const next = () => setLightbox((lightbox + 1) % container.images.length);

  return (
    <div className="gallery-detail-page">
      
      {/* Header */}
      <section className="gallery-detail-header">
        <div className="page-container">
          <Link to="/gallery" className="back-btn">← Back to Gallery</Link>
          <h1>{container.title}</h1>
          <p>Explore our {container.images.length} featured images</p>
        </div>
      </section>

      {/* Images Grid */}
      <section className="gallery-detail-grid-section">
        <div className="page-container">
          <div className="gallery-detail-grid">
            {container.images.map((image, index) => (
              <div 
                key={index} 
                className="gallery-detail-item"
                onClick={() => openLightbox(index)}
              >
                <img src={image.src} alt={image.caption} />
                <div className="gallery-detail-caption">{image.caption}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>✕</button>
            <button className="lightbox-nav prev" onClick={prev}>‹</button>
            <img src={container.images[lightbox].src} alt={container.images[lightbox].caption} />
            <p className="lightbox-caption">{container.images[lightbox].caption}</p>
            <button className="lightbox-nav next" onClick={next}>›</button>
          </div>
        </div>
      )}

    </div>
  );
};

export default GalleryDetail;