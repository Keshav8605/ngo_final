import ScrollReveal from "@/components/ScrollReveal";
import { ProgramData } from "@/types/program";

export default function ProgramImpact({ data }: { data: ProgramData }) {
  return (
    <section className="prog-impact" style={{ background: "#fff", padding: "20px 0 50px" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prog-impact-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "30px" }}>
          {data.impact.map((stat, index) => (
            <ScrollReveal key={index} delayClass={`delay-${index + 1}`} className="text-center">
              <div style={{
                width: "54px", height: "54px", background: data.themeColor.light, borderRadius: "16px",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem",
                margin: "0 auto 16px", color: data.themeColor.primary
              }}>
                <i className={stat.icon}></i>
              </div>
              <div style={{ fontSize: "2.2rem", fontWeight: 800, color: "#1a1a1a", lineHeight: 1, marginBottom: "6px" }}>
                {stat.value}
              </div>
              <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "#777", textTransform: "uppercase", letterSpacing: "1.2px" }}>
                {stat.label}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
