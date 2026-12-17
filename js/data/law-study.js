/* =====================================================================
   INTRO - Law Study
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - Law Study",                 // titulo de la pestana del navegador
  nombre: "Law Study",           // nombre grande en la portada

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
    texto: "To develop in students an interest in the acquisition of a series of basic and formative psychological knowledge for the reflective and contextualized understanding of human behavior."
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "Introduction to U.S. Law and the U.S. Judicial System",
      titulo: "UNIT I. Introduction to U.S. Law and the U.S. Judicial System",
      objetivos: [
        "Describe the historical background of the law of the United States of America.",
        "To study the Constitution of the U.S. Legal System, at the Federal and State levels."
      ],
      competencias: [
        "Knowledge and understanding of citizens' rights and responsibilities."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "CRIMINAL LAW IN THE UNITED STATES: CONSTITUTIONAL, LEGAL BASIS AND PROCESS.",
      titulo: "UNIT II: CRIMINAL LAW IN THE UNITED STATES: CONSTITUTIONAL, LEGAL BASIS AND PROCESS.",
      objetivos: [
        "Examine the types of processes in the U.S. legal system.",
        "Investigate the basis of the American System."
      ],
      competencias: [
        "Knowledge and understanding of citizens' rights and responsibilities."
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "AMERICAN CIVIL LAW. RIGHTS OF PERSONS, FAMILY, PROPERTY AND OBLIGATIONS",
      titulo: "UNIT III: AMERICAN CIVIL LAW. RIGHTS OF PERSONS, FAMILY, PROPERTY AND OBLIGATIONS",
      objetivos: [
        "Study the enshrinement of civil rights in the United States.",
        "Describe the elements of Civil Liability in the North American system."
      ],
      competencias: [
        "Ability to investigate and analyze information critically.",
        "Critical analysis of primary and secondary sources."
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "SPECIAL TOPICS IN U.S. LAW",
      titulo: "UNIT IV: SPECIAL TOPICS IN U.S. LAW",
      objetivos: [
        "Identify the regulatory aspects of Immigration and Citizenship policy in the U.S. system.",
        "To analyze aspects of state labor policies."
      ],
      competencias: [
        "Ability to analyze social issues and form informed opinions.",
        "Knowledge and understanding of citizens' rights and responsibilities."
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
