/* =====================================================================
   INTRO - Introduction to Psychology
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - Introduction to Psychology",                 // titulo de la pestana del navegador
  nombre: "Introduction to Psychology",           // nombre grande en la portada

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
      nombre: "FOUNDATIONS OF PSYCHOLOGY",
      titulo: "UNIT I: FOUNDATIONS OF PSYCHOLOGY",
      objetivos: [
        "Identify the fundamental principles of psychology, its main branches, research methods, and applications, understanding its historical evolution and its relevance to the comprehension of human behavior."
      ],
      competencias: [
        "Understands the basic concepts of psychology and its value as a science.",
        "Recognizes the main schools and methods used in the study of human behavior."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "BASIC PSYCHOLOGICAL PROCESSES",
      titulo: "UNIT II: BASIC PSYCHOLOGICAL PROCESSES",
      objetivos: [
        "Recognize and analyze basic psychological processes such as perception, attention, memory, learning, motivation, and emotion, appreciating their influence on behavior and everyday life."
      ],
      competencias: [
        "Understands the basic concepts of psychology and its value as a science.",
        "Recognizes the main schools and methods used in the study of human behavior."
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "HUMAN DEVELOPMENT AND PERSONALITY",
      titulo: "UNIT III: HUMAN DEVELOPMENT AND PERSONALITY",
      objetivos: [
        "Describe the stages of human development and the main psychological theories of development and personality, reflecting on the biological, social, and cultural factors that shape the individual."
      ],
      competencias: [
        "Analyzes the stages of human development from a psychological perspective, identifying the physical, cognitive, emotional, and social changes characteristic of each stage of life.",
        "Critically compares the main theories of development and personality.",
        "Reflects on the impact of biological, social, and cultural factors on personality development."
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "PSYCHOLOGY IN EVERYDAY LIFE",
      titulo: "UNIT IV: PSYCHOLOGY IN EVERYDAY LIFE",
      objetivos: [
        "Apply psychological concepts to the analysis of personal, academic, and social situations, recognizing the importance of emotional well-being, mental health, and interpersonal relationships in daily life."
      ],
      competencias: [
        "Analyze everyday situations using fundamental psychological concepts, assessing their impact on emotional well-being and mental health.",
        "Apply psychological strategies to strengthen interpersonal relationships and resolve conflicts in personal, school, and social contexts."
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
