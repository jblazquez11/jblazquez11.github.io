import type { Content } from './types';
import * as links from './links';

export const en: Content = {
  lang: 'en',
  otherLang: { label: 'Español', lang: 'es', href: '/es/' },
  pageTitle: `${links.name} | Data Scientist`,
  description:
    'Senior data scientist and pricing expert at Admiral Seguros. Mathematician and computer scientist, and university mathematics teacher.',
  skipLink: 'Skip to content',
  navLabel: 'Sections',
  headline: 'Senior data scientist and pricing expert at Admiral Seguros',
  location: 'Madrid, Spain',
  portraitAlt: `Portrait of ${links.name}`,
  headings: {
    about: 'About',
    experience: 'Experience',
    teaching: 'Teaching',
    projects: 'Projects',
    education: 'Education',
    skills: 'Skills',
    contact: 'Contact',
  },
  about: [
    'I’m a senior data scientist on the Spanish pricing and underwriting team at Admiral Seguros. I have worked in insurance pricing since 2022, first at Prima and now at Admiral, after starting out in satellite positioning at GMV.',
    'I studied mathematics and computer science, and I still teach: Measure Theory at UNIE University, and classes for ESTALMAT, the programme for mathematically talented students that I attended myself.',
  ],
  // Newest first.
  experience: [
    {
      title: 'Pricing Expert, Senior Data Scientist',
      place: 'Admiral Seguros, Admiral Group',
      dates: 'June 2026 to present',
      text: 'Developing new tariff models to challenge the current ones, combining data science and machine learning to build scalable pricing.',
    },
    {
      title: 'Senior Data Scientist',
      place: 'Prima, Madrid',
      dates: 'October 2022 to July 2026',
      text: 'Analysed the market and modelled risk to price car insurance policies, as part of the Spanish pricing and underwriting team.',
    },
    {
      title: 'GNSS Engineer',
      place: 'GMV, Tres Cantos',
      dates: 'January 2022 to October 2022',
      text: 'Worked on verification and validation of the precise positioning system for the new generation of BMW cars, analysing the output of the positioning algorithm.',
    },
    {
      title: 'Reinforcement Learning Intern',
      place: 'IDLab (UGent, UAntwerpen, imec), Antwerp',
      dates: 'August 2021 to October 2021',
      text: 'Designed, ran and analysed experiments on embodied AI agents, and set baseline results with algorithms such as Proximal Policy Optimization.',
    },
  ],
  teaching: [
    {
      title: 'Mathematics Teacher',
      place: 'UNIE University, Madrid',
      dates: 'October 2023 to present',
      text: 'Teaching Measure Theory to third-year Mathematics students.',
    },
    {
      title: 'Mathematics Teacher',
      place: 'ESTALMAT Castilla-La Mancha, Albacete',
      dates: 'October 2019 to present',
      text: 'Teaching classes to students selected for the mathematical talent programme, at the University of Castilla-La Mancha.',
    },
  ],
  projects: {
    seppviz: {
      title: 'SEPPViz',
      meta: 'Desktop application, 2023',
      text: [
        'Forecasts where events such as burglaries are more likely to happen next, using self-exciting point processes, and draws the result on an interactive map. It is designed for security professionals who don’t write code.',
        'Built with Python, PyQt5, SciPy, pandas and folium. Open source under the GPL v3.',
      ],
      link: { label: 'View the code on GitHub', href: links.seppviz },
      figureAlt: 'Illustration of a risk map: a grid that darkens around clusters of recent events.',
    },
    thesis: {
      title: 'Some Results of Celestial Mechanics',
      meta: 'Mathematics degree thesis, 2022',
      text: [
        'Derives Kepler’s laws from analytical mechanics, solves the one- and two-body problems, and studies the N-body problem. It also explains why the Sun can rise twice in one day on Mercury, and computes that it moves backwards for 8.2 Earth days.',
        'Numerical work in Python with NumPy and SciPy. Supervised by Fernando Chamizo Lorente.',
      ],
      link: { label: 'Read the thesis (PDF, in Spanish)', href: links.thesis },
      figureAlt: 'The Sun’s path at sunrise on Mercury. It rises partly above the horizon, sinks out of sight, then rises again for good.',
    },
  },
  education: [
    {
      title: 'Double Degree in Mathematics and Computer Science',
      place: 'Universidad Autónoma de Madrid',
      dates: '2017 to 2022',
    },
    {
      title: 'Professional Music Degree, French Horn and Composition',
      place: 'Conservatorio Profesional de Música Tomás de Torrejón y Velasco',
      dates: '2010 to 2017',
    },
    {
      title: 'ESTALMAT Mathematical Talent Programme',
      place: 'Universidad de Castilla-La Mancha',
      dates: '2011 to 2016',
    },
    {
      title: 'Introductory Course to Stock Investing',
      place: 'Universitat Politècnica de València, on edX',
      dates: '2020',
      link: {
        label: 'View the certificate',
        href: links.certificate,
      },
    },
  ],
  skills: [
    { group: 'Data science', items: 'Insurance pricing, tariff modelling, statistical analysis, machine learning, reinforcement learning' },
    { group: 'Tools', items: 'Python, PySpark, pandas, NumPy, SciPy, PyTorch, Emblem' },
    { group: 'Languages', items: 'Spanish (native), English (full professional proficiency)' },
  ],
  contact: {
    text: 'Write to me by email or on LinkedIn.',
    button: 'Message me on LinkedIn',
  },
};
