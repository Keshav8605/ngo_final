import { Voice } from '@/data/Voices';

interface VoiceCardProps {
  voice: Voice;
  onClick: (voice: Voice) => void;
}

export default function VoiceCard({ voice, onClick }: VoiceCardProps) {
  return (
    <div 
      className="voice-card" 
      onClick={() => onClick(voice)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { 
        if (e.key === 'Enter' || e.key === ' ') onClick(voice); 
      }}
    >
      <div className="voice-card__thumb">
        <img 
          src={voice.thumbnail} 
          alt={`${voice.program} — ${voice.speaker}`} 
          loading="lazy"
          style={voice.thumbnailStyle || undefined}
        />
        <span className="voice-card__badge">{voice.badge}</span>
        <div className="voice-card__play">
          <i className="fas fa-play" aria-hidden="true"></i>
        </div>
        <span className="voice-card__duration">{voice.duration}</span>
      </div>
      
      <div className="voice-card__body">
        <div className="voice-card__speaker">
          <div className="voice-card__speaker-info">
            <h4>{voice.speaker}</h4>
            <p>{voice.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
