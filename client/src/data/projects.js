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
      'I develop and maintain the website for an Ontario colour analysis and personal style business, including a client-side colour try-on that analyses photos on the user’s device, an alterations finder, an online shop and consultation booking.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    links: [{ label: 'Visit site', url: 'https://hatille.com' }],
  },
  {
    title: 'Nous Métier',
    type: 'Web Development',
    role: 'COMP229 group project',
    image: nousMetierImg,
    description:
      'A full stack MERN job board for one-day, part-time and full-time work in Canada, built by a team of four. As front end developer I built the React pages and redesigned interface, connected the contact form to the Express API, and wrote Cypress end-to-end tests. Deployed on Render with CI/CD from GitHub.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Cypress'],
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
      'A voice-first telehealth system for older adults and people with disabilities. Our team produced the software requirements specification and UML design (use case, class, sequence and state diagrams, ERD). I applied the design patterns, including Observer, planned the deployment architecture and presented the working prototype.',
    tags: ['UML', 'MVC', 'Design Patterns', 'React', 'Web Speech API'],
    links: [{ label: 'View demo', url: 'https://voice-care-connect.vercel.app' }],
  },
  {
    title: 'QuickBite',
    type: 'Database',
    role: 'COMP214 group project',
    image: quickBiteImg,
    description:
      'An Oracle database for a food delivery service with nine normalized tables, constraints and sample data, programmed with PL/SQL procedures, functions and triggers. I designed and wrote quickbite_pkg, the package that groups the main business operations.',
    tags: ['Oracle', 'PL/SQL', 'Packages', 'Triggers'],
    links: [],
  },
  {
    title: 'Ontario Mortality Trends',
    type: 'Data',
    role: 'Tableau dashboard',
    image: null,
    description:
      'An interactive Tableau dashboard of Ontario mortality data from 2013 to 2023. I cleaned and structured the data, then built filters and charts to show trends across the ten years. It is embedded further down this page.',
    tags: ['Tableau', 'Data Cleaning', 'Health Data'],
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
      'A multi-page restaurant website built with semantic HTML, CSS and JavaScript, with navigation, menu and interactive form pages, designed for a consistent layout and accessibility.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Visit site', url: 'http://studentweb.cencol.ca/chilton/home.html' }],
  },
  {
    title: 'eCommerce Database',
    type: 'Database',
    role: 'Database design project',
    image: null,
    description:
      'A normalized relational schema for an online store covering customers, products, vendors, orders, payments, shipments, returns, refunds and wishlists, implemented in Oracle SQL with primary and foreign keys.',
    tags: ['Oracle SQL', 'Data Modelling'],
    links: [],
  },
]

export default projects
