export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  email: string;
  linkedin: string;
  delayClass: string;
}

export const teamData: TeamMember[] = [
  {
    id: "1",
    name: "Dr. Ekta Dhariwal",
    role: "Founder & President",
    bio: "A passionate academician and social leader dedicated to empowering communities through education, healthcare and sustainable development initiatives.",
    image: "/images/team/team-02.jpeg",
    email: "ektadhariwal2013@gmail.com",
    linkedin: "#",
    delayClass: "delay-1",
  },
  {
    id: "2",
    name: "Arsi Jain",
    role: "Vice President",
    bio: "Committed to community service and social development through impactful initiatives that create long-term positive change.",
    image: "/images/team/team-01.jpeg",
    email: "arsijain7@gmail.com",
    linkedin: "#",
    delayClass: "delay-2",
  },
];