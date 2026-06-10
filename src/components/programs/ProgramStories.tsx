import ScrollReveal from "@/components/ScrollReveal";
import { ProgramData } from "@/types/program";

export default function ProgramStories({ data }: { data: ProgramData }) {
  return (
    <section className="prog-section" style={{ background: "var(--bg-section)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <div className="prog-section-label" style={{ justifyContent: "center", color: data.themeColor.primary }}>
            Real Stories
          </div>
          <h2 className="prog-section-title" style={{ textAlign: "center" }}>
            {data.stories.title}
          </h2>
          <p className="prog-section-desc mx-auto" style={{ textAlign: "center" }}>
            {data.stories.subtitle}
          </p>
        </ScrollReveal>
        <div className="prog-stories-grid">
          {data.stories.items.map((story, index) => (
            <ScrollReveal key={index} delayClass={`delay-${index + 1}`} className="prog-story-card">
              <div className="prog-story-image" style={{ height: "350px" }}>
                <img src={story.image} alt={story.authorName} style={{ objectPosition: "center 20%" }} />
              </div>
              <div className="prog-story-body">
                <div className="prog-story-quote" style={{ borderLeftColor: data.themeColor.primary }}>
                  "{story.quote}"
                </div>
                <div className="prog-story-author">
                  <div className="prog-story-avatar" style={{ background: story.authorBgColor }}>
                    {story.authorInitials}
                  </div>
                  <div className="prog-story-meta">
                    <h5>{story.authorName}</h5>
                    <p>{story.authorMeta}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
