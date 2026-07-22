import { useEffect, useMemo, useRef } from 'react';
import * as LucideIcons from 'lucide-react';

const clamp01 = (value) => Math.min(1, Math.max(0, value));

const CARD_GAP = 40;
const STAGGER_DELAY = 0.07;
const SCALE_BACK = 0.88;
const OPACITY_BACK = 0.65;

const DnaContentCards = ({ cards = [], progressRef, orbitSpinRef, layer = 'front' }) => {
  const shellRef = useRef(null);
  const cardRefs = useRef([]);

  const dnaCards = useMemo(() => cards.filter(Boolean).slice(0, 6), [cards]);

  useEffect(() => {
    let rafId = 0;

    const animate = () => {
      const shell = shellRef.current;
      const elements = cardRefs.current;
      const progress = clamp01(progressRef?.current ?? 0);
      const dnaSpin = orbitSpinRef?.current ?? 0;
      const total = Math.max(elements.length, 1);
      const reveal = clamp01((progress - 0.02) / 0.18);

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (shell) {
        const layerFade = layer === 'front' ? 1 : 0.72;
        shell.style.opacity = String((0.18 + reveal * 0.82) * layerFade);
        shell.style.transform = `translate3d(0, 0, 0) scale(${0.988 + reveal * 0.012})`;
      }

      const frontIndex = Math.round(((dnaSpin % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / (Math.PI * 2) * total) % total;

      elements.forEach((card, index) => {
        if (!card) return;

        const staggerOffset = index * STAGGER_DELAY;
        const cardProgress = clamp01((progress - staggerOffset) / (1 - staggerOffset * 0.8));
        const startX = vw * 0.52;
        const endX = -vw * 0.52;
        const baseX = startX + (endX - startX) * cardProgress;

        const relIndex = ((index - frontIndex) % total + total) % total;
        const x = baseX - relIndex * CARD_GAP;

        const y = 0;

        const scale = relIndex === 0 ? 1 : Math.pow(SCALE_BACK, relIndex);
        const opacity = relIndex === 0 ? 1 : Math.pow(OPACITY_BACK, relIndex);

        card.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) scale(${scale})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = `${Math.round(300 + (total - relIndex) * 10)}`;
        card.style.visibility = 'visible';
        card.style.pointerEvents = 'none';
      });

      rafId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [progressRef, orbitSpinRef]);

  return (
    <div ref={shellRef} className={`dna-content-shell dna-content-shell--${layer}`} aria-hidden="true">
      <div className="dna-content-core" />
      {dnaCards.map((card, index) => {
        const Icon = LucideIcons[card.icon];

        return (
          <article
            key={`${card.title}-${index}`}
            ref={(node) => {
              cardRefs.current[index] = node;
            }}
            className={`dna-content-card ${index === 0 ? 'dna-content-card--accent' : ''}`}
          >
            <div className="dna-content-card__shine" />
            <div className="dna-content-card__header">
              <div className="dna-content-card__icon">
                {Icon ? <Icon size={22} strokeWidth={1.9} /> : null}
              </div>
              <span className="dna-content-card__eyebrow">{card.ctaLabel || 'Orbiting content'}</span>
            </div>

            <h3 className="dna-content-card__title">{card.title}</h3>
            <p className="dna-content-card__tagline">{card.tagline || card.desc}</p>
            <p className="dna-content-card__body">{card.desc}</p>

            <div className="dna-content-card__footer">
              <span>{card.benefits || 'View more'}</span>
              <span className="dna-content-card__line" />
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default DnaContentCards;
