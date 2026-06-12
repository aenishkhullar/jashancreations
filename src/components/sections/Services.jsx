import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { services } from '../../data/services';
import Button from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Reveal service cards on scroll
    gsap.fromTo(
      '.service-card',
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Fade in ghost watermark
    gsap.fromTo(
      '.ghost-title',
      { opacity: 0, x: -50 },
      {
        opacity: 0.45,
        x: 0,
        duration: 2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%'
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative w-full py-24 md:py-32 px-6 md:px-12 flex flex-col items-center bg-canvas-cream overflow-hidden"
    >
      {/* Ghost Watermark Text */}
      <div className="absolute top-1/4 left-4 md:left-24 text-[80px] md:text-[140px] font-sans font-bold leading-none select-none pointer-events-none text-[#E6E0D8] z-0 ghost-title">
        EXPERTISE
      </div>

      <div className="w-full max-w-6xl relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-signal-orange"></span>
            <span className="font-sans font-bold text-xs md:text-sm tracking-[0.56px] text-slate-gray uppercase">
              Capabilities
            </span>
          </div>
          <h2 className="font-sans font-medium text-[32px] md:text-[48px] tracking-[-0.96px] leading-tight text-ink-black whitespace-pre-line">
            Designing Spaces That Balance{'\n'}Function, Luxury & Vision.
          </h2>
        </div>

        {/* Clean 3-Column Premium Rectangular Grid */}
        <div className="relative w-full grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-8">
          
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col service-card relative z-10 w-full"
            >
              
              {/* Premium Rectangular Card (Rounded 40px, aspect-ratio 3/2) */}
              <div className="relative w-full aspect-[3/2] rounded-[40px] bg-white shadow-level2 group overflow-visible mb-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-level3">
                
                {/* Image container */}
                <div className="w-full h-full rounded-[40px] overflow-hidden bg-ink-black/5">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* White satellite CTA docked bottom-right (protruding ~40% outside) */}
                <div className="absolute bottom-4 right-6 z-20">
                  <Button 
                    variant="satellite" 
                    aria-label={`Learn more about ${service.title}`}
                  />
                </div>
              </div>

              {/* Service Details below */}
              <div className="px-4">
                <div className="inline-flex items-center gap-1.5 mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal-orange"></span>
                  <span className="font-sans font-bold text-xs tracking-[0.56px] text-slate-gray uppercase">
                    {service.eyebrow}
                  </span>
                </div>
                <h3 className="font-sans font-medium text-2xl tracking-[-0.48px] text-ink-black">
                  {service.title}
                </h3>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
