/* =====================================================================
   APP DE LAS INTROS (no hace falta editar este archivo)
   Lee window.AES_COMUN (js/comun.js) y window.CURSO (js/data/<curso>.js)
   y arma las 3 pantallas: Home (+ modal de descripcion), Objective & Units y Contact.
   ===================================================================== */
(function () {
  'use strict';

  var C = window.AES_COMUN || {};
  var D = window.CURSO;
  var app = document.getElementById('app');
  if (!D || !app) {
    if (app) app.innerHTML = '<p style="padding:2rem;font-family:sans-serif">No se encontraron los datos del curso (js/data/...).</p>';
    return;
  }

  var ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  var ICONOS = { facebook: 'facebook', instagram: 'instagram', tiktok: 'tiktok', web: 'globe2', youtube: 'youtube', linkedin: 'linkedin', x: 'twitter-x', whatsapp: 'whatsapp', email: 'envelope' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function lista(a) { return Array.isArray(a) ? a.filter(function (x) { return x != null && String(x).trim() !== ''; }) : []; }
  function romano(i) { return ROMANOS[i] || String(i + 1); }

  // Convierte un enlace de Vimeo o YouTube en su direccion para insertar
  function videoEmbed(url) {
    if (!url) return null;
    var m = /vimeo\.com\/(?:video\/)?(\d+)/.exec(url);
    if (m) return 'https://player.vimeo.com/video/' + m[1] + '?title=0&byline=0&portrait=0';
    m = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/.exec(url);
    if (m) return 'https://www.youtube.com/embed/' + m[1] + '?rel=0';
    return url;
  }

  function rayos(cls) {
    var l = '';
    for (var i = 0; i <= 12; i++) {
      var a = (i / 12) * Math.PI / 2;
      l += '<line x1="0" y1="0" x2="' + (Math.cos(a) * 300).toFixed(1) + '" y2="' + (Math.sin(a) * 300).toFixed(1) + '" stroke="#9fb6ff" stroke-width="3" stroke-linecap="round"/>';
    }
    return '<svg class="aes-rays ' + cls + '" viewBox="0 0 300 300" aria-hidden="true">' + l + '</svg>';
  }

  // ---------- datos ----------
  var nombre = D.nombre || '';
  var menu = C.menu || {};
  var desc = D.descripcion || {};
  var obj = D.objetivoGeneral || {};
  var hayObjetivo = !!(obj.texto && String(obj.texto).trim());
  var unidades = lista(D.unidades);
  var pag2 = hayObjetivo ? (menu.unidades || 'Objective & Units') : (menu.unidadesSolo || 'Units');
  var contacto = D.contacto || C.contacto || {};
  var video = videoEmbed(desc.video);

  document.title = (D.titulo || nombre) + ' | ' + (C.escuela || '');

  // ---------- menu superior ----------
  var html = '' +
    '<nav class="navbar navbar-expand fixed-top aes-nav">' +
    ' <div class="container">' +
    '  <button class="navbar-toggler border-0 shadow-none ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#aesNav" aria-controls="aesNav" aria-expanded="false" aria-label="Menu"><i class="bi bi-list fs-2 text-aes"></i></button>' +
    '  <div class="collapse navbar-collapse justify-content-center" id="aesNav">' +
    '   <ul class="navbar-nav flex-row gap-1 gap-sm-2">' +
    '    <li class="nav-item"><a class="nav-link" href="#home" data-view="home"><i class="bi bi-house-door"></i>' + esc(menu.home || 'Home') + '</a></li>' +
    '    <li class="nav-item"><a class="nav-link" href="#units" data-view="units"><i class="bi bi-journal-bookmark"></i>' + esc(pag2) + '</a></li>' +
    '    <li class="nav-item"><a class="nav-link" href="#contact" data-view="contact"><i class="bi bi-chat-dots"></i>' + esc(menu.contacto || 'Contact') + '</a></li>' +
    '   </ul>' +
    '  </div>' +
    ' </div>' +
    '</nav>';

  // ---------- 1) Home ----------
  html += '' +
    '<section class="view view-home" id="view-home" aria-label="' + esc(menu.home || 'Home') + '">' +
    rayos('tl') + rayos('br') +
    ' <div class="container position-relative">' +
    '  <div class="row align-items-center g-5">' +
    '   <div class="col-md-6">' +
    '    <span class="aes-kicker"><span class="dot"></span>' + esc(C.etiquetaPortada || 'Course Introduction') + '</span>' +
    '    <h1' + (nombre.length > 13 ? ' class="long"' : '') + '>' + esc(nombre) + '<span class="bar"></span></h1>' +
    '    <div class="d-flex flex-wrap gap-3 mt-4">' +
    '     <button type="button" class="btn btn-aes btn-aes-red pulse" data-bs-toggle="modal" data-bs-target="#descModal"><i class="bi bi-play-fill me-1"></i> ' + esc(C.botonInicio || "LET'S GO") + '</button>' +
    '     <a href="#units" data-view="units" class="btn btn-aes btn-aes-ghost">' + esc(pag2) + ' <i class="bi bi-arrow-right-short ms-1"></i></a>' +
    '    </div>' +
    '   </div>' +
    '   <div class="col-md-6">' +
    (D.imagenPortada ?
    '    <figure class="hero-figure m-0">' +
    '     <img src="' + esc(D.imagenPortada) + '" alt="' + esc(nombre) + '">' +
    '     <figcaption class="tag"><i class="bi bi-mortarboard-fill"></i><span><small>' + esc(C.escuela) + '</small>' + esc(nombre) + '</span></figcaption>' +
    '    </figure>' : '') +
    '   </div>' +
    '  </div>' +
    ' </div>' +
    '</section>';

  // ---------- Modal: descripcion del curso ----------
  // Solo video (Vimeo). Si no hay enlace se muestra un aviso.
  var media = video
    ? '<div class="media-card"><div class="ratio ratio-16x9"><iframe data-src="' + esc(video) + '" title="' + esc(nombre) + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div></div>'
    : '<div class="media-card video-empty"><div class="ratio ratio-16x9"><div class="d-flex flex-column align-items-center justify-content-center text-center p-4">' +
      '<i class="bi bi-camera-video-off"></i><span>' + esc(C.textoSinVideo || 'Video coming soon.') + '</span></div></div></div>';
  html += '' +
    '<div class="modal fade aes-modal" id="descModal" tabindex="-1" aria-labelledby="descModalLabel" aria-hidden="true">' +
    ' <div class="modal-dialog modal-lg modal-dialog-centered">' +
    '  <div class="modal-content">' +
    '   <div class="modal-header">' +
    '    <div><small>' + esc(nombre) + '</small><h2 class="modal-title" id="descModalLabel">' + esc(desc.titulo) + '</h2></div>' +
    '    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
    '   </div>' +
    '   <div class="modal-body">' + media + '</div>' +
    '  </div>' +
    ' </div>' +
    '</div>';

  // ---------- 2) Objetivo general + unidades ----------
  function columna(titulo, items, icono, alt) {
    items = lista(items);
    if (!items.length) return '';
    return '<div class="col-xl-6"><div class="list-card' + (alt ? ' alt-col' : '') + '">' +
      '<h4><i class="bi ' + icono + '" aria-hidden="true"></i>' + esc(titulo) + '</h4>' +
      '<ul>' + items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '</div></div>';
  }

  var botones = unidades.map(function (u, i) {
    return '<button class="unit-btn' + (i === 0 ? ' active' : '') + '" id="unit-' + (i + 1) + '-tab" data-bs-toggle="pill" data-bs-target="#unit-' + (i + 1) + '" title="' + esc(u.nombre) + '" type="button" role="tab" aria-controls="unit-' + (i + 1) + '" aria-selected="' + (i === 0) + '">' +
      '<span class="num">' + romano(i) + '</span>' +
      '<span><span class="lbl">' + esc(u.etiqueta) + '</span><span class="nm">' + esc(u.nombre) + '</span></span>' +
      '<i class="bi bi-chevron-right chev" aria-hidden="true"></i></button>';
  }).join('');

  var paneles = unidades.map(function (u, i) {
    return '<div class="tab-pane fade' + (i === 0 ? ' show active' : '') + '" id="unit-' + (i + 1) + '" role="tabpanel" aria-labelledby="unit-' + (i + 1) + '-tab" tabindex="0">' +
      '<div class="unit-panel">' +
      ' <div class="unit-panel-head d-flex align-items-center gap-3">' +
      '  <span class="badge rounded-pill text-bg-light text-aes fw-bold px-3 py-2">' + romano(i) + '</span>' +
      '  <h3>' + esc(u.titulo || ((u.etiqueta || '') + ': ' + (u.nombre || ''))) + '</h3>' +
      ' </div>' +
      ' <div class="unit-panel-body"><div class="row g-3">' +
      columna(C.tituloObjetivos || 'SPECIFIC OBJECTIVES', u.objetivos, 'bi-bullseye', false) +
      columna(C.tituloCompetencias || 'COMPETENCES', u.competencias, 'bi-award', true) +
      ' </div></div>' +
      '</div></div>';
  }).join('');

  // Celular / tablet: acordeon (todas las unidades cerradas al inicio)
  var acordeon = unidades.map(function (u, i) {
    var id = 'acc-unit-' + (i + 1);
    return '<div class="accordion-item">' +
      '<h3 class="accordion-header">' +
      ' <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#' + id + '" aria-expanded="false" aria-controls="' + id + '">' +
      '  <span class="num">' + romano(i) + '</span>' +
      '  <span><span class="lbl">' + esc(u.etiqueta) + '</span><span class="nm">' + esc(u.nombre) + '</span></span>' +
      ' </button>' +
      '</h3>' +
      '<div id="' + id + '" class="accordion-collapse collapse" data-bs-parent="#unitAccordion">' +
      ' <div class="accordion-body">' +
      '  <p class="acc-title">' + esc(u.titulo || ((u.etiqueta || '') + ': ' + (u.nombre || ''))) + '</p>' +
      '  <div class="row g-3">' +
      columna(C.tituloObjetivos || 'SPECIFIC OBJECTIVES', u.objetivos, 'bi-bullseye', false) +
      columna(C.tituloCompetencias || 'COMPETENCES', u.competencias, 'bi-award', true) +
      '  </div>' +
      ' </div>' +
      '</div>' +
      '</div>';
  }).join('');

  html += '' +
    '<section class="view view-units" id="view-units" aria-label="' + esc(pag2) + '">' +
    ' <div class="container wrap">' +
    '  <div class="row g-4">' +
    '   <div class="col-lg-4"><div class="side">' +
    (hayObjetivo ?
    '    <div class="goal-card">' +
    '     <i class="bi bi-quote quote" aria-hidden="true"></i>' +
    '     <span class="eyebrow">' + esc(nombre) + '</span>' +
    '     <h2><i class="bi bi-flag-fill" aria-hidden="true"></i>' + esc(obj.titulo) + '</h2>' +
    '     <p class="txt">' + esc(obj.texto) + '</p>' +
    '    </div>' :
    '    <span class="eyebrow">' + esc(nombre) + '</span>') +
    '    <h2 class="units-title">' + esc(C.tituloUnidades || 'Units') + '</h2>' +
    '    <div class="unit-list d-none d-lg-flex" role="tablist">' + botones + '</div>' +
    '    <div class="accordion unit-accordion d-lg-none" id="unitAccordion">' + acordeon + '</div>' +
    '   </div></div>' +
    '   <div class="col-lg-8 unit-stage d-none d-lg-block"><div class="tab-content">' + paneles + '</div></div>' +
    '  </div>' +
    ' </div>' +
    '</section>';

  // ---------- 3) Contacto ----------
  var msg = String(contacto.mensaje || '').split(' ');
  var msgHtml = msg.length > 1 ? esc(msg.slice(0, -1).join(' ')) + ' <span>' + esc(msg[msg.length - 1]) + '</span>' : esc(contacto.mensaje);
  var enlaces = (contacto.enlaces || []).map(function (e) {
    var ic = ICONOS[e.icono] || e.icono || 'link-45deg';
    return '<a href="' + esc(e.url) + '" target="_blank" rel="noopener"><i class="bi bi-' + esc(ic) + '" aria-hidden="true"></i><span>' + esc(e.texto) + '</span><i class="bi bi-arrow-up-right go" aria-hidden="true"></i></a>';
  }).join('');

  html += '' +
    '<section class="view view-contact" id="view-contact" aria-label="' + esc(menu.contacto || 'Contact') + '">' +
    (contacto.imagenFondo ? ' <div class="bg" style="background-image:url(\'' + esc(contacto.imagenFondo) + '\')"></div>' : '') +
    ' <div class="shade"></div>' + rayos('br') +
    ' <div class="container position-relative">' +
    '  <div class="row align-items-center g-5">' +
    '   <div class="col-md-6 col-lg-7">' +
    '    <div class="logo-chip mb-4"><img src="' + esc(C.logo) + '" alt="' + esc(C.escuela) + '"></div>' +
    '    <h2>' + msgHtml + '</h2>' +
    '   </div>' +
    '   <div class="col-md-6 col-lg-5"><div class="social-card"><div class="social">' + enlaces + '</div></div></div>' +
    '  </div>' +
    ' </div>' +
    ' <div class="copy">&copy; ' + esc(C.escuela) + ' · ' + esc(D.titulo || nombre) + '</div>' +
    '</section>';

  app.innerHTML = html;

  // ---------- navegacion entre pantallas ----------
  var VISTAS = ['home', 'units', 'contact'];
  var nav = document.getElementById('aesNav');

  function mostrar(v) {
    if (VISTAS.indexOf(v) < 0) v = 'home';
    VISTAS.forEach(function (x) { document.getElementById('view-' + x).classList.toggle('active', x === v); });
    document.querySelectorAll('.aes-nav .nav-link').forEach(function (a) {
      var on = a.getAttribute('data-view') === v;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.getElementById('view-' + v).scrollTop = 0;
    if (nav.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(nav).hide();
  }

  // ---------- alto automatico dentro del iframe de Moodle ----------
  // Solo se activa si la pagina de Moodle tiene el script de moodle/ajuste-iframe.html
  // y responde al saludo. Solo aplica en el diseno de celular/tablet (< 992px);
  // en computador el iframe conserva su alto original.
  var enIframe = window.parent !== window;
  var movil = window.matchMedia('(max-width: 991.98px)');
  var autoAlto = false;
  var ultimoAlto = -1;

  function avisar(datos) { if (enIframe) window.parent.postMessage(datos, '*'); }
  function enviarAlto() {
    if (!autoAlto) return;
    var alto = movil.matches ? Math.ceil(app.getBoundingClientRect().height) : null;
    if (alto === ultimoAlto) return;
    ultimoAlto = alto;
    avisar({ tipo: 'aes-intro-altura', altura: alto });
  }
  // Pide a Moodle que desplace la pagina hasta la posicion y (px desde el inicio de la intro)
  function llevarA(y) {
    if (autoAlto && movil.matches) avisar({ tipo: 'aes-intro-subir', y: Math.max(0, Math.round(y)) });
  }
  function activarAutoAlto() {
    if (autoAlto) return;
    autoAlto = true;
    document.documentElement.classList.add('auto-alto');
    if (window.ResizeObserver) new ResizeObserver(enviarAlto).observe(app);
    window.addEventListener('resize', enviarAlto);
    enviarAlto();
  }
  if (enIframe) {
    window.addEventListener('message', function (e) {
      if (e.source === window.parent && e.data && e.data.tipo === 'aes-intro-ok') activarAutoAlto();
    });
    // saludo (se repite por si Moodle aun no habia cargado su script)
    [0, 1000, 3000].forEach(function (t) {
      setTimeout(function () { if (!autoAlto) avisar({ tipo: 'aes-intro-hola' }); }, t);
    });
  }

  document.querySelectorAll('[data-view]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var v = a.getAttribute('data-view');
      if (location.hash !== '#' + v) history.pushState(null, '', '#' + v);
      mostrar(v);
      llevarA(0);
    });
  });
  window.addEventListener('popstate', function () { mostrar(location.hash.slice(1)); });
  mostrar(location.hash.slice(1));

  // Acordeon: al abrir una unidad, llevar su cabecera a la vista
  document.querySelectorAll('#unitAccordion .accordion-collapse').forEach(function (c) {
    c.addEventListener('shown.bs.collapse', function () {
      var cab = c.previousElementSibling;
      if (autoAlto && movil.matches) llevarA(cab.getBoundingClientRect().top - app.getBoundingClientRect().top - 8);
      else cab.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // El video solo se carga al abrir el modal y se detiene al cerrarlo
  var modal = document.getElementById('descModal');
  var frame = modal.querySelector('iframe[data-src]');
  modal.addEventListener('show.bs.modal', function () { llevarA(0); });
  if (frame) {
    modal.addEventListener('show.bs.modal', function () { frame.src = frame.getAttribute('data-src'); });
    modal.addEventListener('hidden.bs.modal', function () { frame.src = 'about:blank'; });
  }
})();
