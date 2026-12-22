export type SectionId =
  | 'sobre-mi'
  | 'trayectoria'
  | 'servicios'
  | 'proyectos'
  | 'certificaciones'
  | 'stack'
  | 'contacto';

export interface NavItem {
  id: SectionId;
  label: string;
  code: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface ProfileInfo {
  fullName: string;
  displayName: string;
  brandName: string;
  initials: string;
  navSubtitle: string;
  cardRole: string;
  location: string;
  cityCountry: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  avatarPath: string;
  cvPath: string;
  availabilityText: string;
  languages: LanguageItem[];
}

export type TimelineEntryKind = 'experiencia' | 'educacion';

export interface TimelineItem {
  id: string;
  kind: TimelineEntryKind;
  title: string;
  organization: string;
  period: string;
  description?: string;
  highlights?: string[];
  current?: boolean;
}

export type ServiceIconId = 'erp' | 'cloud' | 'database' | 'security';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  iconKind: ServiceIconId;
  tag: string;
}

export type ProjectFilterId =
  | 'todos'
  | 'erp-pos'
  | 'web-cloud'
  | 'gestion-finanzas';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilterId, 'todos'>;
  url: string;
  image: string;
  shortLine: string;
  summary: string;
  problemSolved: string;
  keyFeatures: string[];
  stack: string[];
  featured?: boolean;
  demoHighlight?: string;
}

export type CertificationArea =
  | 'security'
  | 'backend'
  | 'cloud-db'
  | 'networking';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  year: string;
  area: CertificationArea;
  competency: string;
}

export interface CollaborationMode {
  id: 'empresa' | 'freelance';
  label: string;
  badge: string;
  headline: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
}

export interface StackCategory {
  id: string;
  label: string;
  items: string[];
}

export interface PortfolioData {
  profile: ProfileInfo;
  navigation: NavItem[];
  timeline: TimelineItem[];
  services: ServiceItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  collaborationModes: CollaborationMode[];
  stack: StackCategory[];
}

