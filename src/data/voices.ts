export interface Voice {
  id: string;
  speaker: string;
  role: string;
  program: string;
  thumbnail: string;
  thumbnailStyle?: React.CSSProperties;
  video: string;
  duration: string;
  badge: string;
}

export const voicesData: Voice[] = [
  {
    id: 'education',
    speaker: 'Dr. Deepak Shrivastav',
    role: 'Nodal Officer, Public Libraries — Kota Region',
    program: 'Education Support',
    thumbnail: '/images/video-thumbs/education.jpg',
    video: '/videos/education.mp4',
    duration: '1:17',
    badge: 'Education'
  },
  {
    id: 'hygiene',
    speaker: 'Dr. Charu Kharoliwal',
    role: 'Menstrual Health Specialist',
    program: 'Menstrual Hygiene',
    thumbnail: '/images/video-thumbs/hygiene.jpg',
    video: '/videos/hygiene.mp4',
    duration: '2:38',
    badge: 'Hygiene'
  },
  {
    id: 'specially-abled',
    speaker: 'Dr. Arvind Saxena',
    role: 'Rehabilitation Specialist',
    program: 'Specially Abled Support',
    thumbnail: '/images/video-thumbs/specially-abled.jpg',
    video: '/videos/specially-abled.mp4',
    duration: '0:37',
    badge: 'Specially Abled'
  },
  {
    id: 'women-empowerment',
    speaker: 'Dr. Ekta Dhariwal',
    role: 'Founder & President, Aksham Kalyan Sansthan',
    program: 'Women Empowerment',
    thumbnail: '/images/video-thumbs/women-empowerment.jpg',
    video: '/videos/women-empowerment.mp4',
    duration: '1:45',
    badge: 'Women Empowerment'
  },
  {
    id: 'disaster-relief',
    speaker: 'Dr. Anshu Sardana',
    role: 'Relief Coordinator',
    program: 'Relief to Empowerment',
    thumbnail: '/images/video-thumbs/disaster-relief.jpg',
    video: '/videos/disaster-relief.mp4',
    duration: '1:08',
    badge: 'Relief'
  },
  {
    id: 'community-sports',
    speaker: 'Hiyanshi Dhariwal',
    role: 'CEO, Allied Industries Food Products Pvt. Ltd.',
    program: 'Community & Sports',
    thumbnail: '/images/video-thumbs/community-sports.jpg',
    thumbnailStyle: { objectPosition: 'top' }, // Included to match your original inline style
    video: '/videos/community-sports.mp4',
    duration: '0:45',
    badge: 'Community'
  },
  {
    id: 'hygiene-awareness',
    speaker: 'Aksham Kalyan Sansthan',
    role: 'Menstrual Hygiene Awareness Drive',
    program: 'Hygiene Awareness',
    thumbnail: '/images/video-thumbs/hygiene-awareness.jpg',
    video: '/videos/hygiene-awareness.mp4',
    duration: '0:52',
    badge: 'Awareness'
  }
];
