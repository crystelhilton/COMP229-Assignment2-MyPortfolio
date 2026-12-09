import hatilleImg from '../assets/projects/hatille.jpg'
import nousMetierImg from '../assets/projects/nous-metier.jpg'
import voiceCareImg from '../assets/projects/voice-care-connect.jpg'
import quickBiteImg from '../assets/projects/quickbite.jpg'

// my featured projects
const projects = [
  {
    title: 'Hatille.com',
    type: 'Web Development',
    role: 'Junior Software Engineer / Developer',
    image: hatilleImg,
    description:
      'Website for Hatille, a colour analysis and personal style business in Ontario. I worked on pages and tools like the colour try-on that drapes colours over a photo, the alteration finder, the shop, and booking for online consultations.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    links: [{ label: 'Visit Website', url: 'https://hatille.com' }],
  },
  {
    title: 'Nous Métier',
    type: 'Web Development',
    role: 'Front End Developer · Team of 4',
    image: nousMetierImg,
    description:
      'A MERN job board for one-day, part-time and full-time jobs in Canada, open to people applying from other countries. I built React pages, the new design and the contact form, and worked on testing with Cypress.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Cypress'],
    links: [
      { label: 'Live Site', url: 'https://nous-metier-nzim.onrender.com' },
      { label: 'GitHub', url: 'https://github.com/deuxtrios/Nous-Metier' },
    ],
  },
  {
    title: 'Voice Care Connect',
    type: 'Software Design',
    role: 'Software Systems Design · Team of 4',
    image: voiceCareImg,
    description:
      'A voice-first telehealth system for older adults and people with disabilities. We wrote the requirements and UML design (use cases, classes, sequence and state diagrams). I worked on the design patterns, deployment and the live demo.',
    tags: ['UML', 'MVC', 'Observer Pattern', 'React', 'Web Speech API'],
    links: [{ label: 'View Demo', url: 'https://voice-care-connect.vercel.app' }],
  },
  {
    title: 'QuickBite Food Delivery',
    type: 'Database',
    role: 'Advanced Database Concepts · Team of 4',
    image: quickBiteImg,
    description:
      'An Oracle database for a food delivery service with customers, restaurants, menus, orders and ratings. It uses procedures, functions and triggers. I built the quickbite_pkg package.',
    tags: ['Oracle', 'PL/SQL', 'Packages', 'Triggers'],
    links: [],
  },
]

export default projects
