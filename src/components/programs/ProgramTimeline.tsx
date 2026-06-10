import ScrollReveal from "@/components/ScrollReveal";
import { ProgramData } from "@/types/program";

export default function ProgramTimeline({ data }: { data: ProgramData }) {
  return (
    <section className="prog-section" style={{ background: "#fff" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <div className="prog-section-label" style={{ justifyContent: "center", color: data.themeColor.primary }}>
            Our Process
          </div>
          <h2 className="prog-section-title" style={{ textAlign: "center" }}>
            {data.timeline.title}
          </h2>
          <p className="prog-section-desc mx-auto" style={{ textAlign: "center" }}>
            {data.timeline.subtitle}
          </p>
        </ScrollReveal>
        <div className="prog-timeline">
          {data.timeline.steps.map((step, index) => (
            <ScrollReveal key={index} delayClass={`delay-${index + 1}`} className="prog-timeline-item">
              <div
                className="prog-timeline-dot"
                style={{
                  background: data.themeColor.light,
                  borderColor: data.themeColor.primary,
                  color: data.themeColor.primary,
                }}
              >
                0{index + 1}
              </div>
              <div className="prog-timeline-content">
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
