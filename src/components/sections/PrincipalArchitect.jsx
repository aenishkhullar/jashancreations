import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aboutimg2 from '../../assets/images/aboutimg2.jpg';

gsap.registerPlugin(ScrollTrigger);

export default function PrincipalArchitect() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Subtle reveal animation for the image
    gsap.fromTo(
      '.architect-image-wrapper',
      { opacity: 0, scale: 0.96, y: 40 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Staggered reveal for text content
    gsap.fromTo(
      '.architect-text-item',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section
      id="architect"
      ref={containerRef}
      className="relative w-full py-24 md:py-32 px-6 md:px-12 flex flex-col items-center bg-canvas-cream stack-section"
    >
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        
        {/* Left Column: Editorial Content (Opposite layout) */}
        <div className="flex flex-col items-start max-w-xl order-2 md:order-1">
          {/* Eyebrow */}
          <div className="architect-text-item opacity-0 inline-flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-signal-orange"></span>
            <span className="font-sans font-bold text-xs md:text-sm tracking-[0.56px] text-slate-gray uppercase">
              Leadership
            </span>
          </div>

          {/* Headline */}
          <h2 className="architect-text-item opacity-0 font-sans font-medium text-[36px] md:text-[48px] tracking-[-0.96px] leading-tight text-ink-black mb-2">
            Principal Architect – Satbeer Singh
          </h2>

          {/* Subheading */}
          <h3 className="architect-text-item opacity-0 font-sans text-xl md:text-2xl font-normal text-light-orange italic mb-6">
            My designs are sincere, natural and unforced!
          </h3>

          {/* Body Copy */}
          <div className="architect-text-item opacity-0 space-y-4">
            <p className="font-sans font-body-custom text-base md:text-lg leading-relaxed text-ink-black/85">
              From concept to creation, our projects reflect refined architectural excellence.
            </p>
            <p className="font-sans font-body-custom text-base md:text-lg leading-relaxed text-ink-black/85">
              We shape projects with passion, purpose & premium detailing.
            </p>
          </div>
        </div>

        {/* Right Column: Image (Stadium shape, opposite layout) */}
        <div className="architect-image-wrapper opacity-0 w-full aspect-[4/5] md:aspect-[3/4] bg-ink-black/5 rounded-[40px] overflow-hidden shadow-level2 group order-1 md:order-2">
          <img
            src={aboutimg2}
            alt="Satbeer Singh - Principal Architect"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>

      </div>
    </section>
  );
}
