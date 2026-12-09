import hatilleImg from '../assets/projects/hatille.jpg'
import nousMetierImg from '../assets/projects/nous-metier.jpg'
import voiceCareImg from '../assets/projects/voice-care-connect.jpg'
import quickBiteImg from '../assets/projects/quickbite.jpg'

// my projects
const projects = [
  {
    title: 'Hatille.com',
    type: 'Web Development',
    role: 'Junior Software Developer',
    image: hatilleImg,
    description:
      'Hatille is a colour analysis and personal style business in Ontario. I work on the website, including the colour try-on, the alterations finder, the shop and the booking pages.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Visit site', url: 'https://hatille.com' }],
  },
  {
    title: 'Nous Métier',
    type: 'Web Development',
    role: 'COMP229 group project',
    image: nousMetierImg,
    description:
      'A job board for one-day, part-time and full-time jobs in Canada. I was the front end developer. I built the React pages and the contact form, and helped with the Cypress tests.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: [
      { label: 'Live site', url: 'https://nous-metier-nzim.onrender.com' },
      { label: 'GitHub', url: 'https://github.com/deuxtrios/Nous-Metier' },
    ],
  },
  {
    title: 'Voice Care Connect',
    type: 'Software Design',
    role: 'COMP246 group project',
    image: voiceCareImg,
    description:
      'A telehealth app that older adults can use with their voice. Our team wrote the requirements and the UML diagrams. I did the design patterns, the deployment and the demo.',
    tags: ['UML', 'React', 'Web Speech API'],
    links: [{ label: 'View demo', url: 'https://voice-care-connect.vercel.app' }],
  },
  {
    title: 'QuickBite',
    type: 'Database',
    role: 'COMP214 group project',
    image: quickBiteImg,
    description:
      'An Oracle database for a food delivery service with customers, restaurants, orders and ratings. I wrote the quickbite_pkg package.',
    tags: ['Oracle', 'PL/SQL'],
    links: [],
  },
  {
    title: 'Ontario Mortality Trends',
    type: 'Data',
    role: 'Tableau dashboard',
    image: null,
    description:
      'A Tableau dashboard that shows mortality trends in Ontario from 2013 to 2023. You can see it working further down this page.',
    tags: ['Tableau', 'Health Data'],
    links: [
      {
        label: 'Open in Tableau',
        url: 'https://public.tableau.com/views/OntarioMortalityTrends20132023CrystelHilton/OntarioMortalityDashboard',
      },
    ],
  },
  {
    title: 'Zemi Restaurant',
    type: 'Web Development',
    role: 'Client-side web development',
    image: null,
    description:
      'A restaurant website with home, menu, about and contact pages. It was my first multi-page site with HTML, CSS and JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Visit site', url: 'http://studentweb.cencol.ca/chilton/home.html' }],
  },
  {
    title: 'eCommerce Database',
    type: 'Database',
    role: 'Database design project',
    image: null,
    description:
      'An Oracle database for an online store. It has tables for customers, products, vendors, orders, payments, shipping, returns and wishlists.',
    tags: ['Oracle SQL', 'Data Modelling'],
    links: [],
  },
]

export default projects
