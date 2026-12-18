/* =====================================================================
   INTRO - English 4
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - English 4",                 // titulo de la pestana del navegador
  nombre: "English 4",           // nombre grande en la portada

  // ========== PANTALLA 1: HOME ==========
  imagenPortada: "assets/img/portada-general.jpg",

  // ---------- Modal "Course Description" (boton WELCOME TO THE COURSE): solo video ----------
  descripcion: {
    titulo: "Course Description",
    // Enlace del video de Vimeo (ej. "https://vimeo.com/123456789"). Si queda "", el modal avisa que el video no esta disponible.
    video: "https://vimeo.com/1235171771"
  },

  // ========== PANTALLA 2: OBJECTIVE & UNITS ==========
  // Si "texto" queda vacio, el objetivo general no se muestra y el menu dice "Units".
  objetivoGeneral: {
    titulo: "General Objective",
    texto: "Upon completion of this course, the students will explore diverse literary and informational texts, enhance their analytical abilities, and refine their written and oral expression"
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "FUNDAMENTALS OF TEXTUAL ANALYSIS",
      titulo: "UNIT I: FUNDAMENTALS OF TEXTUAL ANALYSIS",
      objetivos: [
        "Develop critical skills to understand, break down, and rephrase any type of text, laying the groundwork for literary analysis."
      ],
      competencias: [
        "Identifies and applies basic textual structures to break down and understand the logical organization of a text.",
        "Synthesizes the central idea of a text and rephrases it through paraphrasing and summarization, demonstrating accurate and personal understanding."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "Rhetorical Analysis and Persuasion",
      titulo: "UNIT II: Rhetorical Analysis and Persuasion",
      objetivos: [
        "Master the art of rhetorical analysis, identify persuasive techniques and evaluate arguments, elaborate sophisticated persuasive essays.",
        "Analyze speeches, editorials, and political discourse, dissecting persuasive techniques (logos, pathos, ethos).",
        "Writing persuasive essays on complex contemporary issues."
      ],
      competencias: [
        "Critical thinking and analysis.",
        "Argumentation skills.",
        "Written communication."
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "Research and Synthesis",
      titulo: "UNIT III: Research and Synthesis",
      objetivos: [
        "Conduct independent research, evaluate sources for credibility and bias, and synthesize information effectively.",
        "Refine research skills, master MLA (or an approved citation style), learn advanced source evaluation techniques, write lengthy research papers with seamless source integration, use databases, and online research tools."
      ],
      competencias: [
        "Research and critical analysis",
        "Use and technology of advanced fonts"
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "Professional Communication and Presentation",
      titulo: "UNIT IV: Professional Communication and Presentation",
      objetivos: [
        "Develop professional communication skills for university and professional preparation, mastering formal presentations.",
        "Analyze professional writing styles (business letters, proposals, reports), prepare different types of professional documents, create and deliver formal presentations on research results using presentation software."
      ],
      competencias: [
        "Effective professional communication skills",
        "Mastering Formal Introductions"
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
