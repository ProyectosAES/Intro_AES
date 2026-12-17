/* =====================================================================
   INTRO - Computer Literacy
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - Computer Literacy",                 // titulo de la pestana del navegador
  nombre: "Computer Literacy",           // nombre grande en la portada

  // ========== PANTALLA 1: HOME ==========
  imagenPortada: "assets/img/computer-literacy-portada.png",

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
    texto: "Define general concepts about Information and Communication Technologies (ICT), for the understanding of their general operation and applicability by users in the various areas in which they operate."
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "COMPUTER LITERACY FUNDAMENTALS AND BASIC CONCEPTS",
      titulo: "UNIT I: COMPUTER LITERACY FUNDAMENTALS AND BASIC CONCEPTS",
      objetivos: [
        "To know the definition and importance of Technological Literacy for society.",
        "Study the basic concepts of the computer, systems, networks and the internet."
      ],
      competencias: [
        "Ability to investigate and analyze information critically.",
        "Ability to express ideas clearly and effectively, both in writing and verbally.",
        "Ability to efficiently use available educational resources."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "THE DATA",
      titulo: "UNIT II: THE DATA",
      objetivos: [
        "Analyze aspects related to data, such as programming paradigms, data structures, automated testing, and software development, to recognize their difference and importance.",
        "Know the importance of data collection today."
      ],
      competencias: [
        "Ability to investigate and analyze information critically.",
        "Ability to express ideas clearly and effectively, both in writing and verbally.",
        "Ability to efficiently use available educational resources."
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "ENCRYPTION – CYBER SECURITY",
      titulo: "UNIT III: ENCRYPTION – CYBER SECURITY",
      objetivos: [
        "Differentiate the types of encryptions as an element for information security.",
        "Identify aspects that favor security against threats in cyberspace.",
        "To point out the aspects of information technology that are subject to regulation in the Laws"
      ],
      competencias: [
        "Ability to investigate and analyze information critically.",
        "Ability to express ideas clearly and effectively, both in writing and verbally.",
        "Ability to efficiently use available educational resources."
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "VIRTUAL REALITY AND ARTIFICIAL INTELLIGENCE",
      titulo: "UNIT IV: VIRTUAL REALITY AND ARTIFICIAL INTELLIGENCE",
      objetivos: [
        "Identify careers in Computer Science, as recognition of a range of options .",
        "Identify the elements of virtual reality and their impact on society.",
        "Describe artificial intelligence and its influence today.",
        "Analyze the issue of security related to virtual reality and artificial intelligence."
      ],
      competencias: [
        "Ability to investigate and analyze information critically.",
        "Ability to express ideas clearly and effectively, both in writing and verbally.",
        "Ability to efficiently use available educational resources."
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
