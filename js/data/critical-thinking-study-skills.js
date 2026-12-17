/* =====================================================================
   INTRO - Critical Thinking and Study Skills
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - Critical Thinking and Study Skills",                 // titulo de la pestana del navegador
  nombre: "Critical Thinking and Study Skills",           // nombre grande en la portada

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
    texto: "Develop critical thinking skills and study strategies that allow students to tackle complex problems, make informed decisions, and improve their academic and personal performance."
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "CRITICAL THINKING FUNDAMENTALS",
      titulo: "UNIT I: CRITICAL THINKING FUNDAMENTALS",
      objetivos: [
        "Identify the essential elements of critical thinking to analyze ideas and arguments.",
        "Describe the learning process through metacognition."
      ],
      competencias: [
        "Critical Analysis and Argumentation.",
        "Reflection on the Learning Process.",
        "Inference and Logical Reasoning."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "STUDY ORGANIZATION AND STRATEGIES",
      titulo: "UNIT II: STUDY ORGANIZATION AND STRATEGIES",
      objetivos: [
        "Explore organized study techniques to structure daily learning.",
        "Describe the process of classifying information to improve understanding and retention."
      ],
      competencias: [
        "Autonomy in time management and personal organization.",
        "Ability to set academic goals and work independently."
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "COMMUNICATION AND PRESENTATION OF IDEAS",
      titulo: "UNIT III: COMMUNICATION AND PRESENTATION OF IDEAS",
      objetivos: [
        "Identify differences between types of communication, including verbal, non-verbal, and written.",
        "Examine visual aids in presentations to enhance message clarity."
      ],
      competencias: [
        "Ability to express ideas clearly and effectively, both in writing and verbally."
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "RESEARCH AND PROBLEM SOLVING",
      titulo: "UNIT IV: RESEARCH AND PROBLEM SOLVING",
      objetivos: [
        "Examine the systematic approach to research by following steps for information analysis.",
        "Describe critical observation for reviewing relevant details in situations and texts."
      ],
      competencias: [
        "Ability to research and analyze information critically."
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
