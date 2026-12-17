/* =====================================================================
   INTRO - Entrepreneurship
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - Entrepreneurship",                 // titulo de la pestana del navegador
  nombre: "Entrepreneurship",           // nombre grande en la portada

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
    texto: ""
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "ENTREPRENEURIAL MINDSET",
      titulo: "UNIT I: ENTREPRENEURIAL MINDSET",
      objetivos: [
        "Develop a proactive, goal-oriented entrepreneurial mindset to face challenges, overcome obstacles, and effectively pursue opportunities in the business environment."
      ],
      competencias: [
        "Conceptual understanding and appreciation of the entrepreneurial mindset.",
        "Identification and overcoming of limiting beliefs in the entrepreneurial process.",
        "Application of a proactive and goal-oriented attitude in business contexts."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "BUSINESS OPPORTUNITIES",
      titulo: "UNIT III: BUSINESS DESIGN AND STRATEGIC PLANNING",
      objetivos: [
        "Develop a business strategy and an effective business plan based on the value proposition, enabling the design of the organizational structure, the development of marketing strategies, and systems for operational and quality management, all of which support decision-making backed by effective financial and risk management."
      ],
      competencias: [
        "Structured design of business models focused on the value proposition, considering internal organization, marketing strategy, and operational management.",
        "Application of financial planning strategies and risk management for sustainable business decision-making.",
        "Development of effective business plans based on strategic analysis, integrating organizational structure, operational quality, and profitability."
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
      nombre: "MARKETING AND SALES",
      titulo: "UNIT IV: MARKETING AND SALES",
      objetivos: [
        "Use marketing and sales strategies and techniques to reach and retain customers, thereby driving the growth and profitability of the business."
      ],
      competencias: [
        "Ability to use marketing and sales strategies and techniques to attract and retain customers.",
        "Skill to drive business growth and profitability."
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
