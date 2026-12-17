/* =====================================================================
   INTRO - Creativity Workshop
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - Creativity Workshop",                 // titulo de la pestana del navegador
  nombre: "Creativity Workshop",           // nombre grande en la portada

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
    texto: ""
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "INTRODUCTION TO CREATIVITY",
      titulo: "UNIT I: INTRODUCTION TO CREATIVITY",
      objetivos: [
        "Internalize the concept of creativity, its different types, and the importance of applying them effectively in various areas of personal and professional life."
      ],
      competencias: [
        "Conceptual understanding and categorization of creativity.",
        "Critical appreciation of creativity in personal and professional contexts.",
        "Transfer of creative knowledge to real-life situations."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "ENHANCING CREATIVITY",
      titulo: "UNIT II: ENHANCING CREATIVITY",
      objetivos: [
        "Understand the factors that enhance creativity and the most effective techniques to generate original ideas and innovative solutions using creative tools."
      ],
      competencias: [
        "Autonomy in the application of creative tools for idea generation.",
        "Ability to define creative objectives and independently develop innovative proposals."
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "APPLYING CREATIVITY IN DAILY LIFE",
      titulo: "UNIT III: APPLYING CREATIVITY IN DAILY LIFE",
      objetivos: [
        "· Explore how creativity can be applied in decision-making, communication, and artistic expression, with the aim of solving problems, generating innovative business ideas, and improving quality of life."
      ],
      competencias: [
        "Ability to communicate creative ideas effectively in different contexts.",
        "Skill to use creativity as a tool for decision-making and solving everyday problems."
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "BARRIERS THAT LIMIT CREATIVITY",
      titulo: "UNIT IV: BARRIERS THAT LIMIT CREATIVITY",
      objetivos: [
        "Identify the barriers that can block or limit the expression of creativity—whether internal or caused by the environment or culture—in order to overcome them and foster a more creativity- friendly environment."
      ],
      competencias: [
        "Ability to identify and reflect on the personal, social, and cultural factors that hinder creativity",
        ". Skill to propose strategies to overcome barriers to creativity and promote a creative environment."
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
