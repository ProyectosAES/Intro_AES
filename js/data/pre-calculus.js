/* =====================================================================
   INTRO - Pre-Calculus
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - Pre-Calculus",                 // titulo de la pestana del navegador
  nombre: "Pre-Calculus",           // nombre grande en la portada

  // ========== PANTALLA 1: HOME ==========
  imagenPortada: "assets/img/portada-general.jpg",

  // ---------- Modal "Course Description" (boton WELCOME TO THE COURSE): solo video ----------
  descripcion: {
    titulo: "Course Description",
    // Enlace del video de Vimeo (ej. "https://vimeo.com/123456789"). Si queda "", el modal avisa que el video no esta disponible.
    video: "https://vimeo.com/1235171770"
  },

  // ========== PANTALLA 2: OBJECTIVE & UNITS ==========
  // Si "texto" queda vacio, el objetivo general no se muestra y el menu dice "Units".
  objetivoGeneral: {
    titulo: "General Objective",
    texto: "Strengthen advanced mathematical thinking by engaging students in the analysis of functions, trigonometry, matrices, vectors, complex numbers, and mathematical modeling, fostering transferable analytical skills aligned with Florida B.E.S.T. Standards and real-world problem solving."
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "FUNCTIONS AND CONIC SECTIONS",
      titulo: "UNIT I: FUNCTIONS AND CONIC SECTIONS",
      objetivos: [
        "Classify relations to determine whether they define functions using graphical, algebraic, and tabular representations.",
        "Evaluate functions using function notation and interpret results in context.",
        "Determine the domain and range of functions algebraically and graphically.",
        "Analyze inverse functions and verify inverses using composition."
      ],
      competencias: [
        "Identify and distinguish relations and functions using multiple representations.",
        "Determine and justify the domain and range of a function.",
        "Evaluate and interpret functions using correct mathematical notation.",
        "Analyze and verify inverse functions through algebraic and graphical methods.",
        "Communicate mathematical reasoning using appropriate terminology and notation.",
        "Apply digital tools to visualize and analyze functions."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "SYSTEMS OF EQUATIONS, SEQUENCES, SERIES AND VECTORS",
      titulo: "UNIT II: SYSTEMS OF EQUATIONS, SEQUENCES, SERIES AND VECTORS",
      objetivos: [
        "Analyze and graph conic sections from their algebraic equations.",
        "Identify key properties of parabolas, ellipses, and hyperbolas.",
        "Apply conic sections to real-world modeling situations.",
        "Integrate multiple mathematical concepts to solve complex problems."
      ],
      competencias: [
        "Higher-order thinking skills.",
        "Mathematical modeling.",
        "Interpretation and analysis.",
        "Digital literacy.",
        "Autonomous and reflective learning."
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "TRIGONOMETRIC FUNCTIONS",
      titulo: "UNIT III: TRIGONOMETRIC FUNCTIONS",
      objetivos: [
        "Apply trigonometric ratios to solve right and oblique triangles.",
        "Analyze and graph trigonometric functions and their transformations.",
        "Verify trigonometric identities algebraically.",
        "Solve trigonometric equations within specified intervals."
      ],
      competencias: [
        "Apply trigonometric ratios to solve problems involving angles and distances.",
        "Analyze and interpret graphs of trigonometric functions, including amplitude, period, and phase shift.",
        "Verify trigonometric identities using algebraic transformations.",
        "Solve trigonometric equations using appropriate solution strategies.",
        "Model real-world situations using trigonometric functions.",
        "Communicate solutions using correct trigonometric notation."
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "POLAR COORDINATES AND COMPLEX NUMBERS",
      titulo: "UNIT IV: POLAR COORDINATES AND COMPLEX NUMBERS",
      objetivos: [
        "Analyze and graph conic sections from standard and general forms.",
        "Identify and interpret the key features of conic sections.",
        "Apply conic section equations to model real-world situations.",
        "Integrate multiple mathematical concepts to solve complex problems."
      ],
      competencias: [
        "Identify and classify conic sections from algebraic equations.",
        "Graph parabolas, ellipses, and hyperbolas and identify their key characteristics.",
        "Analyze the relationships between algebraic equations and geometric representations.",
        "Apply conic section models to solve contextual and real-world problems.",
        "Integrate algebraic, graphical, and analytical methods in problem solving."
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
