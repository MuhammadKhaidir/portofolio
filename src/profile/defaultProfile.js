import pixelGameGif from '../assets/2DGame.gif'
import showcaseImg from '../assets/2DShowcase.png'
import gameWebImg from '../assets/2DGameWeb.png'
import coreEditorImg from '../assets/CoreEditor.jpeg'
import gdgImg from '../assets/GDG.png'
import ptspImg from '../assets/PTSP.jpeg'
import rriImg from '../assets/RRI.jpeg'
import bemImg from '../assets/BEM.jpeg'

// Data portofolio asli. Mode "Create yours" cuma menimpa ini di memori
// (React state), jadi begitu halaman di-refresh/ditutup semuanya balik ke sini.
export const DEFAULT_PROFILE = {
  isCustom: false,
  name: 'Khaidir',
  role: '',
  photo: null,
  about: {
    headline: 'I build digital\nexperiences.',
    paragraphs: [
      "I'm a student of Informatics Management who enjoys building websites, applications, and interactive digital experiences.",
      "I'm currently focusing on game development, web development, backend systems, and building projects to improve my technical skills.",
    ],
  },
  skills: [
    { number: '01', title: 'Frontend', tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'] },
    { number: '02', title: 'Backend', tags: ['Java', 'Node.js', 'PHP', 'Laravel'] },
    { number: '03', title: 'Database', tags: ['SQL', 'MySQL', 'MariaDB'] },
    { number: '04', title: 'Tools', tags: ['Git', 'GitHub', 'VS Code', 'Figma'] },
  ],
  projects: [
    {
      number: '01',
      title: '2D Pixel Game',
      description: 'A 2D medieval adventure game built with Java.',
      tags: ['Java', 'Game', 'Pixel Art'],
      image: pixelGameGif,
    },
    {
      number: '02',
      title: 'Showcase Website',
      description: 'A website to support my 2D game',
      tags: ['React', 'Node.js', 'AI'],
      image: gameWebImg,
    },
    {
      number: '03',
      title: 'Portfolio Website',
      description: 'Personal portfolio showcasing my work and skills.',
      tags: ['React', 'Vite', 'CSS'],
      image: showcaseImg,
    },
  ],
  experience: [
    {
      date: '2025 - Present',
      title: 'Development',
      company: '2D RPG Indie Game Developer',
      description:
        'Developing a 2D pixel-art RPG game using Java, focusing on gameplay systems, player mechanics, combat, NPC interactions, world exploration, inventory, save systems, and enemy behavior.',
    },
    {
      date: '2026 - Present',
      title: 'Organization',
      company: 'BEM KM Fasilkom Unsri',
      description: 'As a staff of Academic division',
      image: bemImg,
      imageAlt: 'BEM KM Fasilkom Unsri',
      rotated: true,
    },
    {
      date: '2026',
      title: 'Internship',
      company: 'DPMPTSP Kota Palembang',
      description: 'Worked on information technology and web-related activities during internship.',
      image: ptspImg,
      imageAlt: 'DPMPTSP Kota Palembang',
    },
    {
      date: '2025',
      title: 'Community',
      company: 'GDGoC Unsri',
      description: 'As a member of public relation(out)',
      image: gdgImg,
      imageAlt: 'GDGoC Unsri',
    },
    {
      date: '2023',
      title: 'Internship',
      company: 'Radio Republik Indonesia (RRI)',
      description:
        'Contributed to the development and maintenance of digital systems, assisted with technical tasks, and gained practical experience in applying software development skills within a professional environment.',
      image: rriImg,
      imageAlt: 'Radio Republik Indonesia',
    },
    {
      date: '2022-2023',
      title: 'Organization',
      company: 'Core Editor SMKN1 Palembang',
      description: 'Edit a lot of videos by using Adobe premiere pro.',
      image: coreEditorImg,
      imageAlt: 'Core Editor SMKN1 Palembang',
    },
  ],
  contact: { email: 'your@email.com' },
  links: {
    github: 'https://github.com/MuhammadKhaidir',
    linkedin: '#',
    instagram: 'https://www.instagram.com/m.khaiidir/',
    whatsapp: 'https://wa.me/62895634304200',
  },
}
