"use client";

import { useEffect, useRef } from 'react';
import { Voice } from '@/data/Voices';

interface VideoModalProps {
  voice: Voice | null;
  onClose: () => void;
}

export default function VideoModal({ voice, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (voice) {
      // Lock background scrolling when modal is open
      document.body.style.overflow = 'hidden';
      
      if (videoRef.current) {
        // Explicitly load the new source and attempt auto-playback
        videoRef.current.load();
        videoRef.current.play().catch(e => {
          console.warn("Browser auto-play policy prevented playback.", e);
        });
      }
    } else {
      // Restore background scrolling
      document.body.style.overflow = '';
      if (videoRef.current) {
        videoRef.current.pause();
      }
    }

    // Cleanup prevents scroll-lock bug if unmounted unexpectedly
    return () => {
      document.body.style.overflow = '';
    };
  }, [voice]);

  if (!voice) return null;

  return (
    <div className="video-modal active" id="videoModal">
      <div className="video-modal__backdrop" onClick={onClose}></div>
      <button className="video-modal__close" aria-label="Close video" onClick={onClose}>
        <i className="fas fa-times"></i>
      </button>
      
      <div className="video-modal__content">
        <div className="video-modal__video-wrap">
          <video id="videoModalPlayer" controls preload="metadata" ref={videoRef} autoPlay>
            <source src={voice.video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        
        <div className="video-modal__info">
          <div className="video-modal__info-text">
            <h4 id="videoModalSpeakerName">{voice.speaker}</h4>
            <p id="videoModalSpeakerRole">{voice.role}</p>
          </div>
          <span className="video-modal__info-badge" id="videoModalBadge">
            {voice.badge}
          </span>
        </div>
      </div>
    </div>
  );
}
