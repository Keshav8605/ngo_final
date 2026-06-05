import { programsData } from '@/data/programs';
import ProgramCard from './ProgramCard';

export default function Programs() {
  return (
    <section className="programs-section section-padding" id="programs">
      <div className="container">
        
        {/* Header Block */}
        <div className="text-center mb-16" style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Our Programs
          </div>
          <h2 className="section-title">
            Building Impact through Multidimensional Efforts
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto', textAlign: 'center' }}>
            From classrooms to clinics and disaster relief to community support, our work reaches those who need it most—bringing hope and resilience.
          </p>
        </div>

        {/* Dynamic Grid Block */}
        <div className="programs-grid">
          {programsData.map((program) => (
            <ProgramCard key={program.slug} program={program} />
          ))}
        </div>
        
      </div>
    </section>
  );
}
