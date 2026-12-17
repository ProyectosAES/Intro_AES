/* =====================================================================
   INTRO - Life Management Skills
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - Life Management Skills",                 // titulo de la pestana del navegador
  nombre: "Life Management Skills",           // nombre grande en la portada

  // ========== PANTALLA 1: HOME ==========
  imagenPortada: "assets/img/life-management-skills-portada.png",

  // ---------- Modal "Course Description" (boton WELCOME TO THE COURSE): solo video ----------
  descripcion: {
    titulo: "Course Description",
    // Enlace del video de Vimeo (ej. "https://vimeo.com/123456789"). Si queda "", el modal avisa que el video no esta disponible.
    video: "https://vimeo.com/835833362"
  },

  // ========== PANTALLA 2: OBJECTIVE & UNITS ==========
  // Si "texto" queda vacio, el objetivo general no se muestra y el menu dice "Units".
  objetivoGeneral: {
    titulo: "General Objective",
    texto: "Develop in students the skills and competencies necessary for self-knowledge, emotional management, assertive decision-making, and effective communication, so that they can live a full, meaningful life aligned with their personal values and goals."
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "SELF-KNOWLEDGE",
      titulo: "UNIT I - SELF-KNOWLEDGE",
      objetivos: [
        "Adopt a mindset of personal growth and continuous development.",
        "Discover personal identity and strengthen selfesteem.",
        "Replace limiting beliefs with empowering beliefs."
      ],
      competencias: [
        "Awareness",
        "Self-management",
        "Motivation",
        "Empathy",
        "Interpersonal skills",
        "Critical Thinking",
        "Problem Solving",
        "Assertiveness"
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "EMOTIONAL CONNECTION",
      titulo: "UNIT II - EMOTIONAL CONNECTION",
      objetivos: [
        "Develop the ability to self-observe and reflect on one's own thoughts, emotions, and behaviors.",
        "Understand the different emotions, their causes, and consequences, and develop the ability to identify and express them assertively."
      ],
      competencias: [
        "Awareness",
        "Self-management",
        "Empathy",
        "interpersonal skills",
        "Assertive communication"
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "INTERNAL COMMUNICATION",
      titulo: "UNIT III - INTERNAL COMMUNICATION",
      objetivos: [
        "Develop the ability of mindful breathing to improve the management of stress, anxiety, and emotions.",
        "Establish a positive and constructive internal dialogue that fosters personal well-being.",
        "Use self-questioning as a tool to identify limiting beliefs and negative behavior patterns and replace them with empowering thoughts and actions"
      ],
      competencias: [
        "Awareness",
        "Self-management",
        "Critical Thinking",
        "Problem Solving",
        "Assertive communication"
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "EMOTIONS AND DECISIONS",
      titulo: "UNIT IV - EMOTIONS AND DECISIONS",
      objetivos: [
        "Identify and express emotions in a healthy and creative way through art.",
        "Make conscious and responsible decisions that are aligned with personal values and goals, effectively managing the emotions that influence them.",
        "Use self-questioning as a tool to identify limiting beliefs and negative behavior patterns, replacing them with empowering thoughts and actions that guide decision-making."
      ],
      competencias: [
        "Awareness",
        "Self-management",
        "Emotional Intelligence",
        "Critical Thinking",
        "Problem Solving",
        "Assertive communication",
        "Creativity"
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
