import ScrollReveal from "@/components/ScrollReveal";
import { ProgramData } from "@/types/program";
import Link from "next/link";

export default function ProgramGalleryPreview({ data }: { data: ProgramData }) {
  if (!data.galleryCta) return null;
  
  return (
    <section className="prog-section" style={{ background: "#fff" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <div className="prog-section-label" style={{ justifyContent: "center", color: data.themeColor.primary }}>
            Gallery
          </div>
          <h2 className="prog-section-title" style={{ textAlign: "center" }}>
            {data.galleryCta.title}
          </h2>
          <p className="prog-section-desc mx-auto" style={{ textAlign: "center", marginBottom: "40px" }}>
            {data.galleryCta.description}
          </p>
          <Link href={data.galleryCta.link} className="edu-gallery-btn" style={{ background: `linear-gradient(135deg, ${data.themeColor.primary}, ${data.themeColor.primary})` }}>
            <i className="fas fa-images"></i> View Full Gallery
            <span className="edu-gallery-btn-arrow">
              <i className="fas fa-arrow-right"></i>
            </span>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
