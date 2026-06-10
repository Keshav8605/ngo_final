import ScrollReveal from "@/components/ScrollReveal";
import { ProgramData } from "@/types/program";

export default function ProgramOverview({ data }: { data: ProgramData }) {
  return (
    <section className="prog-section" style={{ background: "#fff" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prog-about-grid">
          <ScrollReveal variant="reveal-left">
            <div className="prog-about-image">
              <img
                src={data.overview.image}
                alt={data.overview.title}
                style={{ objectPosition: data.overview.imagePosition || "center" }}
              />
            </div>
          </ScrollReveal>
          <ScrollReveal variant="reveal-right">
            <div className="prog-section-label">About This Program</div>
            <h2 className="prog-section-title">{data.overview.title}</h2>
            {data.overview.paragraphs.map((para, index) => (
              <p
                key={index}
                className={index === 0 ? "prog-section-desc" : ""}
                style={index > 0 ? { color: "var(--text-body)", marginTop: "16px", lineHeight: "1.8" } : {}}
              >
                {para}
              </p>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
