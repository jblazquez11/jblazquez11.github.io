import type { Content } from './types';
import * as links from './links';

export const es: Content = {
  lang: 'es',
  otherLang: { label: 'English', lang: 'en', href: '/' },
  pageTitle: `${links.name} | Data Scientist`,
  description:
    'Senior Data Scientist y experto en pricing en Admiral Seguros. Matemático e ingeniero informático, y profesor universitario de matemáticas.',
  skipLink: 'Ir al contenido',
  navLabel: 'Secciones',
  headline: 'Senior Data Scientist y experto en pricing en Admiral Seguros',
  location: 'Madrid, España',
  portraitAlt: `Retrato de ${links.name}`,
  headings: {
    about: 'Sobre mí',
    experience: 'Experiencia',
    teaching: 'Docencia',
    projects: 'Proyectos',
    education: 'Formación',
    skills: 'Aptitudes',
    contact: 'Contacto',
  },
  about: [
    'Soy Senior Data Scientist en el equipo español de pricing y suscripción de Admiral Seguros. Trabajo en la tarificación de seguros desde 2022, primero en Prima y ahora en Admiral, después de empezar en el posicionamiento por satélite en GMV.',
    'Estudié Matemáticas e Ingeniería Informática, y sigo dando clase: Teoría de la Medida en la universidad UNIE y sesiones en ESTALMAT, el programa de estímulo del talento matemático en el que yo mismo participé.',
  ],
  // De más reciente a más antiguo.
  experience: [
    {
      title: 'Pricing Expert, Senior Data Scientist',
      place: 'Admiral Seguros, Admiral Group',
      dates: 'Junio de 2026 a la actualidad',
      text: 'Desarrollo nuevos modelos de tarifa que competirán con los actuales, combinando ciencia de datos y machine learning para crear soluciones de pricing escalables.',
    },
    {
      title: 'Senior Data Scientist',
      place: 'Prima, Madrid',
      dates: 'Octubre de 2022 a julio de 2026',
      text: 'Análisis del mercado y modelización del riesgo para fijar el precio de los seguros de coche, en el equipo español de pricing y suscripción.',
    },
    {
      title: 'Ingeniero GNSS',
      place: 'GMV, Tres Cantos',
      dates: 'Enero de 2022 a octubre de 2022',
      text: 'Verificación y validación del sistema de posicionamiento preciso para la nueva generación de coches BMW, analizando los resultados del algoritmo de posicionamiento.',
    },
    {
      title: 'Prácticas en aprendizaje por refuerzo',
      place: 'IDLab (UGent, UAntwerpen, imec), Amberes',
      dates: 'Agosto de 2021 a octubre de 2021',
      text: 'Diseño, ejecución y análisis de experimentos con agentes de IA corpórea (embodied AI), y obtención de resultados de referencia con algoritmos como Proximal Policy Optimization.',
    },
  ],
  teaching: [
    {
      title: 'Profesor de Matemáticas',
      place: 'UNIE Universidad, Madrid',
      dates: 'Octubre de 2023 a la actualidad',
      text: 'Imparto Teoría de la Medida a estudiantes de tercero de Matemáticas.',
    },
    {
      title: 'Profesor de Matemáticas',
      place: 'ESTALMAT Castilla-La Mancha, Albacete',
      dates: 'Octubre de 2019 a la actualidad',
      text: 'Doy clases a estudiantes seleccionados por el programa de talento matemático, en la Universidad de Castilla-La Mancha.',
    },
  ],
  projects: {
    seppviz: {
      title: 'SEPPViz',
      meta: 'Aplicación de escritorio, 2023',
      text: [
        'Predice dónde es más probable que ocurran los próximos sucesos, como los robos, mediante procesos de punto autoexcitados, y muestra el resultado en un mapa interactivo. Está pensada para profesionales de la seguridad que no programan.',
        'Desarrollada con Python, PyQt5, SciPy, pandas y folium. Software libre con licencia GPL v3.',
      ],
      link: { label: 'Ver el código en GitHub', href: links.seppviz },
      figureAlt: 'Ilustración de un mapa de riesgo: una cuadrícula que se oscurece alrededor de los sucesos recientes.',
    },
    thesis: {
      title: 'Algunos resultados de mecánica celeste',
      meta: 'Trabajo de fin de grado en Matemáticas, 2022',
      text: [
        'Deduce las leyes de Kepler a partir de la mecánica analítica, resuelve los problemas de uno y dos cuerpos y estudia el problema de N cuerpos. También explica por qué en Mercurio el Sol puede salir dos veces en un mismo día, y calcula que retrocede durante 8,2 días terrestres.',
        'Cálculo numérico en Python con NumPy y SciPy. Tutor: Fernando Chamizo Lorente.',
      ],
      link: { label: 'Leer el trabajo (PDF)', href: links.thesis },
      figureAlt: 'Trayectoria del Sol al amanecer en Mercurio. Asoma en parte sobre el horizonte, se oculta y vuelve a salir definitivamente.',
    },
  },
  education: [
    {
      title: 'Doble Grado en Ingeniería Informática y Matemáticas',
      place: 'Universidad Autónoma de Madrid',
      dates: '2017 a 2022',
    },
    {
      title: 'Enseñanzas Profesionales de Música, trompa y composición',
      place: 'Conservatorio Profesional de Música Tomás de Torrejón y Velasco',
      dates: '2010 a 2017',
    },
    {
      title: 'ESTALMAT, programa de estímulo del talento matemático',
      place: 'Universidad de Castilla-La Mancha',
      dates: '2011 a 2016',
    },
    {
      title: 'Curso de introducción a la inversión en bolsa',
      place: 'Universitat Politècnica de València, en edX',
      dates: '2020',
      link: { label: 'Ver el certificado', href: links.certificate },
    },
  ],
  skills: [
    { group: 'Ciencia de datos', items: 'Pricing de seguros, modelos de tarifa, análisis estadístico, machine learning, aprendizaje por refuerzo' },
    { group: 'Herramientas', items: 'Python, PySpark, pandas, NumPy, SciPy, PyTorch, Emblem' },
    { group: 'Idiomas', items: 'Español (nativo), inglés (competencia profesional completa)' },
  ],
  contact: {
    text: 'Escríbeme por correo o por LinkedIn.',
    button: 'Enviar mensaje en LinkedIn',
  },
};
