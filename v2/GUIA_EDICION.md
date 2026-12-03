# Guía de edición · web de 202 Agency

Esta carpeta es la web completa y editable. No necesita programas especiales ni instalar nada: son archivos de texto que se abren con cualquier editor.

---

## 1. Antes de empezar

1. **Descomprime el ZIP** (clic derecho → «Extraer todo»). No trabajes dentro del ZIP: si abres la web desde dentro, no se ven las imágenes ni el vídeo.
2. **Instala un editor de código gratuito:** [Visual Studio Code](https://code.visualstudio.com). Abre la carpeta entera con «Archivo → Abrir carpeta».
3. **Para ver la web,** haz doble clic en `index.html`. Después de cada cambio, guarda (Ctrl+S) y recarga el navegador (F5).

Consejo: antes de tocar nada, guarda una copia de la carpeta. Si algo se rompe, vuelves a ella.

---

## 2. Qué hay en cada carpeta

| Archivo o carpeta | Qué contiene | ¿Se edita? |
|---|---|---|
| `index.html` | La estructura y la mayoría de los textos (portada, recorrido, marcas, VALLONE, contacto, pie…) | Sí, textos |
| `js/contenido.js` | Textos de las secciones que se generan solas: láminas, plano, consultoría, preguntas, muestrario y test | Sí, textos |
| `css/estilos.css` | Colores, tipografías, tamaños y animaciones | Solo colores y tipografías |
| `js/app.js` | El funcionamiento: animaciones, scroll, plano, test, formulario | No hace falta |
| `img/` | Todas las imágenes | Sí, sustituyéndolas |
| `video/` | La película (MP4 y WebM) | Sí, sustituyéndola |

---

## 3. Cambiar textos

### Textos de `index.html`

Cada sección empieza con un comentario que la identifica, por ejemplo:

```html
<!-- 5 · VALLONE -->
```

Busca el texto que quieres cambiar con Ctrl+F y sustitúyelo **solo entre las etiquetas**, sin tocar lo que va entre `< >`:

```html
<h2 class="serif">Cuatro láminas,<br>un interlocutor.</h2>
                  ↑ esto se cambia ↑
```

`<br>` es un salto de línea y `<em>…</em>` pone el texto en cursiva.

### Textos de `js/contenido.js`

Están organizados por sección, con un comentario que explica cada bloque. Cambia **solo lo que va entre comillas simples** `'…'`:

```js
['¿Qué zonas cubrís?','Toda España y Portugal, con agentes en Andalucía, Madrid y Lisboa.'],
```

Reglas para no romperlo:
- No borres comas, corchetes `[ ]` ni el `;` del final.
- Si el texto lleva un apóstrofo, escríbelo así: `\'`
- Para añadir una pregunta, copia una línea entera, pégala debajo y cambia el texto.

### Datos pendientes

Todo lo que está entre corchetes, como `[año]`, `[plazo]` o `[Nombre y apellidos]`, es un dato que falta. En `contenido.js` suele ir dentro de `<span class="tbd">…</span>`, que lo subraya. Sustituye el corchete por el dato real y borra también el `<span class="tbd">` y su `</span>`:

```
Antes:   ['Respuesta','<span class="tbd">[plazo]</span>']
Después: ['Respuesta','48 horas laborables']
```

Lista de datos pendientes: año de fundación, sede, red de agentes y regiones, showrooms, plazo de respuesta y de muestras, idiomas, modelo de trabajo con marcas, nombre, foto, frase y LinkedIn del fundador/a, teléfono, razón social y CIF.

---

## 4. Cambiar imágenes y vídeo

La forma más fácil: **sustituye el archivo por otro con el mismo nombre** dentro de `img/` o `video/`. La web lo usará automáticamente.

| Imagen | Dónde sale | Tamaño recomendado |
|---|---|---|
| `hero.jpg` y `hero_sketch.jpg` | Portada (interior acabado y su versión a lápiz) | 1600 × 1600 px |
| `materiales.jpg`, `plano.jpg` | Marcas / profesionales | 1600 × 1000 px |
| `lam1.jpg` … `lam4.jpg` | Las cuatro láminas del proceso | 1600 × 1200 px |
| `lam1_s.jpg` … `lam4_s.jpg` | Versión a lápiz de cada lámina | Igual que su foto |
| `sw_*.jpg` | Muestras del muestrario | 600 × 600 px |
| `final_poster.jpg` | Imagen que se ve antes de que cargue el vídeo | 1280 × 720 px |

- Guarda las fotos en JPG con calidad 80 % y que no pasen de 400 KB.
- La versión «a lápiz» se puede hacer con cualquier filtro de boceto. Si no la tienes, copia la foto normal con el nombre `_s.jpg`: perderás solo el efecto de dibujo.
- **Vídeo:** sustituye `video/final.mp4` (y `final.webm`, o bórralo y quita su línea `<source … webm>` en `index.html`). Recomendado: 1280 × 720 px, menos de 20 segundos y menos de 3 MB.

Importante: las cuatro imágenes de las láminas y dos planos de la película se generaron con IA. Lo ideal es ir sustituyéndolas por fotos reales de proyectos, showroom y producto.

---

## 5. Cambiar colores y tipografías

Abre `css/estilos.css`. Al principio está el bloque `:root` con los colores de marca:

```css
--bg:#F5F1EA;    /* crema, fondo general */
--ink:#241B18;   /* texto */
--wine:#480F15;  /* burdeos de marca */
--night:#1A080A; /* fondos oscuros */
--sand:#E3C9A8;  /* arena, acentos sobre fondo oscuro */
```

Cambia el código de color y se aplica en toda la web.

Las tipografías son **Lora** (titulares) e **Inter** (texto), de Google Fonts. Para cambiarlas hay que modificar la línea `fonts.googleapis.com` de `index.html` y los nombres `Lora` e `Inter` en `estilos.css`.

---

## 6. Formulario de contacto

Ahora mismo el formulario es una maqueta: comprueba los datos pero no envía nada. Para conectarlo:

**Si la web se publica en Netlify (recomendado, gratis):**
1. En `index.html`, busca `<form class="sheetform rv" id="form" name="contacto" method="POST" novalidate>`.
2. Añade `data-netlify="true"` dentro de la etiqueta:
   `<form class="sheetform rv" id="form" name="contacto" method="POST" data-netlify="true" novalidate>`
3. Publica. Los mensajes llegan al panel de Netlify, que puede reenviarlos por email a contact@202agency.com.

**Con Formspree (en cualquier alojamiento):** crea un formulario en formspree.io y añade `action="https://formspree.io/f/TU-CODIGO"` en la misma etiqueta `<form>`.

En ambos casos la web envía nombre, marca o estudio, email, mensaje y el perfil elegido (marca o profesional).

---

## 7. Publicar la web

**Opción rápida para enseñarla (gratis, 2 minutos):**
1. Entra en [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrastra la carpeta completa.
3. Netlify te da un enlace para compartir. Para cambios, vuelve a arrastrar la carpeta.

**Para la web definitiva en 202agency.com:** conecta el dominio en Netlify o Vercel, o pásale esta carpeta a quien gestione el hosting. Antes de publicar, revisa el apartado 8.

Si siguen con su constructor actual (GoDaddy Airo u otro), esta carpeta no se puede importar tal cual: sirve como referencia exacta para reconstruirla allí, aunque muchas animaciones no serán posibles.

---

## 8. Antes de publicar en el dominio real

1. **SEO:** redirección 301 a un solo dominio, robots.txt, sitemap.xml, datos estructurados y llms.txt. El código está en el informe de auditoría v2.
2. **Textos dentro del HTML:** las secciones de `contenido.js` se generan con JavaScript. Google las lee, pero algunos buscadores con IA no. Para la versión final, quien la implemente debería pasar esos textos al HTML (con Claude Code es una petición de un minuto: ver apartado 9).
3. **VALLONE:** confirmar con la marca el uso del nombre, el país y el tipo de acuerdo, y usar su logo y fotos oficiales. La lámina técnica es un dibujo ilustrativo.
4. **Idiomas:** traducir a inglés y portugués.
5. **Formulario conectado** (apartado 6) y **aviso legal, privacidad y cookies** enlazados en el pie.

---

## 9. Editarla con IA (Claude Code o similar)

La forma más rápida de hacer cambios grandes es abrir esta carpeta con Claude Code y pedirlo en lenguaje normal. Ejemplos:

- «Cambia el teléfono por 600 000 000 y el plazo de respuesta por 24 horas en toda la web.»
- «Añade una quinta pregunta frecuente sobre los plazos de entrega.»
- «Sustituye las láminas por las fotos de la carpeta fotos-nuevas y genera su versión a lápiz.»
- «Pasa todos los textos de js/contenido.js al HTML para que se lean sin JavaScript.»
- «Crea la página del blog Diario 202A con el mismo diseño y los dos primeros artículos.»
- «Traduce la web al inglés y al portugués en /en y /pt.»

---

## 10. Si algo se rompe

- **No se ven imágenes:** comprueba que has descomprimido el ZIP, que la imagen está en `img/` y que el nombre es exactamente igual (mayúsculas incluidas).
- **Desaparece una sección entera:** casi siempre falta una coma, comilla o corchete en `js/contenido.js`. Deshaz el último cambio (Ctrl+Z) y guarda.
- **Algo se ve descolocado:** revisa que no hayas borrado una etiqueta `< >` en `index.html`.
- **En último caso:** vuelve a la copia que guardaste antes de empezar.
