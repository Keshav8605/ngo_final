"use client";

import { useState } from 'react';
import { useReveal } from '@/lib/useReveal';
import { voicesData, Voice } from "@/data/voices";
import VoiceCard from './VoiceCard';
import VideoModal from './VideoModal';

export default function VoicesCarousel() {
  const { ref: headerRef, isVisible: isHeaderVisible } = useReveal<HTMLDivElement>();
  const { ref: carouselRef, isVisible: isCarouselVisible } = useReveal<HTMLDivElement>();
  
  const [activeVideo, setActiveVideo] = useState<Voice | null>(null);

  // Duplicating the array satisfies your CSS animation loop logic without snapping
  const duplicatedVoices = [...voicesData, ...voicesData];

  return (
    <section className="voices-section section-padding" id="voices">
      <div className="container">
        
        {/* Animated Text Header */}
        <div 
          ref={headerRef} 
          className={`reveal ${isHeaderVisible ? 'active' : ''}`} 
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Voices from the Field
          </div>
          <h2 className="section-title">Leaders Championing Change</h2>
          <p className="section-subtitle" style={{ margin: '0 auto', textAlign: 'center' }}>
            Hear from the experts, doctors, educators, and changemakers who are driving impact across our programs.
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          ref={carouselRef} 
          className={`voices-carousel reveal ${isCarouselVisible ? 'active' : ''}`} 
          id="voicesCarousel"
        >
          <div className="voices-track" id="voicesTrack">
            {duplicatedVoices.map((voice, index) => (
              <VoiceCard 
                key={`${voice.id}-${index}`} 
                voice={voice} 
                onClick={setActiveVideo} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Conditionally rendered Portal/Modal Component */}
      <VideoModal voice={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
