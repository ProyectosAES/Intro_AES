/* =====================================================================
   INTRO - Career Research
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - Career Research",                 // titulo de la pestana del navegador
  nombre: "Career Research",           // nombre grande en la portada

  // ========== PANTALLA 1: HOME ==========
  imagenPortada: "assets/img/career-research-portada.png",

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
    texto: "To enable students to carry out a comprehensive and reflective exploration of various professional careers, develop research and decision-making skills, develop a personalized action plan that guides them towards the achievement of their educational and work goals, fostering their personal and professional development in a globalized and constantly changingenvironment."
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "CONNECTING WITH MY ENVIRONMENT",
      titulo: "UNIT I: CONNECTING WITH MY ENVIRONMENT",
      objetivos: [
        "Establish links and relationships with the immediate environment, such as the local community, companies, organizations or relevant institutions.",
        "To encourage the active participation of society, the family and the educational institution in the process of comprehensive and reflective exploration of various professional careers."
      ],
      competencias: [
        "Communication Skills",
        "Network of Contacts",
        "Leadership and Persuasion.",
        "Research and Analysis",
        "Empathy and Active Listening",
        "Strategic Planning",
        "Interdisciplinary Collaboration",
        "Intercultural Communication"
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "SELF-KNOWLEDGE",
      titulo: "UNIT II: SELF-KNOWLEDGE",
      objetivos: [
        "To encourage self-knowledge in students so that they identify their skills, values and areas for improvement, through the development of their life project.",
        "Promote the identification and reflection on intrinsic skills, fundamental values and opportunities for personal growth, through the development and continuous evolution of their life project."
      ],
      competencias: [
        "Self-evaluation",
        "Effective communication",
        "Emotional Self-Regulation",
        "Effective Communication:",
        "Critical Thinking and Problem Solving",
        "Empathy and Teamwork",
        "Adaptability and Flexibility"
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "CAREER EXPLORATION AND JOB OPPORTUNITIES",
      titulo: "UNIT III: CAREER EXPLORATION AND JOB OPPORTUNITIES",
      objetivos: [
        "Research different career fields in depth and understand the job opportunities available in each.",
        "Identify and analyze current labor market trends across organizations to determine the most indemand skills and emerging employment opportunities"
      ],
      competencias: [
        "Critical Thinking.",
        "Research Skills",
        "Communication Skills",
        "Adaptability and Continuous Learning",
        "Strategic Vision",
        "Business Intelligence",
        "Strategic Thinking and Planning",
        "Change Management"
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "PREPARING FOR THE WORLD OF WORK",
      titulo: "UNIT IV: PREPARING FOR THE WORLD OF WORK",
      objetivos: [
        "Develop self-management and self-assessment skills in the job search, identifying their professional interests and key competences for the labour market.",
        "Develop skills for the effective use of digital resources and employment platforms, in order to create online profiles and apply for job offers more efficiently and with a higher probability of success."
      ],
      competencias: [
        "Critical analysis",
        "Synthesis of information to understand the context",
        "Self-Management and Autonomy",
        "Digital Competence",
        "Written Communication and Personal Presentation",
        "Technological Adaptability",
        "Networking & Professional Relations"
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
