import type { Service } from '@/types/content'

// Textos en español. `en.ts` debe tener las mismas claves (TypeScript lo exige).
export const es = {
  meta: {
    title: 'Senda Kai | Consultoría industrial',
    description:
      'Ayudamos a las empresas a reducir el costo por unidad, recuperar capacidad y cumplir con sus entregas, trabajando directamente en planta.',
  },
  ui: {
    skip: 'Saltar al contenido',
    menu: 'Menú',
    close: 'Cerrar',
    mainNav: 'Principal',
    footerNav: 'Pie de página',
    language: 'Idioma',
    logoAlt: 'Senda Kai, consultoría industrial',
    tagline: 'Consultoría industrial',
    schedule: 'Agendar conversación',
  },
  notFound: {
    title: 'Esta página no existe',
    text: 'Revisa la dirección o vuelve al inicio.',
    back: 'Ir al inicio',
  },
  nav: {
    services: 'Qué hacemos',
    method: 'Metodología',
    experience: 'Experiencia',
    team: 'Equipo',
    contact: 'Contacto',
  },
  hero: {
    title: '¿Qué podría lograr tu planta con los recursos que ya tiene?',
    lead: 'Somos ingenieros que trabajan en piso junto a tu equipo, desde el diagnóstico hasta la validación del resultado.',
    secondary: 'Ver qué hacemos',
    outcomes: ['Reducir el costo por unidad', 'Recuperar capacidad', 'Cumplir tus entregas'],
  },
  about: {
    title: 'Fortalecer la industria para retener y atraer inversión',
    lead: 'Fundamos Senda Kai para compartir con las empresas la experiencia que adquirimos como ingenieros en compañías internacionales.',
    text: 'En un entorno donde la inversión se mueve entre países, ayudamos a los equipos a decidir dónde mejorar y cómo hacerlo. Buscamos que compitan mejor, ganen nuevos mercados y hagan de la industria nacional una opción más sólida y atractiva para el próximo proyecto de inversión.',
    alt: 'Línea de producción con transportadores en una nave industrial',
  },
  services: {
    title: 'Qué hacemos',
    lead: 'Cinco frentes de trabajo, desde una estación hasta toda la cadena de suministro.',
    list: [
      {
        slug: 'kaizen-de-proceso',
        name: 'Kaizen de proceso',
        path: 'De punto, a línea, a plano',
        items: [
          'Incremento del OEE (Overall Equipment Effectiveness)',
          'Optimización de la mano de obra',
          'Mejora en el flujo y manejo de materiales',
          'Optimización de inventarios',
          'Eliminación de paros y restricciones operativas',
          'Rediseño de layout y flujo de producción',
          'Desarrollo de la condición ideal de operación',
          'Análisis de peso, diseño y características de componentes',
          'Identificación e incremento de actividades de valor agregado',
        ],
      },
      {
        slug: 'logistica-tier-n',
        name: 'Logística de Tier N',
        items: [
          'Optimización de costos en la cadena de suministro (Tier N)',
          'Reducción de costos de empaque y logística',
          'Optimización del diseño y contenido de empaque',
          'Gestión estratégica de costos passthrough',
          'Análisis y fortalecimiento de la cadena de suministro',
        ],
      },
      {
        slug: 'tier-n-benchmark',
        name: 'Tier N Benchmark',
        items: [
          'Optimización de rutas logísticas',
          'Evaluación y localización estratégica de procesos',
          'Análisis de complejidad operativa y de producto',
          'Gestión de diversidad y racionalización de partes',
          'Desarrollo de proveeduría in-house',
          'Localización de proveedores cerca de planta (Nearshoring)',
        ],
      },
      {
        slug: 'aplicacion-horizontal',
        name: 'Aplicación horizontal',
        items: [
          'Estandarización y unificación de procesos',
          'Consolidación y racionalización de productos',
          'Implementación de mejoras a nivel planta',
          'Escalamiento y expansión de proyectos',
        ],
      },
      {
        slug: 'administracion-de-planta',
        name: 'Administración de planta',
        items: [
          'Estandarización de operaciones y prácticas de trabajo',
          'Desarrollo e implementación de estándares de trabajo',
          'Optimización de esquemas y horarios laborales',
          'Implementación de TPM y fortalecimiento del mantenimiento preventivo',
          'Planes de capacitación del personal',
          'Evaluación y optimización de la estructura organizacional',
          'Incremento de actividades de valor agregado indirecto',
        ],
      },
    ] as Service[],
  },
  method: {
    title: 'Nuestra metodología probada',
    lead: 'Un programa de 5 meses en promedio.',
    text: 'El orden puede variar según la necesidad de la planta: en ocasiones hay más estudio y trabajo fuera de planta, y en otras toda la actividad es directamente en campo. Parte de esto se define al realizar el acuerdo y la pre-visita para obtener un diagnóstico inicial.',
    steps: [
      'Acuerdo',
      'Pre-visita',
      'Kaizen de 1 a 4 días',
      'Seguimiento 1',
      'Seguimiento 2',
      'Seguimiento 3',
      'Cierre',
      'Análisis de ahorros',
    ],
  },
  why: {
    title: 'Tu equipo conoce la operación. Nosotros aportamos la perspectiva.',
    lead: 'Somos ingenieros que han liderado y resuelto desafíos complejos en compañías líderes de la industria.',
    text: 'No nos limitamos a recomendar acciones. Trabajamos directamente en planta junto con tu equipo para implementar las mejoras, validar los resultados y transferir el conocimiento necesario para mantenerlos. Así, cada avance en costos, calidad o desempeño de entrega se convierte en una ventaja competitiva para fortalecer la relación con tus clientes actuales y acceder a nuevas oportunidades de negocio.',
    pillars: ['Mejora continua', 'Reducción de costo', 'Estandarización'],
    alt: 'Ingeniero explicando un plan a su equipo dentro de la planta',
  },
  experience: {
    title: 'Experiencia comprobada en proyectos industriales de alta complejidad',
    alt: 'Tres ingenieros con casco revisan información en el piso de manufactura',
    blocks: [
      {
        title: 'Experiencia',
        text: 'Hemos trabajado en proyectos de transferencia de producción, arranques de línea y coordinación de proveedores, donde cumplir una fecha de arranque exige que todos los equipos estén listos al mismo tiempo. Esa experiencia nos permite anticipar riesgos y orientar decisiones cuando el margen de error es reducido.',
      },
      {
        title: 'Confidencialidad',
        text: 'Es parte de nuestra forma de trabajar. Al presentar nuestra trayectoria compartimos únicamente los retos que hemos resuelto y el criterio que aplicamos, protegiendo la identidad y la información operativa de las organizaciones involucradas. Extendemos ese mismo cuidado a cada cliente de Senda Kai.',
      },
    ],
  },
  team: {
    title: 'Quiénes te acompañan en planta',
    people: [
      {
        name: 'Esau Hernandez Carrillo',
        bio: 'Ingeniero Industrial y de Sistemas con 5 años de experiencia impulsando mejoras operativas, reducción de costos y recuperación de capacidad productiva en la industria manufacturera.',
      },
      {
        name: 'Esau Hernandez Herrera',
        bio: 'Ingeniero Industrial con 10 años de experiencia liderando iniciativas de crecimiento comercial, productividad y gestión integral de plantas de manufactura.',
      },
    ],
  },
  nextSteps: {
    title: 'Siguientes pasos',
    steps: [
      {
        title: 'Conocer tu empresa',
        text: 'Iniciamos con sesiones de trabajo y recorridos en planta para entender los objetivos del equipo, identificar oportunidades de mejora y acordar dónde enfocar los esfuerzos para obtener resultados visibles en el menor tiempo posible.',
        alt: 'Dos ingenieros con casco recorren una planta y señalan una instalación',
      },
      {
        title: 'Coordinar actividades',
        text: 'Establecemos de manera conjunta el alcance, los roles y el plan de trabajo. También definimos la información requerida para el análisis y los criterios que utilizaremos para evaluar el impacto de las mejoras implementadas.',
        alt: 'Equipo revisando un troquel en el piso de producción',
      },
    ],
  },
  contact: {
    title: 'Agendemos una primera conversación',
    lead: 'Muchas veces las mayores oportunidades de mejora no requieren inversiones significativas, sino aprovechar mejor los recursos existentes. Incluso en operaciones que cumplen sus objetivos es posible reducir costos, liberar capacidad y fortalecer el desempeño.',
    text: 'Cuéntanos tus prioridades e identifiquemos dónde una mejora puede tener mayor impacto.',
    write: 'Escribir un correo',
    call: 'Llamar al',
    copy: 'Copiar',
    copied: 'Correo copiado.',
    copyError: 'No se pudo copiar. Selecciona el correo y cópialo manualmente.',
    mailSubject: 'Primera conversación con Senda Kai',
    alt: 'Silueta de una persona hablando por teléfono junto a un ventanal',
  },
}

export type Dictionary = typeof es
