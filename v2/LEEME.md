# 202 Agency · Propuesta de nueva home

Prototipo navegable de la home de 202agency.com, preparado como especificación de diseño, textos e interacciones para su implementación.

## Cómo verlo

1. Descomprime la carpeta.
2. Abre `index.html` en Chrome, Edge o Safari (doble clic). Funciona sin servidor; necesita internet solo para las fuentes de Google (Lora e Inter).
3. Recomendado verlo en ordenador y bajar despacio. También está adaptado a móvil.

## Qué contiene

| Archivo | Uso |
|---|---|
| `index.html` | Toda la página: HTML, CSS y JavaScript en un solo archivo, sin librerías externas |
| `hero.jpg`, `hero_sketch.jpg` | Portada: fotograma del vídeo actual de 202 Agency y su versión a lápiz |
| `materiales.jpg`, `plano.jpg` | Fotos actuales de la web (sección marcas / profesionales) |
| `final.mp4`, `final.webm`, `final_poster.jpg` | Película de 17 s con capítulos (Boceto, Plano, Materia, Obra) |
| `lam1.jpg` … `lam4.jpg` y `lam1_s.jpg` … `lam4_s.jpg` | Imágenes de las cuatro láminas del proceso y su versión a lápiz |
| `sw_*.jpg` | Siete muestras de material del muestrario |

## Secciones (de arriba abajo)

1. Portada «Del boceto a la obra» (el boceto se convierte en el interior; el cursor revela el dibujo)
2. Recorrido fijado plano → showroom → obra
3. Marcas / profesionales (mitades que se expanden)
4. Película que se expande con el scroll
5. Cuatro láminas del proceso (scroll horizontal)
6. La agencia, en planta (plano interactivo de seis estancias)
7. VALLONE (nombre en movimiento y lámina técnica que se dibuja con el scroll)
8. Muestrario de materiales
9. Test «¿Está tu marca lista para España y Portugal?»
10. 202 Consulting (desplegables)
11. Fundador y preguntas frecuentes
12. Contacto (hoja de proyecto por perfil) y pie

## Identidad

- Tipografías: Lora (titulares) e Inter (texto), las de la marca actual.
- Colores: crema `#F5F1EA`, burdeos `#480F15`, arena `#E3C9A8`, noche `#1A080A`, tinta `#241B18`.
- Curvas de animación: `cubic-bezier(.23,1,.32,1)` (salida) y `cubic-bezier(.77,0,.175,1)` (transiciones).

## Antes de publicar (importante)

1. **Contenido en el HTML.** Las láminas, las estancias del plano, el muestrario, el test, la consultoría y la FAQ se generan con JavaScript a partir de arrays al final del archivo. En producción ese texto debe estar en el HTML servido, para que Google y los buscadores con IA lo lean.
2. **Datos pendientes.** Todo lo que aparece entre corchetes `[ ]` o subrayado lo tiene que aportar 202 Agency: cifras, fundador, año, sede, plazos, teléfono, razón social y CIF.
3. **Formulario.** Es una maqueta: no envía nada. Hay que conectarlo (correo, CRM o formulario de la plataforma).
4. **Imágenes generadas con IA.** Las cuatro láminas y dos planos de la película se generaron con Magnific (plan de pago). Se pueden usar, pero conviene sustituirlas poco a poco por fotografía real de proyectos, showroom y producto.
5. **VALLONE.** La lámina técnica es un dibujo ilustrativo, no una ficha oficial. Confirmar con la marca el uso del nombre, el país y el tipo de acuerdo, y sustituir por su logo y fotos oficiales.
6. **Rendimiento.** Pasar imágenes a WebP o AVIF, precargar la imagen de portada, cargar el vídeo solo al acercarse y mantener el respeto a `prefers-reduced-motion` (ya incluido).
7. **SEO técnico.** Redirección 301 a un solo dominio, robots.txt, sitemap.xml, schema y llms.txt: el código está en el informe de auditoría v2.
8. **Idiomas.** Traducir a inglés y portugués manteniendo hreflang.

## Plataformas recomendadas

- **Webflow o Framer:** si 202 Agency quiere editar textos y blog sin depender de nadie.
- **Astro o Next.js (con Claude Code):** si prima el rendimiento y el coste de alojamiento.

En cualquier caso, este archivo es la referencia exacta de diseño, textos e interacciones.
