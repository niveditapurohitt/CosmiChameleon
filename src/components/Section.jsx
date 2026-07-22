import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

  const Section = ({ id, index, isServices, centered, isStats, isHero, wider, centeredLastRow }) => {
  const sectionRef = useRef();
  const isContactSection = id === 'section-contact';
  
  useEffect(() => {
    if (!sectionRef.current) return;

    const revealTarget = sectionRef.current.querySelector('.content-box') || sectionRef.current.querySelector('.services-grid');
    if (revealTarget) {
      const isHorizontalRailSection = Boolean(sectionRef.current.closest('.horizontal-track'));

      if (isHorizontalRailSection) {
        gsap.set(revealTarget, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(revealTarget, 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play reverse play reverse",
          }
        }
      );
    }
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id={id || `section-${index}`} 
      className={`
        ${isServices ? 'services-section' : ''} 
        ${centered ? 'centered' : ''} 
        ${isStats ? 'stats-section' : ''} 
        ${isHero ? 'hero-section' : ''}
        ${wider ? 'wider-section' : ''}
        ${isContactSection ? 'contact-section' : ''}
    `} 
  >
      <div className={`
        ${isServices ? 'services-grid' : 'content-box'} 
        ${centered ? 'centered' : ''} 
        ${wider ? 'wider' : ''}
        ${isContactSection ? 'contact-content' : ''}
        `} style={{ visibility: 'hidden', pointerEvents: 'none' }}>
        {/* Section content temporarily hidden so the horizontal rail keeps its structure only. */}
    
      </div>
      {isContactSection && (
        <p className="section-copyright">© 2026 CosmiChameleon.io - Adapting to the Stars</p>
      )}
    </section>
  );
};

export default Section;
