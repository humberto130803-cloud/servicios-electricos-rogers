const siteConfig = {
  business: {
    name: "Servicios Eléctricos Roger's",
    shortName: "Roger's",
    tagline: "Soluciones Eléctricas de Confianza en Panamá",
    description: "Electricista profesional con más de años de experiencia resolviendo los problemas eléctricos más complejos en Ciudad de Panamá.",
    phone: "6483-6212",
    whatsapp: "https://wa.me/50764836212",
    whatsappMessage: "Hola Roger, me gustaría solicitar un servicio eléctrico.",
    address: {
      street: "Ciudad Jardín, Casa H26, Av. José de Fábrega",
      city: "Ciudad de Panamá",
      province: "Provincia de Panamá",
      full: "Ciudad Jardín, Casa H26, Av. José de Fábrega, Panamá",
    },
    rating: 4.9,
    reviewCount: "10+",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.8!2d-79.5326!3d8.9936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNTknMzcuMCJOIDc5wrAzMSc1Ny40Ilc!5e0!3m2!1ses!2spa!4v1700000000000!5m2!1ses!2spa",
  },

  hours: [
    { day: "Lunes – Viernes", hours: "7:30 a.m. – 8:00 p.m." },
    { day: "Sábado", hours: "Consultar disponibilidad" },
    { day: "Domingo", hours: "Consultar disponibilidad" },
  ],

  services: [
    {
      icon: "FaPlug",
      title: "Instalación Tomas 220V",
      description:
        "Instalación profesional de tomas de corriente 220V para aires acondicionados, lavadoras y electrodomésticos de alta potencia.",
    },
    {
      icon: "FaBolt",
      title: "Diagnóstico de Cortocircuitos",
      description:
        "Identificación y corrección de cortocircuitos crónicos — incluso los que otros electricistas no han podido resolver.",
    },
    {
      icon: "FaHome",
      title: "Instalaciones Residenciales",
      description:
        "Instalaciones eléctricas completas para viviendas nuevas o remodelaciones, cumpliendo con todas las normas técnicas.",
    },
    {
      icon: "FaWrench",
      title: "Reparaciones Eléctricas",
      description:
        "Reparación de fallas eléctricas en general: breakers, tableros, luminarias, tomacorrientes y más.",
    },
    {
      icon: "FaTools",
      title: "Servicio a Domicilio",
      description:
        "Atendemos directamente en tu hogar con puntualidad y el equipo necesario para resolver tu problema ese mismo día.",
    },
    {
      icon: "FaSearch",
      title: "Diagnóstico Eléctrico",
      description:
        "Inspección técnica detallada de tu sistema eléctrico para identificar riesgos, fallas ocultas y oportunidades de mejora.",
    },
  ],

  reviews: [
    {
      name: "Jose Alberto Tejada",
      role: "Guía Local · 131 opiniones",
      rating: 5,
      text: "Muy buen trabajo realizado, impecable instalación de una toma 220V para aire acondicionado y corrigió un corto de años que nadie lo pudo corregir antes. Full recomendado.",
    },
    {
      name: "Jose Ángel Miranda",
      role: "4 opiniones · 3 fotos",
      rating: 5,
      text: "Muy buena atención por parte del personal y su calidad y eficiencia. Lo recomiendo.",
    },
    {
      name: "K P (PanamaHat)",
      role: "3 opiniones · 8 fotos",
      rating: 5,
      text: "Roger muy buen. Lo recomiendo!",
    },
  ],

  faqs: [
    {
      question: "¿Atienden servicios de emergencia?",
      answer:
        "Sí, contáctenos por WhatsApp y coordinaremos la atención lo antes posible según disponibilidad.",
    },
    {
      question: "¿En qué zonas de Panamá brindan servicio?",
      answer:
        "Atendemos principalmente Ciudad de Panamá y áreas cercanas. Contáctenos para confirmar cobertura en su zona específica.",
    },
    {
      question: "¿Ofrecen garantía en los trabajos realizados?",
      answer:
        "Sí, todos nuestros trabajos cuentan con garantía. El período varía según el tipo de instalación o reparación realizada.",
    },
    {
      question: "¿Cómo solicito un presupuesto?",
      answer:
        "Puede contactarnos directamente por WhatsApp al +507 6483-6212. Cuéntenos su problema y le damos un presupuesto sin compromiso.",
    },
    {
      question: "¿Pueden resolver problemas que otros electricistas no pudieron?",
      answer:
        "Así es. Nos especializamos en diagnóstico de fallas complejas y cortocircuitos crónicos que otros técnicos no logran identificar.",
    },
  ],

  trustPoints: [
    { value: "4.9★", label: "Calificación Google" },
    { value: "100%", label: "Problemas Resueltos" },
    { value: "A Domicilio", label: "Servicio en tu hogar" },
    { value: "Garantía", label: "En todos los trabajos" },
  ],
};

export default siteConfig;
