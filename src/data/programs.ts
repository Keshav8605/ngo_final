import type { CSSProperties } from "react";
export interface Program {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageStyle?: CSSProperties;
  icon: string;
  iconBackground: string;
  iconColor: string;
  delayClass: string;
}

export const programsData: Program[] = [
  {
    slug: 'education',
    title: 'Education Support',
    description: 'Distributing school kits, books, uniforms, and conducting awareness programs to ensure every child gets a fair start.',
    image: '/images/education/education-16.jpeg',
    imageStyle: { objectPosition: 'top' },
    icon: 'fas fa-graduation-cap',
    iconBackground: '#FFFFFF',
    iconColor: 'var(--primary)',
    delayClass: 'delay-1'
  },
  {
    slug: 'hygiene',
    title: 'Menstrual Hygiene',
    description: 'Providing sanitary napkins and hygiene education in schools, empowering girls to attend school with dignity and confidence.',
    image: '/images/hygiene/hygiene-02.jpeg',
    icon: 'fas fa-ribbon',
    iconBackground: '#fce7f3',
    iconColor: '#ec4899',
    delayClass: 'delay-2'
  },
  {
    slug: 'healthcare',
    title: 'Healthcare & Medical Camps',
    description: 'Organising free health check-ups, medical camps, and hospital support for underserved communities across India.',
    image: '/images/healthcare/healthcare-33.jpeg',
    icon: 'fas fa-heartbeat',
    iconBackground: '#eff6ff',
    iconColor: '#2563eb',
    delayClass: 'delay-3'
  },
  {
    slug: 'specially-abled',
    title: 'Specially Abled Support',
    description: 'Providing tricycles, wheelchairs, and assistive devices to specially abled individuals for greater mobility and independence.',
    image: '/images/shared/specially-abled-wheelchair.jpeg',
    icon: 'fas fa-wheelchair',
    iconBackground: '#f3e8ff',
    iconColor: '#8b5cf6',
    delayClass: 'delay-4'
  },
  {
    slug: 'women-empowerment',
    title: 'Women Empowerment',
    description: 'Livelihood training, skill development, and self-reliance programs to help women achieve financial independence and dignity.',
    image: '/images/women-empowerment/women-empowerment-01.jpeg',
    icon: 'fas fa-female',
    iconBackground: '#FFFFFF',
    iconColor: 'var(--primary)',
    delayClass: 'delay-5'
  },
  {
    slug: 'environment',
    title: 'Environmental Initiatives',
    description: 'Large-scale tree plantation drives and environmental awareness campaigns to combat climate change.',
    image: '/images/environment/environment-01.jpeg',
    icon: 'fas fa-seedling',
    iconBackground: '#dcfce7',
    iconColor: '#16a34a',
    delayClass: 'delay-6'
  },
  {
    slug: 'disaster-relief',
    title: 'Relief to Empowerment',
    description: 'Focuses on helping communities in need through rapid response, while supporting dignity and long-term self-reliance.',
    image: '/images/disaster-relief/disaster-relief-01.jpeg',
    icon: 'fas fa-hands-helping',
    iconBackground: '#fee2e2',
    iconColor: '#ef4444',
    delayClass: 'delay-7'
  },
  {
    slug: 'community-sports',
    title: 'Community & Sports',
    description: 'Engaging youth through sports events, cultural programs, and community awareness drives that foster unity and growth.',
    image: '/images/community-sports/community-sports-10.jpeg',
    imageStyle: { objectPosition: 'top' },
    icon: 'fas fa-running',
    iconBackground: '#e0f2fe',
    iconColor: '#0284c7',
    delayClass: 'delay-8'
  }
];
