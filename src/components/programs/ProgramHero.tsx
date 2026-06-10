import Link from "next/link";
import { ProgramData } from "@/types/program";

export default function ProgramHero({ data }: { data: ProgramData }) {
  return (
    <>
      <Link href="/#programs" className="prog-back-link">
        <i className="fas fa-arrow-left"></i> All Programs
      </Link>

      <section className="prog-hero">
        <div className="prog-hero-bg">
          <img
            src={data.hero.image}
            alt={data.title}
            style={{ objectPosition: data.hero.imagePosition || "center" }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="prog-hero-content">
            <h1 style={{ fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)", fontWeight: 700 }}>
              {data.hero.title}
            </h1>
          </div>
        </div>
      </section>
    </>
  );
}
