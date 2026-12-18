/* =====================================================================
   INTRO - English 3
   ---------------------------------------------------------------------
   Contenido de esta intro. Edita solo el texto entre comillas "...".
   - Para agregar un elemento a una lista, copia una linea completa
     (con sus comillas y la coma) y cambia el texto.
   - Si un texto lleva comillas dobles dentro, escribelas como \"
   - Guarda el archivo y recarga la pagina para ver el cambio.
   ===================================================================== */
window.CURSO = {

  titulo: "INTRO - English 3",                 // titulo de la pestana del navegador
  nombre: "English 3",           // nombre grande en la portada

  // ========== PANTALLA 1: HOME ==========
  imagenPortada: "assets/img/portada-general.jpg",

  // ---------- Modal "Course Description" (boton WELCOME TO THE COURSE): solo video ----------
  descripcion: {
    titulo: "Course Description",
    // Enlace del video de Vimeo (ej. "https://vimeo.com/123456789"). Si queda "", el modal avisa que el video no esta disponible.
    video: "https://vimeo.com/1235171769"
  },

  // ========== PANTALLA 2: OBJECTIVE & UNITS ==========
  // Si "texto" queda vacio, el objetivo general no se muestra y el menu dice "Units".
  objetivoGeneral: {
    titulo: "General Objective",
    texto: "Upon completion of this course, the students will explore diverse literary and informational texts, enhance their analytical abilities, and refine their written and oral expression"
  },

  // Cada unidad: etiqueta y nombre (boton de la lista), titulo (cabecera del detalle),
  // objetivos especificos y competencias.
  unidades: [
    // ---------- UNIT I ----------
    {
      etiqueta: "UNIT I",
      nombre: "EXPLORING LITERARY LANGUAGE",
      titulo: "UNIT I: EXPLORING LITERARY LANGUAGE",
      objetivos: [
        "To analyze literary texts by identifying the use of figurative language, tone, word meanings in context, and universal themes, in order to understand how authors convey complex ideas and create an emotional or reflective impact on the reader."
      ],
      competencias: [
        "Identifies and analyzes the use of figurative language in various literary texts.",
        "Determines the tone and meaning of words or phrases based on context in literary works.",
        "Interprets universal themes and symbolic messages to construct a critical and in-depth reading."
      ]
    },

    // ---------- UNIT II ----------
    {
      etiqueta: "UNIT II",
      nombre: "VOICES AND PERSPECTIVES IN LITERATURE",
      titulo: "UNIT II: VOICES AND PERSPECTIVES IN LITERATURE",
      objetivos: [
        "Analyze the author's style, the perspectives of characters, and the construction of messages in literary texts, recognizing how narrative devices, structure, and comparisons between authors contribute to the development of meaning and point of view."
      ],
      competencias: [
        "Analyzes the author’s style and its influence on the construction of the literary message.",
        "Interprets the characters’ perspectives to understand the narrative point of view.",
        "Compares discourse and narrative structures to identify literary devices and meanings."
      ]
    },

    // ---------- UNIT III ----------
    {
      etiqueta: "UNIT III",
      nombre: "WRITING TO ANALYZE",
      titulo: "UNIT III: WRITING TO ANALYZE",
      objetivos: [
        "Critically analyze how historical, social, and cultural contexts influence the creation and interpretation of literary texts, developing the ability to identify and reflect on the relationships between literature and its time."
      ],
      competencias: [
        "Critically analyzes literary texts considering their historical, social, and cultural context.",
        "Recognizes the influence of literary movements and historical circumstances on narrative voice, style, and characters.",
        "Compares texts from different periods to identify thematic, ideological, and stylistic variations."
      ]
    },

    // ---------- UNIT IV ----------
    {
      etiqueta: "UNIT IV",
      nombre: "NARRATING AND ARGUING WITH PURPOSE",
      titulo: "UNIT IV: NARRATING AND ARGUING WITH PURPOSE",
      objetivos: [
        "Produce oral and written texts with a clear communicative intention, applying structures typical of narrative, expository, and argumentative discourse, and demonstrating a deep understanding of literature through personal and creative expression."
      ],
      competencias: [
        "Applies narrative, expository, and argumentative structures in oral and written productions with a clear communicative purpose.",
        "Uses elements of literary style to express ideas in a creative, reflective, and coherent way."
      ]
    }
  ]

  // ========== PANTALLA 3: CONTACT ==========
  // Se toma de js/comun.js (igual para todos los cursos).
};
