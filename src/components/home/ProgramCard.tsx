"use client";

import Link from 'next/link';
import { useReveal } from '@/lib/useReveal';
import { Program } from '@/data/programs';

interface ProgramCardProps {
  program: Program;
}

export default function ProgramCard({ program }: ProgramCardProps) {
  // Use your generic reveal hook for the fade-in animation
  const { ref, isVisible } = useReveal<HTMLAnchorElement>();

  return (
    <Link 
      href={`/programs/${program.slug}`}
      ref={ref}
      className={`program-card reveal ${program.delayClass} ${isVisible ? 'active' : ''}`}
    >
      <div className="program-card-image">
        <img 
          src={program.image} 
          alt={program.title} 
          style={program.imageStyle || undefined}
        />
        <div className="overlay"></div>
      </div>
      <div className="program-card-body">
        <div 
          className="program-card-icon" 
          style={{ background: program.iconBackground, color: program.iconColor }}
        >
          <i className={program.icon} aria-hidden="true"></i>
        </div>
        <h3>{program.title}</h3>
        <p>{program.description}</p>
        <div className="learn-more">
          Learn More <i className="fas fa-arrow-right"></i>
        </div>
      </div>
    </Link>
  );
}