export const portfolioData: PortfolioData = {
  profile: {
    fullName: 'Juan Manuel Quispe Carbajal',
    displayName: 'Juan Manuel',
    brandName: 'JuanMa',
    initials: 'JQ',
    navSubtitle: 'FULL STACK & SISTEMAS TI',
    cardRole: 'DESARROLLADOR FULL STACK & SOPORTE TI',
    location: 'Santa Anita, Lima, Perú',
    cityCountry: 'Lima, Perú',
    email: 'manuelqc1997@gmail.com',
    phone: '+51 994 040 530',
    whatsappUrl: 'https://wa.me/51994040530',
    githubUrl: 'https://github.com/JuanMa-19',
    linkedinUrl: 'https://www.linkedin.com/in/juan-manuel-quispe-carbajal-198608192/',
    avatarPath: '/avatar.webp',
    cvPath: '/CV_Juan_Quispe.pdf',
    availabilityText: 'Disponible para proyectos',
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Básico - Intermedio (USMP/UCV)' },
    ],
  },

  navigation: [
    { id: 'sobre-mi', label: 'Sobre mí', code: '01' },
    { id: 'trayectoria', label: 'Trayectoria', code: '02' },
    { id: 'servicios', label: 'Servicios', code: '03' },
    { id: 'proyectos', label: 'Proyectos', code: '04' },
    { id: 'certificaciones', label: 'Certificaciones', code: '05' },
    { id: 'stack', label: 'Stack', code: '06' },
    { id: 'contacto', label: 'Contacto', code: '07' },
  ],

  timeline: [
    {
      id: 'exp-inetum',
      kind: 'experiencia',
      title: 'Information & Communication Technician 3',
      organization: 'Inetum Perú',
      period: 'Ene 2026 - Jun 2026',
      description:
        'Soporte TI N2/N3 escalado remoto y presencial, diagnóstico avanzado en hardware/software/redes, cumplimiento de SLA y documentación en base de conocimiento.',
      highlights: [
        'Resolución de incidencias escaladas N2/N3 de forma remota y presencial.',
        'Diagnóstico avanzado en hardware corporativo, software y conectividad de redes.',
        'Cumplimiento estricto de acuerdos SLA y documentación en base de conocimiento.',
      ],
    },
    {
      id: 'exp-wiener',
      kind: 'experiencia',
      title: 'Asistente de Biblioteca / Gestión Digital',
      organization: 'Universidad Privada Norbert Wiener',
      period: 'Feb 2023 - Ene 2026',
      description:
        'Administración de repositorios digitales, orientación tecnológica a estudiantes/docentes y soporte operativo transversal.',
      highlights: [
        'Administración y curación operativa de repositorios digitales académicos.',
        'Orientación tecnológica directa a estudiantes, docentes e investigadores.',
        'Soporte operativo transversal en plataformas y recursos digitales.',
      ],
    },
    {
      id: 'exp-utp',
      kind: 'experiencia',
      title: 'Auxiliar de Soporte TI',
      organization: 'Universidad Tecnológica del Perú (UTP)',
      period: 'Sep 2023 - Ene 2024',
      description:
        'Mantenimiento preventivo/correctivo del parque informático, control de inventarios tecnológicos e informes técnicos.',
      highlights: [
        'Mantenimiento preventivo y correctivo del parque informático de laboratorios.',
        'Control y trazabilidad de inventarios de equipos y periféricos.',
        'Elaboración de informes técnicos de estado y operatividad.',
      ],
    },
    {
      id: 'exp-inei',
      kind: 'experiencia',
      title: 'Operador Informático',
      organization: 'INEI',
      period: 'Dic 2021',
      description:
        'Despliegue y continuidad operativa de equipos informáticos durante la Evaluación Docente 2021.',
      highlights: [
        'Despliegue, configuración y verificación de equipos en sede asignada.',
        'Aseguramiento de continuidad operativa durante la Evaluación Docente 2021.',
      ],
    },
    {
      id: 'exp-siscard',
      kind: 'experiencia',
      title: 'Asesor Técnico Telefónico',
      organization: 'Siscard Perú',
      period: '2017 - 2020',
      description:
        'Soporte técnico remoto especializado para el sector financiero en terminales POS y aplicativos bancarios.',
      highlights: [
        'Soporte técnico remoto especializado para comercios y sector financiero.',
        'Diagnóstico y resolución de incidencias en terminales POS y aplicativos bancarios.',
      ],
    },
    {
      id: 'edu-ucv',
      kind: 'educacion',
      title: 'Ingeniería de Sistemas',
      organization: 'Universidad César Vallejo',
      period: '2022 - Actualidad',
      description:
        'Formación profesional orientada a ingeniería de software, arquitectura de sistemas, bases de datos y gestión de infraestructura TI.',
      highlights: [
        'Desarrollo de software, arquitectura web y gestión de proyectos TI.',
        'Redes de datos, seguridad informática y administración de bases de datos.',
      ],
      current: true,
    },
    {
      id: 'edu-une',
      kind: 'educacion',
      title: 'Educación con Esp. Electrónica e Informática',
      organization: 'Univ. Nac. Enrique Guzmán y Valle',
      period: '2025 - Actualidad',
      description:
        'Especialización en electrónica aplicada, sistemas informáticos y docencia tecnológica.',
      highlights: [
        'Fundamentos de electrónica, hardware e integración con informática.',
        'Metodologías de enseñanza y transferencia tecnológica.',
      ],
      current: true,
    },
    {
      id: 'edu-argentina',
      kind: 'educacion',
      title: 'Técnico en Computación e Informática',
      organization: 'I.E.S.T.P. "Argentina"',
      period: '2017 - 2019',
      description:
        'Carrera técnica superior enfocada en desarrollo de aplicaciones, soporte técnico y administración de redes.',
      highlights: [
        'Programación estructurada, desarrollo web y bases de datos.',
        'Ensamblaje, mantenimiento de cómputo y conectividad de redes.',
      ],
    },
  ],

  services: [
    {
      id: 'srv-erp-pos',
      number: '01/',
      title: 'Sistemas Web & ERP / POS a Medida',
      subtitle: 'Facturación, inventarios, roles y paneles administrativos',
      description:
        'Arquitectura de plataformas de gestión empresarial de alta velocidad con control granular por roles, conversión fraccionada de stock, escaneo de códigos e integración con facturación electrónica SUNAT.',
      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Firebase Firestore',
        'Auth por Roles',
        'Facturación SUNAT',
        'IA Predictiva',
      ],
      iconKind: 'erp',
      tag: 'ERP_POS_SYSTEMS',
    },
    {
      id: 'srv-cloud-realtime',
      number: '02/',
      title: 'Aplicaciones Cloud en Tiempo Real',
      subtitle: 'React, TypeScript y ecosistema Firebase',
      description:
        'Desarrollo de aplicaciones web reactivas con sincronización instantánea en la nube, autenticación segura, portales multi-sede y despliegue continuo en Firebase Hosting.',
      technologies: [
        'React 19',
        'TypeScript',
        'Framer Motion',
        'Cloud Firestore',
        'Firebase Auth',
        'Firebase Hosting',
      ],
      iconKind: 'cloud',
      tag: 'CLOUD_REALTIME',
    },
    {
      id: 'srv-data-automation',
      number: '03/',
      title: 'Bases de Datos, Reportes & Automatización',
      subtitle: 'SQL Server, MySQL, Oracle y flujos de datos',
      description:
        'Modelado relacional, optimización de consultas, importación masiva desde Excel, generación automática de reportes ejecutivos y digitalización de procesos administrativos.',
      technologies: [
        'SQL Server',
        'MySQL',
        'Oracle SQL',
        'Python',
        'PHP + IA',
        'Excel Import / Export',
      ],
      iconKind: 'database',
      tag: 'DATA_AUTOMATION',
    },
    {
      id: 'srv-ti-support',
      number: '04/',
      title: 'Soporte TI Avanzado (N3), Redes & Ciberseguridad',
      subtitle: 'Diagnóstico crítico, CCNAv7 y continuidad operativa',
      description:
        'Resolución escalada de incidencias N2/N3, diagnóstico integral de hardware, software, terminales POS y redes corporativas bajo acuerdos SLA y buenas prácticas de seguridad.',
      technologies: [
        'Soporte N2 / N3',
        'CCNAv7 Redes',
        'Ciberseguridad',
        'Hardware & POS',
        'Gestión SLA',
        'Continuidad Operativa',
      ],
      iconKind: 'security',
      tag: 'TI_INFRA_SECURITY',
    },
  ],

  projects: [
    {
      id: 'ferresys-erp-pos',
      title: 'Ferresys ERP & POS v2.5',
      category: 'ERP & POS',
      filterGroup: 'erp-pos',
      url: 'https://ferresys-erp.web.app',
      image: '/projects/ferresys.webp',
      featured: true,
      shortLine:
        'ERP y POS ferretero de alta velocidad con facturación SUNAT, stock fraccionado e IA predictiva.',
      summary:
        'Sistema integral ferretero con POS ultrarrápido, escáner móvil y código de barras, conversión fraccionada de stock, facturación SUNAT, asistente IA predictivo y acceso demo por roles en 1 clic (Admin, Vendedor, Almacenero, Logística).',
      problemSolved:
        'Elimina los cuellos de botella en mostrador ferretero donde un mismo producto se compra por caja, rollo o millar y se vende fraccionado por unidad o metro, integrando control de caja, comprobantes SUNAT y reposición inteligente.',
      keyFeatures: [
        'Punto de venta (POS) de alta velocidad compatible con lector de código de barras y cámara móvil.',
        'Conversión automática fraccionada de stock entre unidades de compra y venta.',
        'Emisión y control de comprobantes electrónicos alineados a normativa SUNAT.',
        'Asistente IA predictivo para alertas de quiebre de stock y rotación de productos.',
        'Acceso multi-rol seguro (Admin, Vendedor, Almacenero y Logística) en Firebase Auth y Firestore.',
      ],
      demoHighlight:
        'Demo instantánea disponible: usa el acceso rápido por roles en 1 clic dentro del login',
      stack: [
        'React',
        'Tailwind CSS',
        'Firebase Firestore',
        'Auth',
        'Hosting',
        'IA',
      ],
    },
    {
      id: 'pinmedic-health-group',
      title: 'PinMedic Health Group',
      category: 'WEB MULTIMARCA',
      filterGroup: 'web-cloud',
      url: 'https://pinmedic-web.web.app',
      image: '/projects/pinmedic.webp',
      shortLine:
        'Plataforma corporativa multimarca con catálogo comercial, ofertas por volumen y panel en tiempo real.',
      summary:
        'Plataforma corporativa dual (PinMedic Store y PinMedic Medical Center) con catálogo comercial, ofertas por volumen, cotización de campañas médicas y panel administrativo en tiempo real.',
      problemSolved:
        'Centraliza dos líneas de negocio bajo una sola arquitectura digital escalable, agilizando la cotización de campañas médicas corporativas y la actualización de precios y promociones sin depender de ediciones manuales de código.',
      keyFeatures: [
        'Arquitectura multimarca unificada para PinMedic Store y PinMedic Medical Center.',
        'Catálogo comercial dinámico con precios escalonados y ofertas por volumen.',
        'Flujo directo de solicitud y cotización para campañas médicas empresariales.',
        'Panel administrativo conectado en tiempo real con Firebase para gestión de catálogo.',
      ],
      stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Firebase'],
    },
    {
      id: 'reserva-laboratorios',
      title: 'Sistema de Reservas de Laboratorios',
      category: 'GESTIÓN ACADÉMICA',
      filterGroup: 'gestion-finanzas',
      url: 'https://reserva-pc-wiener.web.app',
      image: '/projects/reservas.webp',
      shortLine:
        'Gestión multi-sede para reserva de equipos con Portal Estudiante, Panel Bibliotecario y reportes.',
      summary:
        'Aplicación web multi-sede con flujo guiado (Sede -> Equipo -> Registro), Portal Estudiante y Panel Bibliotecario con control en vivo y reportes.',
      problemSolved:
        'Reemplaza el registro manual en papel dentro de laboratorios y salas de cómputo universitarias, evitando cruces de horarios entre sedes y generando trazabilidad de uso en vivo para el personal encargado.',
      keyFeatures: [
        'Flujo guiado de 3 pasos (Sede -> Equipo -> Registro) optimizado para autoservicio rápido.',
        'Portal Estudiante para verificar disponibilidad y reservar estaciones al instante.',
        'Panel Bibliotecario en tiempo real para liberar, supervisar y auditar equipos ocupados.',
        'Exportación de reportes de ocupación por sede, horario y laboratorio.',
      ],
      stack: ['React/JS', 'Firebase Firestore', 'Hosting', 'Reportes'],
    },
    {
      id: 'mi-tienda',
      title: 'Mi Tienda',
      category: 'FINANZAS',
      filterGroup: 'gestion-finanzas',
      url: 'https://sistemaingresosegresos.web.app',
      image: '/projects/mitienda.webp',
      shortLine:
        'Control web de ingresos, egresos, balance, inventario, clientes e importación masiva desde Excel.',
      summary:
        'Panel web para gestión de ingresos, egresos, balance, inventario, clientes e importación masiva desde Excel.',
      problemSolved:
        'Permite a pequeños comercios reemplazar hojas de cálculo dispersas por un tablero centralizado con flujo de caja, control básico de stock y carga inicial masiva desde archivos Excel existentes.',
      keyFeatures: [
        'Registro ágil de movimientos de ingresos y egresos con cálculo automático de balance.',
        'Módulo integrado de inventario y directorio de clientes frecuentes.',
        'Importación masiva de registros e inventario directamente desde archivos Excel.',
        'Persistencia en la nube con Firebase para consulta desde cualquier dispositivo.',
      ],
      stack: ['Web App', 'Firebase', 'Excel Import'],
    },
  ],

  certifications: [
    {
      id: 'cert-cybersecurity',
      title: 'Introducción a la Ciberseguridad',
      issuer: 'Cisco Networking Academy / UCV',
      date: 'Feb 2026',
      year: '2026',
      area: 'security',
      competency:
        'Principios de ciberdefensa, detección de vulnerabilidades, protección de redes y seguridad operativa.',
    },
    {
      id: 'cert-php-ia',
      title: 'Fundamentos de PHP + IA',
      issuer: 'Universidad Nacional de Ingeniería / OTI-UNI',
      date: 'Feb 2026',
      year: '2026',
      area: 'backend',
      competency:
        'Desarrollo web del lado servidor con PHP integrado a asistentes y automatizaciones con Inteligencia Artificial.',
    },
    {
      id: 'cert-java',
      title: 'Programación en Java',
      issuer: 'Lima Educa - RPCC',
      date: 'Jul 2025',
      year: '2025',
      area: 'backend',
      competency:
        'Programación orientada a objetos, estructuras de datos y lógica sólida para aplicaciones empresariales.',
    },
    {
      id: 'cert-oracle',
      title: 'Oracle Fundamentals',
      issuer: 'Lima Educa - RPCC',
      date: 'May 2025',
      year: '2025',
      area: 'cloud-db',
      competency:
        'Modelado relacional, consultas SQL estructuradas y administración fundamental en motores Oracle.',
    },
    {
      id: 'cert-python-lima',
      title: 'Python Fundamentals',
      issuer: 'Lima Educa - RPCC',
      date: 'Mar 2025',
      year: '2025',
      area: 'backend',
      competency:
        'Automatización de tareas, manejo de estructuras de datos y desarrollo de scripts en Python.',
    },
    {
      id: 'cert-ccna',
      title: 'CCNAv7: Introduction to Networks',
      issuer: 'Cisco Networking Academy',
      date: 'May 2022',
      year: '2022',
      area: 'networking',
      competency:
        'Arquitectura de redes IPv4/IPv6, configuración básica de switches/routers y diagnóstico de conectividad.',
    },
    {
      id: 'cert-pcap',
      title: 'PCAP: Programming Essentials in Python',
      issuer: 'Cisco Networking Academy',
      date: 'Abr 2022',
      year: '2022',
      area: 'backend',
      competency:
        'Lógica algorítmica certificada, modularidad, manejo de excepciones y programación orientada a objetos.',
    },
    {
      id: 'cert-php-uni',
      title: 'PHP Nivel I - Programación Web',
      issuer: 'Sistemas UNI',
      date: 'Feb 2020',
      year: '2020',
      area: 'backend',
      competency:
        'Construcción de aplicaciones web dinámicas en PHP con persistencia en bases de datos relacionales.',
    },
  ],

  collaborationModes: [
    {
      id: 'empresa',
      label: 'Contratación / Empresa',
      badge: 'EQUIPOS TI & DESARROLLO',
      headline:
        'Desarrollo Full Stack con respaldo real en Soporte TI N3, SLA e infraestructura',
      description:
        'Aporto un perfil híbrido poco común: programo software moderno orientado a negocio mientras domino la realidad operativa de redes, hardware y atención escalada.',
      highlights: [
        'Desarrollo de aplicaciones web, módulos internos y APIs con React, TypeScript, Java y PHP.',
        'Respaldo práctico en soporte técnico N2/N3, diagnóstico crítico y continuidad operativa.',
        'Cultura de cumplimiento de SLA, inventarios tecnológicos y documentación en base de conocimiento.',
        'Integración fluida entre equipos de desarrollo, mesa de ayuda y usuarios finales.',
      ],
      ctaLabel: 'Conversemos',
    },
    {
      id: 'freelance',
      label: 'Proyecto Freelance',
      badge: 'SOLUCIONES LLAVE EN MANO',
      headline:
        'Sistemas web a medida, ERP/POS y plataformas multimarca listas para producción',
      description:
        'Transformo procesos manuales o dispersos en herramientas web rápidas, seguras y fáciles de usar, desde el diseño de interfaz hasta su despliegue en Firebase o la nube.',
      highlights: [
        'Sistemas ERP & POS a medida con control de inventarios, roles, código de barras y facturación SUNAT.',
        'Landing pages y plataformas corporativas multimarca con catálogo dinámico y panel administrativo.',
        'Arquitectura en tiempo real con Firebase (Firestore, Auth, Hosting) y alta velocidad de carga.',
        'Importación de datos desde Excel, reportería ejecutiva y capacitación directa de uso.',
      ],
      ctaLabel: 'Conversemos',
    },
  ],

  stack: [
    {
      id: 'frontend',
      label: 'Frontend',
      items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Framer Motion'],
    },
    {
      id: 'backend',
      label: 'Backend',
      items: ['Java', 'Spring Boot', 'Python', 'PHP', 'APIs REST'],
    },
    {
      id: 'datos-cloud',
      label: 'Datos / Cloud',
      items: [
        'Firebase (Firestore, Auth, Hosting)',
        'SQL Server',
        'MySQL',
        'Oracle',
        'Power BI',
      ],
    },
    {
      id: 'infra-redes',
      label: 'Infraestructura & Redes',
      items: [
        'Cisco CCNAv7',
        'Linux',
        'Soporte TI N2/N3',
        'Ciberseguridad',
        'Hardware & POS',
        'Gestión SLA',
      ],
    },
  ],
};
