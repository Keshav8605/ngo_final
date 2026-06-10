import ScrollReveal from "@/components/ScrollReveal";
import { ProgramData } from "@/types/program";

export default function ProgramWhyMatters({ data }: { data: ProgramData }) {
  if (!data.whyItMatters) return null;

  return (
    <section className="prog-section" style={{ background: "var(--bg-section)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prog-why-grid">
          <ScrollReveal variant="reveal-left">
            <div className="prog-section-label" style={{ color: data.themeColor.primary }}>Why This Matters</div>
            <h2 className="prog-section-title">{data.whyItMatters.title}</h2>
            <p className="prog-section-desc" style={{ marginBottom: "32px" }}>
              {data.whyItMatters.description}
            </p>
            <ul className="prog-why-points">
              {data.whyItMatters.points.map((point, index) => (
                <li key={index}>
                  <div className="prog-why-icon" style={{ background: data.themeColor.light, color: data.themeColor.primary }}>
                    <i className={point.icon}></i>
                  </div>
                  <div className="prog-why-text">
                    <h4>{point.title}</h4>
                    <p>{point.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <ScrollReveal variant="reveal-right" className="prog-why-visual">
            <img src={data.whyItMatters.visualImage} alt={data.whyItMatters.title} />
            <div className="prog-why-visual-overlay" style={{ background: `linear-gradient(135deg, ${data.themeColor.primary}, ${data.themeColor.primary})` }}>
              <h4>{data.whyItMatters.visualOverlay.title}</h4>
              <p>{data.whyItMatters.visualOverlay.subtitle}</p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
