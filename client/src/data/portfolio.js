export const profile = {
  name: 'Edmund Rwegasira',
  title: 'Full Stack Web Developer',
  tagline:
    'I build fast, accessible web apps with React, Node.js and modern tooling.',
  email: 'edmundrwegasira@gmail.com',
  location: 'Available worldwide  Remote-friendly',
  socials: {
    github: 'https://github.com/eddyfrr',
    linkedin: 'https://www.linkedin.com/in/edmund-rwegasira-286604193',
  },
  resumeUrl: '/resume.pdf',
}

export const skills = [
  { group: 'Frontend', items: ['React', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'JWT Auth', 'Python / Flask'] },
  { group: 'Database', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Mongoose', 'Prisma'] },
  { group: 'Tools', items: ['Git & GitHub', 'Docker', 'Vercel', 'Figma', 'VS Code'] },
]

export const projects = [
  {
    title: 'Mini CRM  Client Lead Manager',
    description:
      'Full-stack CRM to capture website leads, update status (new/contacted/converted), and track follow-ups. Secure admin login.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    repo: 'https://github.com/eddyfrr/FUTURE_FS_02',
    live: '#',
  },
  {
    title: 'Local Business Website',
    description:
      'Responsive marketing website built and pitched for a real local business. Includes booking, gallery and SEO setup.',
    tech: ['React', 'Tailwind', 'Vite'],
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80',
    repo: 'https://github.com/eddyfrr/FUTURE_FS_03',
    live: '#',
  },
  {
    title: 'This Portfolio (FUTURE_FS_01)',
    description:
      'The site you are looking at  React, Vite and Tailwind on the frontend, Express and Nodemailer on the backend, with a working contact form, SEO meta tags and JSON-LD.',
    tech: ['React', 'Vite', 'Tailwind', 'Node.js', 'Express'],
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80',
    repo: 'https://github.com/eddyfrr/FUTURE_FS_01',
    live: '#',
  },
]

export const experience = [
  {
    role: 'Full Stack Web Development Intern',
    company: 'Future Interns',
    period: '2026  Present',
    points: [
      'Building production-grade portfolio, CRM and live business website projects.',
      'Practicing clean Git workflows and shipping work on a public GitHub portfolio.',
    ],
  },
  {
    role: 'Independent Developer',
    company: 'Self-directed Projects',
    period: '2024  Present',
    points: [
      'Designed and shipped multiple full-stack apps using React, Node and MongoDB.',
      'Worked across UI, API design, database modelling and deployment.',
    ],
  },
]
