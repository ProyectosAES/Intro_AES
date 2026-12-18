/* =====================================================================
   INTRO - U.S. HISTORY
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - U.S. HISTORY",                 // titulo de la pestana del navegador
  nombre: "U.S. HISTORY",           // nombre grande en la portada

  // ========== PANTALLA 1: HOME ==========
  imagenPortada: "assets/img/us-history-portada.png",

  // ---------- Modal "Course Description" (boton WELCOME TO THE COURSE): solo video ----------
  descripcion: {
    titulo: "Course Description",
    // Enlace del video de Vimeo (ej. "https://vimeo.com/123456789"). Si queda "", el modal avisa que el video no esta disponible.
    video: "https://vimeo.com/1235171826"
  },

  // ========== PANTALLA 2: OBJECTIVE & UNITS ==========
  // Si "texto" queda vacio, el objetivo general no se muestra y el menu dice "Units".
  objetivoGeneral: {
    titulo: "General Objective",
    texto: "Encourage critical analysis of political, social, and cultural events in the United States, as well as promote appreciation of diversity and historical relevance in the contemporary context"
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "COLUMBUS AND COLONIZATION",
      titulo: "UNIT I: COLUMBUS AND COLONIZATION",
      objetivos: [
        "Assess the historical implications of Columbus' voyages, exploring the long-term consequences in terms of cultural, economic, and social exchange.",
        "Differentiate between the types of colonies established in the Americas and understand their influence on the society and economy of the time"
      ],
      competencias: [
        "Historical research.",
        "Critical analysis of primary and secondary sources.",
        "Synthesis of information to understand the historical context.",
        "Comparative analysis."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "THE FOUNDATIONS OF THE NATION: FROM THE REVOLUTIONARY WAR TO THE PRESIDENCY OF GEORGE WASHINGTON",
      titulo: "UNIT II: THE FOUNDATIONS OF THE NATION: FROM THE REVOLUTIONARY WAR TO THE PRESIDENCY OF GEORGE WASHINGTON",
      objetivos: [
        "Examine the root causes that led to the Revolutionary War and assess how this conflict influenced the creation of an American national identity.",
        "Investigate the wording and impact of the Declaration of Independence, the Constitution, and the Bill of Rights, understanding how these foundational documents delineated the nation's principles and values.",
        "Examine George Washington's role as the first president of the United States, assessing his contributions to the establishment and strengthening of the federal government and the preservation of national unity."
      ],
      competencias: [
        "Historical research.",
        "Critical analysis of primary and secondary sources.",
        "Synthesis of information to understand the historical context.",
        "Comparative analysis"
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "TRANSFORMATIONS AND CONFLICTS IN THE FORMATION OF THE UNITED STATES",
      titulo: "UNIT III: TRANSFORMATIONS AND CONFLICTS IN THE FORMATION OF THE UNITED STATES",
      objetivos: [
        "Examine the key events of the War of 1812, from their causes to the end of the conflict, assessing their impact on America's international standing and regional dynamics.",
        "Examine the political and territorial consequences of the War of 1812, including the formulation of the Monroe Doctrine, the concept of Manifest Destiny, the Indian Expulsion Act of 1830, and the impact of these events on American culture, especially in relation to slavery and the abolition of ascent."
      ],
      competencias: [
        "Historical research.",
        "Critical analysis of primary and secondary sources.",
        "Synthesis of information to understand the historical context.",
        "Comparative analysis."
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "THE AMERICAN POLITICAL LANDSCAPE",
      titulo: "UNIT IV: THE AMERICAN POLITICAL LANDSCAPE",
      objetivos: [
        "Examine the causes and consequences of crucial events such as World Wars I and II, the Cold War, the Vietnam War, and sociopolitical developments in the following decades.",
        "Research and analyze changes in American society and culture, including the 1920s, the Great Depression, the Civil Rights Movement, and the 1970s to 1990s.",
        "Analyze the evolution of U.S. foreign policy throughout the 20th century, including the Cold War, the wars in Korea, and Vietnam, and assess the impact of terrorism in the new millennium."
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
