/* =====================================================================
   INTRO - Social Media
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - Social Media",                 // titulo de la pestana del navegador
  nombre: "Social Media",           // nombre grande en la portada

  // ========== PANTALLA 1: HOME ==========
  imagenPortada: "assets/img/portada-general.jpg",

  // ---------- Modal "Course Description" (boton WELCOME TO THE COURSE): solo video ----------
  descripcion: {
    titulo: "Course Description",
    // Enlace del video de Vimeo (ej. "https://vimeo.com/123456789"). Si queda "", el modal avisa que el video no esta disponible.
    video: ""
  },

  // ========== PANTALLA 2: OBJECTIVE & UNITS ==========
  // Si "texto" queda vacio, el objetivo general no se muestra y el menu dice "Units".
  objetivoGeneral: {
    titulo: "General Objective",
    texto: "Develop in students an understanding of the impact of social media on their personal, social, and global lives, allowing them to analyze its evolution, make responsible and ethical decisions, and use these platforms as tools for expression, collaboration, and positive social change."
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "FUNDAMENTALS AND EVOLUTION OF SOCIAL MEDIA",
      titulo: "UNIT I: FUNDAMENTALS AND EVOLUTION OF SOCIAL MEDIA",
      objetivos: [
        "Analyze the historical evolution and purpose of social media, identifying its impact on global communication.",
        "Examine effective communication strategies for building clear and authentic messages on social media."
      ],
      competencias: [
        "Critical awareness of digital identity management and its future implications.",
        "Creation of effective and responsible messages in the digital environment."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "DIGITAL ETHICS AND RESPONSIBILITY",
      titulo: "UNIT II: DIGITAL ETHICS AND RESPONSIBILITY",
      objetivos: [
        "Recognize the fundamental ethical and legal principles in the use of social media.",
        "Reflect on digital responsibility in relation to privacy, security, and online interactions."
      ],
      competencias: [
        "Awareness of the ethical challenges and opportunities associated with technology.",
        "Implementation of security and privacy measures on digital platforms."
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "IDENTITY AND PSYCHOLOGY IN THE DIGITAL ENVIRONMENT",
      titulo: "UNIT III: IDENTITY AND PSYCHOLOGY IN THE DIGITAL ENVIRONMENT",
      objetivos: [
        "Examine how the digital footprint and online persona affect personal and professional identity.",
        "Identify the psychological effects of excessive social media use and strategies to mitigate them."
      ],
      competencias: [
        "Responsible management of digital identity.",
        "Recognition of the psychological impact of excessive social media use."
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "SOCIAL IMPACT AND FUTURE OF SOCIAL NETWORKS",
      titulo: "UNIT IV: SOCIAL IMPACT AND FUTURE OF SOCIAL NETWORKS",
      objetivos: [
        "Understand the role of the user as a citizen journalist and its impact on the dissemination of information",
        "Analyze the influence of algorithms and artificial intelligence on social media content."
      ],
      competencias: [
        "Ethical use of citizen journalism to report responsibly.",
        "Interpretation of the influence of algorithms on online information consumption."
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
