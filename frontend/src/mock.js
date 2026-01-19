export const portfolioData = {
  personal: {
    name: "Brayan Alexis Orellanos González",
    title: "Ingeniero Informático | Desarrollador Full Stack",
    subtitle: "Backend & APIs Specialist",
    location: "Bucaramanga, Colombia",
    phone: "+57 300 2416734",
    email: "brayanx2015@gmail.com",
    linkedin: "https://linkedin.com/in/brayan-alexis-orellanos-gonzalez-085264144",
    github: "https://github.com/brayan-orellanos",
    portfolio: "https://portafolio-dql0.onrender.com/",
    photo: "https://customer-assets.emergentagent.com/job_74cffd89-0840-4d6e-a5f7-889979f8ca37/artifacts/jp1g4zh7_1732289845170.jpg"
  },
  
  profile: {
    summary: "Ingeniero Informático y Desarrollador Full Stack con más de cuatro años de experiencia construyendo aplicaciones web en producción, con enfoque en backend, integración de APIs y estabilidad operativa. Experiencia sólida en PHP (CodeIgniter), Node.js, React y bases de datos PostgreSQL y MySQL. Liderazgo de equipos pequeños bajo metodologías ágiles, implementación de integraciones con pasarelas de pago y aplicación de buenas prácticas de seguridad basadas en OWASP.",
    highlights: [
      "4+ años de experiencia en desarrollo Full Stack",
      "Liderazgo de equipos bajo metodologías Scrum",
      "Especialización en APIs REST e integraciones",
      "Sistemas en producción con miles de usuarios"
    ]
  },

  experience: [
    {
      id: 1,
      company: "CONECTERA.CO",
      position: "Desarrollador Full Stack & Líder de Proyecto",
      period: "2020 - Presente",
      responsibilities: [
        "Lideré un equipo de tres desarrolladores bajo Scrum, mejorando en 25% la eficiencia del ciclo de desarrollo",
        "Diseñé e implementé APIs REST e integraciones con pasarelas de pago y servicios externos",
        "Desarrollé aplicaciones web con PHP (CodeIgniter), Node.js y React",
        "Administré bases de datos MySQL y PostgreSQL, optimizando consultas y estructura de datos",
        "Implementé controles de seguridad alineados a OWASP Top 10",
        "Automaticé procesos operativos, reduciendo tiempos de ejecución en aproximadamente 40%"
      ],
      featured: true
    },
    {
      id: 2,
      company: "ECOYUMA",
      position: "Desarrollador Full Stack",
      period: "2019 - 2020",
      responsibilities: [
        "Rediseño del portal de ventas, mejorando la experiencia de usuario",
        "Optimización de rendimiento y estabilidad en producción",
        "Modernización del panel administrativo y flujos internos"
      ],
      featured: false
    },
    {
      id: 3,
      company: "HILLCONECT",
      position: "Desarrollador Web",
      period: "2018 - 2019",
      responsibilities: [
        "Desarrollo de sitio web corporativo en WordPress",
        "Módulo de gestión de usuarios en PHP y JavaScript",
        "Soporte técnico y mantenimiento evolutivo"
      ],
      featured: false
    }
  ],

  projects: [
    {
      id: 1,
      name: "Sistema RunningLife",
      description: "Sistema de registro de usuarios y procesamiento de pagos para eventos deportivos",
      technologies: ["Node.js", "React", "PostgreSQL", "APIs REST"],
      highlights: [
        "Integración con pasarelas de pago",
        "Gestión de usuarios y eventos",
        "Panel administrativo completo"
      ],
      company: "CONECTERA.CO"
    },
    {
      id: 2,
      name: "Sistema de Firma Electrónica - Banco Agrario",
      description: "Implementación de sistema de firma electrónica bajo requerimientos normativos bancarios",
      technologies: ["PHP", "CodeIgniter", "MySQL", "Seguridad OWASP"],
      highlights: [
        "Cumplimiento normativo bancario",
        "Seguridad avanzada",
        "Integración con sistemas legacy"
      ],
      company: "CONECTERA.CO"
    },
    {
      id: 3,
      name: "CRM Corporativo",
      description: "Desarrollo de módulos para CRM utilizado por más de 4,000 empleados",
      technologies: ["PHP", "JavaScript", "MySQL", "Bootstrap"],
      highlights: [
        "4,000+ usuarios activos",
        "Módulos de gestión empresarial",
        "Alta disponibilidad y rendimiento"
      ],
      company: "CONECTERA.CO"
    },
    {
      id: 4,
      name: "Sistema de Inventarios Optimizado",
      description: "Optimización de procesos en sistema de inventarios, reduciendo tareas manuales",
      technologies: ["PHP", "CodeIgniter", "PostgreSQL"],
      highlights: [
        "40% reducción en tareas manuales",
        "Automatización de procesos",
        "Mejora en interfaces administrativas"
      ],
      company: "CONECTERA.CO"
    }
  ],

  skills: {
    backend: [
      { name: "PHP (CodeIgniter)", level: 90 },
      { name: "Node.js", level: 85 },
      { name: "APIs REST", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 85 }
    ],
    frontend: [
      { name: "React", level: 80 },
      { name: "HTML5/CSS3", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "Bootstrap", level: 85 },
      { name: "jQuery", level: 75 }
    ],
    tools: [
      { name: "Git", level: 85 },
      { name: "Scrum/Agile", level: 80 },
      { name: "OWASP Security", level: 75 },
      { name: "WordPress", level: 70 }
    ]
  },

  certifications: [
    {
      name: "Scrum Fundamentals Certified",
      issuer: "SCRUMstudy",
      year: "2023"
    },
    {
      name: "Cybersecurity Fundamentals",
      issuer: "Online Certification",
      year: "2023"
    },
    {
      name: "JavaScript Essential",
      issuer: "Online Certification",
      year: "2022"
    },
    {
      name: "Python Essential",
      issuer: "Online Certification",
      year: "2022"
    },
    {
      name: "Fundamentos del Desarrollo Web",
      issuer: "Online Certification",
      year: "2021"
    }
  ],

  education: {
    degree: "Ingeniería Informática",
    institution: "Instituto Universitario de la Paz (UNIPAZ)",
    period: "2016 - 2021",
    location: "Bucaramanga, Colombia"
  },

  achievements: [
    "Implementación de sistema de firma electrónica para el Banco Agrario bajo requerimientos normativos",
    "Desarrollo de módulos para CRM usado por más de 4,000 empleados",
    "Optimización de procesos en sistema de inventarios, reduciendo tareas manuales en 40%",
    "Mejora de 25% en eficiencia del ciclo de desarrollo mediante liderazgo Scrum"
  ]
};
