export interface Event {
  id: string;
  title: string;
  description: string;
  image: string;
  day: string;
  month: string;
  tag: string;
  delayClass: string;
}

export const eventsData: Event[] = [
  {
    id: "1",
    title: "Women Empowerment Workshop",
    description: "Skill development and empowerment sessions for women.",
    image: "/images/recent/recent-01.jpeg",
    day: "15",
    month: "JAN 2025",
    tag: "Women Empowerment",
    delayClass: "delay-1",
  },
  {
    id: "2",
    title: "Community Food Distribution",
    description: "Supporting families through food distribution drives.",
    image: "/images/recent/recent-02.jpeg",
    day: "20",
    month: "FEB 2025",
    tag: "Community",
    delayClass: "delay-2",
  },
  {
    id: "3",
    title: "Healthcare & Medical Camp",
    description: "Free health checkups and medical consultation services.",
    image: "/images/recent/recent-04.jpeg",
    day: "10",
    month: "MAR 2025",
    tag: "Healthcare",
    delayClass: "delay-3",
  },
  {
    id: "4",
    title: "Winter Blanket Distribution",
    description: "Providing warmth and support during winter.",
    image: "/images/recent/recent-03.jpeg",
    day: "05",
    month: "DEC 2024",
    tag: "Relief",
    delayClass: "delay-4",
  },
];