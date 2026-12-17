/* =====================================================================
   INTRO - Intensive Mathematics
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - Intensive Mathematics",                 // titulo de la pestana del navegador
  nombre: "Intensive Mathematics",           // nombre grande en la portada

  // ========== PANTALLA 1: HOME ==========
  imagenPortada: "assets/img/intensive-mathematics-portada.png",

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
    texto: "Develop students' mathematical skills through an integrated approach, problem-solving and research, so that they can apply and communicate their mathematical knowledge and skills"
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "MATHEMATICAL FOUNDATIONS.",
      titulo: "UNIT I: MATHEMATICAL FOUNDATIONS.",
      objetivos: [
        "Understand the basic properties and operations of natural numbers, applying them in the resolution of everyday problems.",
        "Analyze the characteristics of integers, developing skills to perform operations and apply them in problematic situations."
      ],
      competencias: [
        "Develops skills to analyze, interpret, and solve problems involving natural numbers and integers.",
        "Acquires skills to perform calculations and operations with natural numbers and integers, such as addition, subtraction, multiplication, and division.",
        "Analyze everyday problems using basic mathematical tools."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "DIVISIBILITY AND FACTORIZATION",
      titulo: "UNIT II: DIVISIBILITY AND FACTORIZATION",
      objetivos: [
        "Develop students' ability to decompose numbers into their prime factors, applying the rules of divisibility.",
        "Calculate the Maximum Common Divisor (MCD) and the Least Common Multiple (mcm) of two or more numbers"
      ],
      competencias: [
        "Apply the concepts of divisibility and factorization and their procedures in the solution of practical problems.",
        "Apply problem-solving strategies.",
        "Analyzes concrete problems through a mathematical approach."
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "DECIMAL NUMBERS",
      titulo: "UNIT III: DECIMAL NUMBERS",
      objetivos: [
        "Understand the structure and representation of decimal numbers, developing skills to read, write and compare these types of numbers.",
        "Apply rounding and truncation techniques to approximate decimal numbers with the required level of precision.",
        "Perform basic arithmetic operations with decimal numbers, correctly applying rules and procedures."
      ],
      competencias: [
        "It represents decimal numbers in different ways, such as fractions and scientific notation.",
        "Correctly applies rules and procedures in solving problems involving decimal numbers.",
        "Assesses the reasonableness of the results obtained and determines the appropriate accuracy for each context"
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "FRACTIONAL NUMBERS",
      titulo: "UNIT IV: FRACTIONAL NUMBERS",
      objetivos: [
        "Understand the representation and structure of fractions, developing skills to identify and manipulate their components.",
        "Establish equivalence relationships between fractions.",
        "Order fractions, using different methods and criteria."
      ],
      competencias: [
        "Recognize the elements that make up a fraction (numerator and denominator), understanding their meaning and form of representation.",
        "Identify equivalent fractions, i.e., those that represent the same quantity",
        "Compare fractions, establishing relationships of greater, lesser or equality between them"
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
