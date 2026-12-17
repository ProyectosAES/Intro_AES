/* =====================================================================
   INTRO - U.S GOVERNMENT
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - U.S GOVERNMENT",                 // titulo de la pestana del navegador
  nombre: "U.S GOVERNMENT",           // nombre grande en la portada

  // ========== PANTALLA 1: HOME ==========
  imagenPortada: "assets/img/portada-general.jpg",

  // ---------- Modal "Course Description" (boton WELCOME TO THE COURSE): solo video ----------
  descripcion: {
    titulo: "Course Description",
    // Enlace del video de Vimeo (ej. "https://vimeo.com/123456789"). Si queda "", el modal avisa que el video no esta disponible.
    video: "https://vimeo.com/835833458?h=835833458"
  },

  // ========== PANTALLA 2: OBJECTIVE & UNITS ==========
  // Si "texto" queda vacio, el objetivo general no se muestra y el menu dice "Units".
  objetivoGeneral: {
    titulo: "General Objective",
    texto: "Upon completion of this course, students will be able to understand and analyze the fundamental principles that inspired the U.S. Constitution and other founding documents. Students will examine how these principles establish the foundation of the federal government and distinguish it from other systems of government. In addition, students will explore the structures and functions of the U.S. government, observing how these principles are applied in daily practice. Finally, students will assess the role of the individual in American civil society, understanding the protections and limitations of individual rights, as well as the influence citizens can have on public policy to ensure the vitality of the constitutional republic"
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "FOUNDATIONS AND PRINCIPLES OF THE CONSTITUTION",
      titulo: "UNIT I: FOUNDATIONS AND PRINCIPLES OF THE CONSTITUTION",
      objetivos: [
        "Identify and describe the fundamental principles that inspiredthe U.S. Constitution and other founding documents.",
        "Analyze the historical context and intentions of the authors of the Constitution and the Declaration of Independence.",
        "Assess the importance of founding documents in the formation of the U.S. government."
      ],
      competencias: [
        "Ability to interpret and analyze historical documents",
        "Ability to contextualize historical events within the framework of the founding of the U.S.",
        "Proficiency in written and oral communication to explain historical and political concepts."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "THE FEDERAL GOVERNMENT AND HOW IT WORKS",
      titulo: "UNIT II: THE FEDERAL GOVERNMENT AND HOW IT WORKS",
      objetivos: [
        "Describe the structures and functions of the U.S.",
        "Compare the U.S. system of government with other systems of government in the world.",
        "Explain how constitutional principles are applied in the daily practice of the federal government."
      ],
      competencias: [
        "Describe the structures and functions of the U.S.",
        "Compare the U.S. system of government with other systems of government in the world.",
        "Explain how constitutional principles are applied in the daily practice of the federal government."
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "INDIVIDUAL RIGHTS AND CIVIL SOCIETY",
      titulo: "UNIT III: INDIVIDUAL RIGHTS AND CIVIL SOCIETY",
      objetivos: [
        "Analyze the protections and limitations of individual rights guaranteed by the Constitution and the Bill of Rights",
        "Assess how different acts of government have affected individual rights over time",
        "Reflect on the role of the individual within U.S. civil society and their responsibility to protect their rights."
      ],
      competencias: [
        "Ability to interpret and analyze legal and political texts.",
        "Ability to evaluate the impact of public policies on individual rights",
        "Proficiency in critical reflection on the role of the individual in civil society."
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "CITIZEN PARTICIPATION AND PUBLIC POLICY",
      titulo: "UNIT IV: CITIZEN PARTICIPATION AND PUBLIC POLICY",
      objetivos: [
        "Identify the various ways in which citizens can influence public policy.",
        "Analyze historical and contemporary cases of effective citizen participation",
        "Propose strategies for active participation in civic and political life."
      ],
      competencias: [
        "Ability to analyze and evaluate citizen participation strategies.",
        "Ability to develop effective proposals for civic participation.",
        "Proficiency in research and presentation of case studies"
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
