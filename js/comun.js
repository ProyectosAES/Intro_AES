/* =====================================================================
   DATOS COMUNES A TODOS LOS CURSOS
   ---------------------------------------------------------------------
   Lo que cambies aqui se aplica a las 17 intros a la vez.
   Escribe siempre el texto entre comillas "..." y deja la coma final.
   ===================================================================== */
window.AES_COMUN = {

  // Logo de la pantalla Contact
  logo: "assets/img/logo-aes.png",
  escuela: "American Elite School",

  // Textos del menu superior y de los botones
  menu: {
    home: "Home",
    unidades: "Objective & Units",          // si el curso no tiene objetivo general se usa "unidadesSolo"
    unidadesSolo: "Units",
    contacto: "Contact"
  },
  botonInicio: "LET'S GO",                   // boton rojo de la portada (abre la descripcion)
  etiquetaPortada: "Course Introduction",  // etiqueta sobre el nombre del curso en la portada
  textoSinVideo: "Video coming soon.",       // aviso del modal cuando el curso aun no tiene video
  tituloUnidades: "Units",                   // titulo sobre la lista de unidades

  // Titulos de las dos columnas de cada unidad
  tituloObjetivos: "SPECIFIC OBJECTIVES",
  tituloCompetencias: "COMPETENCES",


  // ---------- Pantalla 3: CONTACT ----------
  contacto: {
    mensaje: "Formamos Futuros Líderes",     // la ultima palabra sale en rojo
    imagenFondo: "assets/img/aes-comunidad.jpg",
    // icono: facebook, instagram, tiktok, web (u otro nombre de Bootstrap Icons, ej. "youtube", "linkedin")
    enlaces: [
      { texto: "Facebook",             icono: "facebook",  url: "https://www.facebook.com/share/1C8aUvomPM/" },
      { texto: "Instagram",            icono: "instagram", url: "https://www.instagram.com/americanelite.school?igsh=MW5jZndxdnk2Y29lNw==" },
      { texto: "TikTok",               icono: "tiktok",    url: "https://www.tiktok.com/@americanelite.school?_t=ZS-8yKcfnhqd0y&_r=1" },
      { texto: "americanelite.school", icono: "web",       url: "https://americanelite.school/" }
    ]
  }
};
