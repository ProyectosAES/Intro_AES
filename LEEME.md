# Intros de cursos – American Elite School

## Estructura
```
intros/
├── <curso>.html          ← página de cada curso (no hace falta editarla)
├── css/styles.css        ← diseño (colores, tamaños)
├── js/
│   ├── app.js            ← arma las pantallas (no hace falta editarlo)
│   ├── comun.js          ← datos iguales para todos: menú, títulos, CONTACT (redes)
│   └── data/<curso>.js   ← CONTENIDO de cada curso  ← aquí se hacen los ajustes
└── assets/img/           ← imágenes
```

## Cómo editar un curso
Abre `js/data/<curso>.js` con un editor de texto (Bloc de notas, VS Code…). Está dividido por pantalla:

| Pantalla | Qué se edita |
|---|---|
| **Home** | `nombre`, `imagenPortada` |
| **Modal Course Description** (botón WELCOME TO THE COURSE) | `descripcion` → `titulo`, `video` (enlace de Vimeo; solo video, sin texto) |
| **Objective & Units** | `objetivoGeneral` → `titulo`, `texto` · `unidades` → `etiqueta`, `nombre`, `titulo`, `objetivos`, `competencias` |
| **Contact** | en `js/comun.js` (se aplica a todos los cursos) |

Reglas:
- Cambia solo el texto entre comillas `"..."`.
- Los elementos de una lista se separan con coma.
- Si un texto lleva comillas dobles dentro, escríbelas como `\"`.
- Si `objetivoGeneral.texto` queda vacío (`""`), esa tarjeta no se muestra y el menú dice "Units".
- Si `video` queda vacío (`""`), el modal muestra el aviso "Video coming soon." (se cambia en `js/comun.js` → `textoSinVideo`).
- En celular y tablet las unidades se muestran en acordeón (cerradas al inicio); en computador, como lista + detalle.
- Para usar una imagen nueva, cópiala en `assets/img/` y escribe su ruta, p. ej. `"assets/img/mi-foto.jpg"`.

Guarda el archivo y recarga la página (F5).
Si la página sale en blanco, casi siempre falta una coma o unas comillas: revisa la última línea que cambiaste.

## Enlaces directos a una pantalla
`us-history.html#units` · `us-history.html#contact`

## Alto automático del iframe en Moodle (celular)
En celular/tablet la intro puede ajustar el alto del iframe a su contenido, para que no haya scroll dentro del iframe.
Para activarlo, un administrador de Moodle pega **una sola vez** el contenido de `moodle/ajuste-iframe.html` en:
**Administración del sitio → Apariencia → HTML adicional → "Antes del cierre de BODY"**.

- Sirve para todos los cursos; no hay que tocar los iframes.
- En computador el iframe conserva el alto que tiene en Moodle.
- Si el script no está, las intros funcionan igual que siempre (con scroll interno).
- El script solo acepta mensajes de `https://proyectosaes.github.io`. Si las intros se publican en otro dominio, cambia `ORIGEN` en ese archivo.
