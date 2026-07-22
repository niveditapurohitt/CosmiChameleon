import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroScrollSection = ({
  videoSrc = '/bg_desktop.mp4'
}) => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const contentRef = useRef(null);
  const pauseTimerRef = useRef(null);
  const updateFrameRef = useRef(null);
  const latestVelocityRef = useRef(0);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const contentBox = contentRef.current;

    if (!section || !video || !contentBox) return undefined;

    let videoTrigger = null;

    const stopVideo = () => {
      if (!video.paused) {
        video.pause();
      }

      if (pauseTimerRef.current) {
        window.clearTimeout(pauseTimerRef.current);
        pauseTimerRef.current = null;
      }
    };

    const startVideo = (velocity) => {
      const speed = Math.abs(velocity) / 2200 || 0.5;
      video.playbackRate = Math.max(0.45, Math.min(1.15, speed));

      if (video.paused) {
        video.play().catch(() => {});
      }

      if (pauseTimerRef.current) {
        window.clearTimeout(pauseTimerRef.current);
      }

      pauseTimerRef.current = window.setTimeout(stopVideo, 120);
    };

    const scheduleVideoUpdate = (velocity) => {
      latestVelocityRef.current = velocity;

      if (updateFrameRef.current) {
        return;
      }

      updateFrameRef.current = window.requestAnimationFrame(() => {
        updateFrameRef.current = null;
        startVideo(latestVelocityRef.current);
      });
    };

    videoTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom top',
      onUpdate: (self) => {
        scheduleVideoUpdate(self.getVelocity() || 0);
      },
      onLeave: stopVideo,
      onLeaveBack: stopVideo,
      onRefresh: stopVideo
    });

    stopVideo();

    const ctx = gsap.context(() => {
      gsap.fromTo(contentBox,
        {
          y: 0,
          opacity: 1
        },
        {
          y: -42,
          opacity: 0.55,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom 30%',
            scrub: 1.4
          }
        }
      );
    }, section);

    return () => {
      if (videoTrigger) {
        videoTrigger.kill();
      }
      if (updateFrameRef.current) {
        window.cancelAnimationFrame(updateFrameRef.current);
        updateFrameRef.current = null;
      }
      if (pauseTimerRef.current) {
        window.clearTimeout(pauseTimerRef.current);
        pauseTimerRef.current = null;
      }
      stopVideo();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="hero-scroll-section">
      <div className="hero-scroll-sticky">
        <div className="hero-scroll-backdrop" />
        <div className="hero-scroll-video-shell">
          <video className="hero-scroll-video" ref={videoRef} muted loop playsInline preload="auto">
            <source src={videoSrc} type="video/mp4" />
          </video>
          <div className="hero-scroll-video-overlay" />
        </div>

        <div className="hero-scroll-copy">
          <div className="content-box centered hero-card" ref={contentRef} style={{ visibility: 'hidden', pointerEvents: 'none' }}>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroScrollSection;
