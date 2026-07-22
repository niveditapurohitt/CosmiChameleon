import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import DnaScrollScene from './DnaScrollScene';

gsap.registerPlugin(ScrollTrigger);

const HorizontalScrollRail = ({ children, dnaCards = [] }) => {
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(0);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;

    if (!stage || !track) return undefined;

    if (window.innerWidth <= 768) {
      progressRef.current = 0;
      return undefined;
    }

    const ctx = gsap.context(() => {
      const getDistance = () => Math.max(track.scrollWidth - window.innerWidth, 0);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
          }
        }
      });
    }, stage);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const scrollToSection = (id) => {
      const target = document.getElementById(id);
      if (!target) return;

      if (window.innerWidth <= 768 || !stageRef.current?.contains(target)) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      const stageTop = stageRef.current.getBoundingClientRect().top + window.scrollY;
      const panelOffset = Math.max(target.offsetLeft - window.innerWidth * 0.35, 0);

      window.scrollTo({
        top: stageTop + panelOffset,
        behavior: 'smooth'
      });
    };

    window.__cascadeScrollToSection = scrollToSection;

    return () => {
      if (window.__cascadeScrollToSection === scrollToSection) {
        delete window.__cascadeScrollToSection;
      }
    };
  }, []);

  return (
    <section ref={stageRef} className="horizontal-scroll-stage">
      <div className="horizontal-scroll-backdrop">
        <DnaScrollScene progressRef={progressRef} dnaCards={dnaCards} />
        <div className="horizontal-scroll-vignette" />
      </div>
      <div ref={trackRef} className="horizontal-track">
        {children}
      </div>
    </section>
  );
};

export default HorizontalScrollRail;
