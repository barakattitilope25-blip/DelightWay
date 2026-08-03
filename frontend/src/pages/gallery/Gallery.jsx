import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Gallery.css';
import Footer from '../../components/Footer';
// Original images (keeping for other containers)
import img1 from '../../assets/img/High-resolution_professional_photograph_of_African_202605101600.jpeg';
import img2 from '../../assets/img/High-resolution_professional_photograph_of_African_202605101600(1).jpeg';
import img3 from '../../assets/img/High-resolution_professional_photograph_of_African_202605101604.jpeg';
import img4 from '../../assets/img/High-resolution_professional_photograph_of_African_202605101604(1).jpeg';
import img5 from '../../assets/img/Professional_African_electrical_technician_inspecting_202605101608.jpeg';
import img6 from '../../assets/img/Professional_African_electrical_technician_inspecting_202605101608(1).jpeg';
import img7 from '../../assets/img/Professional_team_photo_of_African_202605101614.jpeg';
import img8 from '../../assets/img/Professional_team_photo_of_African_202605101614(1).jpeg';
import img9 from '../../assets/img/Gemini_Generated_Image_f0t5ulf0t5ulf0t5.png';

// New images for first container
import imgK from '../../assets/img/K.jpg';
import imgH from '../../assets/img/H.jpg';
import imgJ from '../../assets/img/J.jpg';
import imgL from '../../assets/img/L.jpg';
import imgL1 from '../../assets/img/L1.jpg';
import imgL2 from '../../assets/img/L2.jpg';
import imgL3 from '../../assets/img/L3.jpg';
import imgL4 from '../../assets/img/L4.jpg';
import imgO from '../../assets/img/O.jpg';
import imgP from '../../assets/img/P.jpg';
import imgS from '../../assets/img/S.jpg';
import imgA from '../../assets/img/A.jpg';
import imgI from '../../assets/img/I.jpg';
import imgG from '../../assets/img/G.jpg';

// New images for second container
import imgC from '../../assets/img/C.jpg';
import imgD from '../../assets/img/D.jpg';
import imgB from '../../assets/img/B.jpg';
import imgN from '../../assets/img/N.jpg';
import imgR from '../../assets/img/R.jpg';
import imgT1 from '../../assets/img/T1.jpg';
import imgT2 from '../../assets/img/T2.jpg';
import imgT3 from '../../assets/img/T3.jpg';
import imgT4 from '../../assets/img/T4.jpg';
import imgT5 from '../../assets/img/T5.jpg';
import imgT6 from '../../assets/img/T6.jpg';

// New images for third container
import imgB9 from '../../assets/img/B9.jpg';
import imgB2 from '../../assets/img/B 2.jpg'; // Note: has space in filename
import imgB1 from '../../assets/img/B1.jpg';
import imgB3 from '../../assets/img/B3.jpg';
import imgB4 from '../../assets/img/B4.jpg';
import imgB5 from '../../assets/img/B5.jpg';
import imgB6 from '../../assets/img/B6.jpg';
import imgB7 from '../../assets/img/B7.jpg';
import imgF from '../../assets/img/F.jpg';
import imgB10 from '../../assets/img/B10.jpg';

// Group images into 3 main containers, each containing 3 images
const galleryContainers = [
  {
    id: 'residential',
    title: 'Residential Projects',
    mainImage: { src: imgK, caption: 'Residential Project K' },
    images: [
      { src: imgK, caption: 'Residential Project K' },
      { src: imgH, caption: 'Residential Project H' },
      { src: imgJ, caption: 'Residential Project J' },
      { src: imgL, caption: 'Residential Project L' },
      { src: imgL1, caption: 'Residential Project L1' },
      { src: imgL2, caption: 'Residential Project L2' },
      { src: imgL3, caption: 'Residential Project L3' },
      { src: imgL4, caption: 'Residential Project L4' },
      { src: imgO, caption: 'Residential Project O' },
      { src: imgP, caption: 'Residential Project P' },
      { src: imgS, caption: 'Residential Project S' },
      { src: imgA, caption: 'Residential Project A' },
      { src: imgI, caption: 'Residential Project I' },
      { src: imgG, caption: 'Residential Project G' }
    ]
  },
  {
    id: 'commercial',
    title: 'Commercial Projects',
    mainImage: { src: imgC, caption: 'Commercial Project C' },
    images: [
      { src: imgC, caption: 'Commercial Project C' },
      { src: imgD, caption: 'Commercial Project D' },
      { src: imgB, caption: 'Commercial Project B' },
      { src: imgN, caption: 'Commercial Project N' },
      { src: imgR, caption: 'Commercial Project R' },
      { src: imgT1, caption: 'Commercial Project T1' },
      { src: imgT2, caption: 'Commercial Project T2' },
      { src: imgT3, caption: 'Commercial Project T3' },
      { src: imgT4, caption: 'Commercial Project T4' },
      { src: imgT5, caption: 'Commercial Project T5' },
      { src: imgT6, caption: 'Commercial Project T6' }
    ]
  },
  {
    id: 'team',
    title: 'Our Professional Team',
    mainImage: { src: imgB9, caption: 'Professional Team B9' },
    images: [
      { src: imgB9, caption: 'Professional Team B9' },
      { src: imgB2, caption: 'Professional Team B2' },
      { src: imgB1, caption: 'Professional Team B1' },
      { src: imgB3, caption: 'Professional Team B3' },
      { src: imgB4, caption: 'Professional Team B4' },
      { src: imgB5, caption: 'Professional Team B5' },
      { src: imgB6, caption: 'Professional Team B6' },
      { src: imgB7, caption: 'Professional Team B7' },
      { src: imgF, caption: 'Professional Team F' },
      { src: imgB10, caption: 'Professional Team B10' }
    ]
  }
];

// Export this for use in other components
export { galleryContainers };

const Gallery = () => {
  const navigate = useNavigate();

  const handleContainerClick = (containerId) => {
    navigate(`/gallery/${containerId}`);
  };

  return (
    <div className="gallery-page">

      {/* Header */}
      <section className="gallery-header">
        <h1>Project Gallery</h1>
        <p>Click on any category to view our work in detail.</p>
      </section>

      {/* Grid - Only showing 3 main containers */}
      <section className="gallery-grid-section">
        <div className="page-container">
          <div className="gallery-grid">
            {galleryContainers.map((container, containerIndex) => (
              <div 
                key={containerIndex} 
                className="gallery-container"
                onClick={() => handleContainerClick(container.id)}
              >
                <div className="gallery-item main-item">
                  <img src={container.mainImage.src} alt={container.mainImage.caption} />
                  <div className="gallery-caption">{container.mainImage.caption}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
