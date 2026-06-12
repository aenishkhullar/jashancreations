import React, { useState, useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../../data/projects';
import Button from '../ui/Button';
import beforeImg from '../../assets/images/before.jpg';
import afterImg from '../../assets/images/after.jpg';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const containerRef = useRef(null);
  
  // Before/After Slider State
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const sliderContainerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  useGSAP(() => {
    // Reveal section header
    gsap.fromTo(
      '.featured-header',
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Before/after slider entrance
    gsap.fromTo(
      '.slider-entrance',
      { opacity: 0, scale: 0.96, y: 50 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.slider-entrance',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Project cards stagger animations
    gsap.fromTo(
      '.project-card-item',
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.project-grid-trigger',
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    // View All button reveal
    gsap.fromTo(
      '.all-projects-btn',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.all-projects-btn',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full py-24 md:py-32 px-6 md:px-12 flex flex-col items-center bg-lifted-cream"
    >
      <div className="w-full max-w-6xl">
        
        {/* Section Header */}
        <div className="featured-header mb-16 max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-signal-orange"></span>
            <span className="font-sans font-bold text-xs md:text-sm tracking-[0.56px] text-slate-gray uppercase">
              Selected Projects
            </span>
          </div>
          <h2 className="font-sans font-medium text-[32px] md:text-[48px] tracking-[-0.96px] leading-tight text-ink-black whitespace-pre-line">
            Transformations That Speak{'\n'}Through Design.
          </h2>
        </div>

        {/* BEFORE / AFTER SHOWCASE */}
        <div className="slider-entrance w-full flex flex-col items-center mb-20">
          <div 
            ref={sliderContainerRef}
            className="relative w-full aspect-[16/10] md:aspect-[21/9] rounded-[40px] overflow-hidden shadow-level2 bg-ink-black select-none touch-none cursor-ew-resize border border-ink-black/5"
            onMouseDown={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onTouchStart={() => setIsDragging(true)}
          >
            {/* After Image (Background) */}
            <img 
              src={afterImg} 
              alt="After transformation" 
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* Before Image (Foreground, clipped using CSS clip-path) */}
            <div 
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <img 
                src={beforeImg} 
                alt="Before transformation" 
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
            </div>

            {/* Divider line */}
            <div 
              className="absolute top-0 bottom-0 w-[1.5px] bg-white cursor-ew-resize z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Draggable Handle Button (Pill or circle from design.md) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-ink-black shadow-level2 flex items-center justify-center pointer-events-none select-none border border-ink-black/10">
                <div className="flex gap-1.5 items-center justify-center text-ink-black">
                  <svg className="w-3 h-3 fill-none stroke-current stroke-[2.5]" viewBox="0 0 24 24">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                  <svg className="w-3 h-3 fill-none stroke-current stroke-[2.5]" viewBox="0 0 24 24">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Labels for Before/After */}
            <div className="absolute top-6 left-6 bg-ink-black/60 backdrop-blur-sm text-white text-xs font-bold tracking-wider py-1.5 px-4 rounded-full select-none pointer-events-none uppercase">
              Before
            </div>
            <div className="absolute top-6 right-6 bg-white/80 backdrop-blur-sm text-ink-black text-xs font-bold tracking-wider py-1.5 px-4 rounded-full select-none pointer-events-none uppercase">
              After
            </div>
          </div>
          
          {/* Caption */}
          <p className="mt-4 font-sans text-sm font-body-custom text-slate-gray flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-signal-orange"></span>
            Drag to reveal the transformation.
          </p>
        </div>

        {/* PROJECT GRID */}
        <div className="project-grid-trigger w-full grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 pb-16">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card-item flex flex-col h-full bg-white rounded-[40px] shadow-level2 overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:shadow-level3"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[3/2] overflow-hidden bg-ink-black/5">
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                {/* Elegant dark overlay on hover */}
                <div className="absolute inset-0 bg-ink-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  {/* View Project indicator overlay */}
                  <span className="bg-white/95 backdrop-blur-sm text-ink-black text-sm font-semibold tracking-wide py-2.5 px-6 rounded-full shadow-level1 transform scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
                    View Project ↗
                  </span>
                </div>
              </div>

              {/* Content Container (Equal Heights) */}
              <div className="p-8 flex flex-col flex-grow justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-signal-orange"></span>
                    <span className="font-sans font-bold text-xs tracking-[0.56px] text-slate-gray uppercase">
                      {project.type}
                    </span>
                  </div>
                  <h3 className="font-sans font-medium text-2xl tracking-[-0.48px] text-ink-black">
                    {project.name}
                  </h3>
                </div>
                
                {/* View Project text link */}
                <div className="mt-8 flex items-center gap-1.5 text-sm font-body-custom text-ink-black/60 group-hover:text-ink-black transition-colors duration-300">
                  <span>Explore project details</span>
                  <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform duration-300">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* VIEW ALL PROJECTS */}
        <div className="all-projects-btn flex justify-center mt-6">
          <Button variant="secondary" className="px-8 py-2.5">
            View All Projects
          </Button>
        </div>

      </div>
    </section>
  );
}
