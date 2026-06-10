export interface ProgramImpactStat {
  icon: string;
  value: string;
  label: string;
}

export interface ProgramTimelineStep {
  title: string;
  description: string;
}

export interface ProgramStory {
  image: string;
  quote: string;
  authorInitials: string;
  authorBgColor: string;
  authorName: string;
  authorMeta: string;
}

export interface ProgramWhyPoint {
  icon: string;
  title: string;
  description: string;
}

export interface ProgramGalleryPreview {
  title: string;
  description: string;
  link: string;
}

export interface ProgramOtherItem {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
}

export interface ProgramData {
  id: string;
  title: string;
  themeColor: {
    primary: string;
    light: string;
    rgb: string;
  };
  hero: {
    image: string;
    imagePosition?: string;
    title: string;
  };
  overview: {
    image: string;
    imagePosition?: string;
    title: string;
    paragraphs: string[];
  };
  impact: ProgramImpactStat[];
  timeline: {
    title: string;
    subtitle: string;
    steps: ProgramTimelineStep[];
  };
  stories: {
    title: string;
    subtitle: string;
    items: ProgramStory[];
  };
  galleryCta: ProgramGalleryPreview;
  whyItMatters: {
    title: string;
    description: string;
    points: ProgramWhyPoint[];
    visualImage: string;
    visualOverlay: {
      title: string;
      subtitle: string;
    };
  };
  cta: {
    title: string;
    description: string;
    buttonText: string;
  };
  otherPrograms: ProgramOtherItem[];
}
