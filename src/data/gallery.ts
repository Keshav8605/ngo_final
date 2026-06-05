export interface GalleryItem {
  id: string;
  src: string;
  category: string;
  title: string;
  sizeClass?: string;
}

export const galleryData: GalleryItem[] = [
  {
    id: "1",
    src: "/images/shared/community-awareness.jpeg",
    category: "Community",
    title: "Community Awareness Program",
  },
  {
    id: "2",
    src: "/images/shared/education-books.jpeg",
    category: "Education",
    title: "Education Support",
  },
  {
    id: "3",
    src: "/images/shared/healthcare-visit.jpeg",
    category: "Healthcare",
    title: "Healthcare Initiative",
  },
  {
    id: "4",
    src: "/images/shared/women-gathering.jpeg",
    category: "Women Empowerment",
    title: "Women Gathering",
    sizeClass: "gallery-card--wide",
  },
  {
    id: "5",
    src: "/images/environment/environment-03.jpeg",
    category: "Environment",
    title: "Tree Plantation Drive",
  },
  {
    id: "6",
    src: "/images/shared/sports-trophy.jpeg",
    category: "Sports",
    title: "Sports Achievement",
    sizeClass: "gallery-card--tall",
  },
  {
    id: "7",
    src: "/images/shared/hygiene-distribution.jpeg",
    category: "Women Empowerment",
    title: "Hygiene Distribution",
  },
  {
    id: "8",
    src: "/images/shared/education-kids.jpeg",
    category: "Education",
    title: "Kids Learning Program",
  },
];