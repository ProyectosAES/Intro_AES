/* =====================================================================
   INTRO - Leadership Skills Development
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - Leadership Skills Development",                 // titulo de la pestana del navegador
  nombre: "Leadership Skills Development",           // nombre grande en la portada

  // ========== PANTALLA 1: HOME ==========
  imagenPortada: "assets/img/leadership-skills-development-portada.png",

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
    texto: "Encourage students' ability to analyze and evaluate situations from multiple perspectives, for making informed decisions and solving problems creatively and strategically, using communication and collaboration skills."
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "FOUNDATIONS OF LEADERSHIP",
      titulo: "UNIT I: FOUNDATIONS OF LEADERSHIP",
      objetivos: [
        "Analyze the concept of leadership and its role in social and personal transformation",
        "Understand participation and responsibility as foundations of effective leadership."
      ],
      competencias: [
        "Ability to think creatively and propose innovative solutions.",
        "Ability to identify areas for change and propose solutions with effective leadership.",
        "Skill to prioritize tasks and manage responsibilities in an organized manner."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "TEAMWORK",
      titulo: "UNIT II: TEAMWORK",
      objetivos: [
        "Identify effective strategies for forming and managing work teams.",
        "Understand the importance of delegating responsibilities and building consensus."
      ],
      competencias: [
        "Ability to work collaboratively in teams.",
        "Effective stress management and conflict resolution skills."
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "EFFECTIVE COMMUNICATION AND EMOTIONAL INTELLIGENCE",
      titulo: "UNIT III: EFFECTIVE COMMUNICATION AND EMOTIONAL INTELLIGENCE",
      objetivos: [
        "Develop communication skills to inspire and motivate the work team.",
        "Identify how to apply emotional intelligence in leadership."
      ],
      competencias: [
        "Ability to listen actively and participate in respectful discussions.",
        "Development of empathy and respect for diversity."
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "STRATEGIC THINKING AND DECISION-MAKING",
      titulo: "UNIT IV: STRATEGIC THINKING AND DECISION-MAKING",
      objetivos: [
        "Develop communication skills to inspire and motivate the work team.",
        "Identify how to apply emotional intelligence in leadership."
      ],
      competencias: [
        "Ability to think creatively and propose innovative solutions.",
        "Ability to adapt to change and overcome challenges."
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
