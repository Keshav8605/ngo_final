import ScrollReveal from "@/components/ScrollReveal";
import { ProgramData } from "@/types/program";
import Link from "next/link";

export default function ProgramCTA({ data }: { data: ProgramData }) {
  if (!data.cta) return null;

  return (
    <section className="prog-section" style={{ background: "#fff" }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="prog-cta" style={{ background: `linear-gradient(135deg, ${data.themeColor.primary}, ${data.themeColor.primary})` }}>
          <h2>{data.cta.title}</h2>
          <p>{data.cta.description}</p>
          <div className="prog-cta-buttons">
            <Link href="/#donate" className="prog-cta-btn prog-cta-btn-primary" style={{ color: data.themeColor.primary }}>
              <i className="fas fa-heart"></i> {data.cta.buttonText}
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
