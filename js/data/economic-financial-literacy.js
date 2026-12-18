/* =====================================================================
   INTRO - Economic & Financial Literacy
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - Economic & Financial Literacy",                 // titulo de la pestana del navegador
  nombre: "Economic & Financial Literacy",           // nombre grande en la portada

  // ========== PANTALLA 1: HOME ==========
  imagenPortada: "assets/img/economic-financial-literacy-portada.png",

  // ---------- Modal "Course Description" (boton WELCOME TO THE COURSE): solo video ----------
  descripcion: {
    titulo: "Course Description",
    // Enlace del video de Vimeo (ej. "https://vimeo.com/123456789"). Si queda "", el modal avisa que el video no esta disponible.
    video: "https://vimeo.com/1235171768"
  },

  // ========== PANTALLA 2: OBJECTIVE & UNITS ==========
  // Si "texto" queda vacio, el objetivo general no se muestra y el menu dice "Units".
  objetivoGeneral: {
    titulo: "General Objective",
    texto: "Develop in students robust financial literacy skills and a deep understanding of fundamental economic principles, empowering them to make informed and responsible financial decisions in their personal and professional lives."
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "FUNDAMENTALS OF FINANCIAL EDUCATION AND ECONOMICS",
      titulo: "UNIT I: FUNDAMENTALS OF FINANCIAL EDUCATION AND ECONOMICS",
      objetivos: [
        "Know the basic principles of financial education and their importance, to improve the ability to save and invest in decision-making and control of a business or person.",
        "Analyse cognitive biases that affect financial decisions, to facilitate the understanding of these problems and propose innovative and sustainable solutions that respond to individual and collective needs.",
        "Critically evaluate the economic impacts of vocational education and training, to make decisions in the economic and financial field."
      ],
      competencias: [
        "Investigate the basic principles of financial education and their importance, to improve the ability to save and invest in decisionmaking and control of a business or person.",
        "Analyse the cognitive biases that affect financial decisions, to facilitate the understanding of these problems and propose innovative and sustainable solutions that respond to individual and collective needs.",
        "Assess the problem of the economic impacts of vocational education and training, to make decisions in the economic and financial sphere."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "Responsible Spending, Savings and Consumption",
      titulo: "UNIT II: Responsible Spending, Savings and Consumption",
      objetivos: [
        "Identify effective spending and savings management strategies to increase the efficiency, effectiveness, productivity, and effectiveness of a person or company.",
        "Describe the different types of financial accounts, for effective management of the company's financial operations.",
        "Critically analyze the effects of inflation and interest rates on financial decisions, for the efficiency and effectiveness of the company's operations."
      ],
      competencias: [
        "Understand the strategies of Responsible Spending, Saving and Consumption, to increase the efficiency, effectiveness, productivity and effectiveness of a person or company.",
        "Determine the different types of financial accounts, for effective management of the company's financial operations.",
        "Examine the effects of inflation and interest rates on financial decisions for the efficiency and effectiveness of the company's operations."
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "Credit, Loans and Responsible Indebtedness",
      titulo: "UNIT III: Credit, Loans and Responsible Indebtedness",
      objetivos: [
        "Identify the costs and benefits of using credit and loans, to increase the efficiency, effectiveness, productivity and effectiveness of the company or people.",
        "Apply techniques to complete loan applications and evaluate financing options, for a better use of them in a business.",
        "Critically analyze the consequences of bad credit and the options for assistance to pay off debt, to obtain the results that a company wants to achieve according to goals to generate revenue."
      ],
      competencias: [
        "Relate the costs and benefits of using credit and loans, to increase the efficiency, effectiveness, productivity and effectiveness of the company or people",
        "Establish techniques for completing loan applications and evaluating financing options, for better use of them in a business.",
        "Study the consequences of bad credit and the options for assistance to pay off debt, to obtain the results that a company wants to achieve according to goals to generate income."
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "Investment, Insurance and Financial Planning",
      titulo: "UNIT IV: Investment, Insurance and Financial Planning",
      objetivos: [
        "Develop practical skills in investment management and risk assessment, to have a global vision of a business project.",
        "Compare the different types of insurance and their financial implications, to apply them as a practical tool in the organization, guaranteeing the effectiveness of its operations.",
        "Analyze financial planning strategies for the future and inheritance management, to protect the family legacy."
      ],
      competencias: [
        "Develop practical skills in investment management and risk assessment, to have a global vision of a business project.",
        "Compare the different types of insurance and their financial implications, to apply them as a practical tool in the organization, guaranteeing the effectiveness of its operations.",
        "Analyze financial planning strategies for the future and inheritance management, to protect the family legacy."
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
