import ScrollReveal from "@/components/ScrollReveal";
import { ProgramData } from "@/types/program";
import Link from "next/link";

export default function ProgramOther({ data }: { data: ProgramData }) {
  if (!data.otherPrograms || data.otherPrograms.length === 0) return null;

  return (
    <section className="prog-section-sm" style={{ background: "var(--bg-section)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12">
          <div className="prog-section-label" style={{ justifyContent: "center", color: data.themeColor.primary }}>Explore More</div>
          <h2 className="prog-section-title" style={{ textAlign: "center" }}>Other Programs</h2>
        </ScrollReveal>
        <ScrollReveal className="prog-other-grid">
          {data.otherPrograms.map((program) => (
            <Link key={program.id} href={program.link} className="prog-other-card">
              <div className="prog-other-card-img">
                <img src={program.image} alt={program.title} />
              </div>
              <div className="prog-other-card-body">
                <h4>{program.title}</h4>
                <p>{program.description}</p>
              </div>
            </Link>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
