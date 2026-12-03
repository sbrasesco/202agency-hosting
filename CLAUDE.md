# 202 Agency Hosting — contexto para el agente

> **Léelo completo antes de tocar nada.** Es el único documento de este proyecto: acá está qué es el
> sitio, cómo está hecho, el estilo, el hosting y las reglas de manejo. Si otro documento dice otra
> cosa, gana este.
>
> Convención: **[C]** = comprobado en los archivos o en el historial de git · **[D]** = deducido ·
> **[Pendiente]** = no está confirmado, se pregunta, no se completa a ojo.

## 1. Qué es el sitio

**202 Agency** **[C]** es una agencia de representación comercial para marcas internacionales de
interiorismo. Conecta marcas seleccionadas con arquitectos, interioristas, showrooms, promotores y
profesionales de la hostelería en **España y Portugal**. Su lema: *"Donde las marcas y los
profesionales se encuentran"*.

Dos lados del mercado **[C]**:
- **Para marcas internacionales:** construcción de presencia en Iberia — representación comercial,
  relaciones estratégicas, agentes regionales y desarrollo de negocio a largo plazo.
- **Para profesionales:** acceso a marcas distintivas, soporte de confianza y producto seleccionado.

**202 Consulting** **[C]** es el brazo de consultoría, independiente de la representación. Tres
modelos, que aparecen tanto en la home como en la página de consulting:
- **MODELO A** — Análisis de Mercado y Estrategia
- **MODELO B** — Estrategia y Desarrollo de Mercado
- **MODELO C** — Ejecución y Dirección Comercial

**Marcas asociadas** **[C]**: VALLONE (baño de diseño) es la primera marca representada en España y
Portugal. La página `our-brands` explica la cadena completa: showroom, equipo comercial y soporte
técnico.

**Persona y contacto** **[C]**: Lorenzo Lozano-León, Fundador y Director Comercial ·
`contact@202agency.com` · España y Portugal. El destino del formulario es `lorenzo@202agency.com`.

**Dominio** **[C]**: `https://202agency.com/` (canonical en el HTML).

> **No confundir con el Plan A202** **[C]**: es otro proyecto del holding — un panel privado con
> contraseña en `pawloniaholdings.com/A202`, sobre un negocio de papel mural. También es "202
> Agency", pero **no es este sitio**. Sus instrucciones están en
> `~/pawlonia-holdings/Websites/pawloniaholdings.com/A202/CLAUDE.md`.

## 2. Dónde vive

- **Ruta actual** **[C]**: `/home/sergio/202A/202agency-hosting/`. Se movió acá el 1-dic-2026 desde
  `/home/sergio/202agency-hosting/` (pedido de Sergio). `202A` es la carpeta de trabajo del proyecto
  202 Agency y queda fuera del repo `pawlonia-holdings`.
- **Git** **[C]**: repo con `origin` en `git@github.com:sbrasesco/202agency-hosting.git`, rama
  `master` sincronizada con `origin/master`. Historial corto: arranca con "Espejo estático del sitio
  202agency.com generado con Airo" y sigue con ajustes de textos ES/EN y de dependencias de GoDaddy.
- **Relación con Pawlonia Holdings** **[D]**: el holding es el dueño del proyecto y sus reglas de
  casa aplican (no inventar, decidir vuelve a Sergio, nada de credenciales en el código, commit y
  push en el mismo momento). Como esta carpeta **no está adentro** de `~/pawlonia-holdings`, este
  archivo es la fuente única y manda acá.

## 3. Cómo está hecho (importante antes de editar)

**No hay código fuente ni build.** **[C]** Es un **espejo estático prerenderizado** de una app React
Router generada con Airo (antes alojada en GoDaddy). Lo que se publica es exactamente lo que está en
el repo: HTML + un bundle JS/CSS con hash + imágenes + un par de archivos PHP.

| Pieza | Qué es |
|---|---|
| `index.html`, `es/`, `en/`, `pt/` | HTML prerenderizado, una página por ruta, con estilos inline. Se edita a mano. |
| `assets/index-BRF1KVHf.js` | Bundle de la app (React + i18next): **textos de los 3 idiomas**, envío del contacto, consentimiento de cookies. Cambió en casi todos los commits de texto. |
| `assets/index-DI8wI5Vj.css` | CSS compilado (Tailwind + tokens). |
| `assets/*.js` (query, radix-ui, CookieBanner) | Chunks del bundle. No tocar sin regenerar. |
| `airo-*.js`, `airo-media.json` | Lógica de Airo (slots de video, orientación del logo) y registro de imágenes. |
| `airo-assets/` | Imágenes del sitio. Varias **no tienen extensión** y son PNG/JPEG reales — no renombrar. |
| `api/contact.php`, `api/config.php` | Endpoint del formulario y configuración SMTP. |
| `.htaccess` | HTTPS, rewrite del formulario, CSP anti scripts externos, caché de dos bundles. |

**Los textos viven en dos lugares** **[C]**: en el HTML prerenderizado **y** en el diccionario
i18next del bundle (`assets/index-BRF1KVHf.js`). Los últimos commits lo confirman: cada cambio de
texto tocó el HTML de ese idioma **y** el bundle. Si editás solo uno, la página se ve bien hasta que
React hidrata y devuelve el texto viejo.

**El idioma no se decide por un selector visible** **[C]**: las páginas solo enlazan su propio
prefijo (`/es`, `/en`, `/pt`). Cada idioma tiene su propia carpeta con las mismas 8 páginas:
`about`, `consulting`, `contact`, `cookie-policy`, `legal-notice`, `our-brands`, `partner-with-us`,
`privacy-policy`.

**La raíz `/` es especial** **[C]**: `index.html` es la home en inglés (canonical `https://202agency.com/`)
pero su HTML prerenderizado **solo trae nav y footer**; no trae el hero. El contenido completo está en
`en/index.html`. No borrar ni reemplazar uno por el otro sin verificar.

**Archivos duplicados** **[C]**: `airo-logo-orientation.js`, `airo-video-slots.js` y `analytics.js`
están tanto en la raíz como en `assets/` y son idénticos. `assets/202` es una copia HTML sin
extensión de una home. No son basura confirmada: preguntar antes de limpiar.

**Formulario** **[C]**: el bundle hace `POST /api/contact` con JSON (`name`, `company`, `email`,
`role`, `message`, `privacy`). `.htaccess` reescribe esa ruta a `api/contact.php`, que envía el mail
por SMTP de Hostinger (puerto 465). `api/config.php` tiene `smtp_pass = 'CAMBIAR_PASSWORD'`:
**la clave no está en el repo** y mientras siga así el formulario no envía. Nunca meter la clave
real en el repo.

## 4. Estilo (para no romper la identidad)

**Voz** **[C]**: sobria, internacional, de larga relación. Frases cortas, confianza, sin hype ni
promesas de horas. En castellano se habla llano. La copy está consolidada en ES/EN/PT: no
reinterpretar, reutilizar la que ya está.

**Tipografía** **[C]**: `Inter` para cuerpo y navegación; `Lora` para titulares. Se cargan desde
Google Fonts en el CSS. La navegación usa ~0.78rem con `letter-spacing: 0.06em`; las etiquetas
pequeñas van en mayúsculas con `letter-spacing: 0.18em`.

**Paleta** **[C]** (tokens HSL de `:root`, equivalente aproximado en hex):

| Token | HSL | Hex aprox. | Uso |
|---|---|---|---|
| `--background` | `38 35% 94%` | `#F5F1EA` | Marfil/fondo |
| `--foreground` | `0 0% 4%` | `#0A0A0A` | Texto |
| `--primary` | `353 66% 17%` | `#480F15` | Borgoña profundo |
| `--secondary` | `23 66% 17%` | `#48250F` | Marrón oscuro |
| `--accent` | `28 24% 49%` | `#9B7B5F` | Tostado, acentos y etiquetas |
| `--muted` / `--border` | `33 19% 81%` | `#D8CFC5` | Bordes y superficies suaves |
| `--surface-consulting-alt` | `33 14% 90%` | `#E9E6E2` | Fondo alterno de consulting |

**Comportamiento visual** **[C]**: mucho espacio en blanco, headers *sticky* con borde inferior,
bloques de dos columnas, tarjetas de consultoría con numeración `A / B / C`, transiciones suaves de
opacidad (0.2s). Imágenes grandes a sangre en los heroes.

**No hacer** **[C/D]**:
- No meter `<script>` de terceros: el CSP de `.htaccess` los bloquea a propósito (el analytics
  viejo de Airo en `img1.wsimg.com` se sacó deliberadamente).
- No cambiar los hashes de los bundles (`index-BRF1KVHf.js`, `index-DI8wI5Vj.css`) a mano: los HTML
  los referencian por nombre.
- No "mejorar" el estilo con otro sistema de diseño; los tokens ya están definidos en el CSS.
- No publicar credenciales ni rutas locales en ningún archivo del repo.

## 5. Hosting y publicación

**Comprobado** **[C]**:
- El sitio está en Hostinger (el SMTP del formulario es `smtp.hostinger.com` y el repo se armó para
  reemplazar la versión de GoDaddy).
- `.htaccess` fuerza HTTPS, sirve `/ruta` como `/ruta/index.html` sin redirección, y setea un CSP
  que solo permite scripts propios.
- Para los dos bundles viejos hay `Cache-Control: no-cache, must-revalidate`.
- **No hay script de deploy en el repo.**

**A confirmar antes de publicar** **[Pendiente]**: la ruta exacta del `public_html` de
`202agency.com` en la cuenta de Hostinger y el método usado (hPanel o SSH). No están documentados
en el repo; **se preguntan, no se inventan**. Tampoco asumir que es la misma cuenta que
`pawloniaholdings.com` sin verificarlo.

**Regla de publicación** **[D, según la casa]**: todo cambio se commitea y se pushea en el mismo
momento; publicar solo después. Si se sube la carpeta completa al hosting, los `.md` quedan
protegidos por la regla `RewriteRule \.md$ - [F,L,NC]` del `.htaccess` — no sacar esa regla.

## 6. Reglas de trabajo

1. Leer este archivo primero. Si falta un dato, **preguntar**; nunca completar a ojo.
2. Cualquier decisión de negocio, texto nuevo o publicación vuelve a Sergio.
3. Cambio de texto = editar **HTML del idioma + bundle JS**, y verificar en los 3 idiomas.
4. Cambio visual = usar los tokens existentes; no meter librerías ni fuentes nuevas sin pedirlo.
5. `git commit` + `git push` juntos, siempre. No dejar commits solo en local.
6. Nada de credenciales, tokens ni rutas locales en el repo. La clave SMTP se configura fuera.
7. No borrar ni renombrar archivos "raros" (`assets/202`, imágenes sin extensión, JS duplicados)
   sin confirmar. El espejo depende de nombres exactos.
8. No tocar `.htaccess` sin entender el CSP: sacar una directiva puede volver a meter los scripts
   externos que se quitaron a propósito.

## 7. Estado / pendientes conocidos

- `smtp_pass` en `api/config.php` sigue siendo placeholder → **formulario sin envío real**.
- Todas las páginas declaran `<html lang="en">`, incluso las de `es/` y `pt/` **[C]**. Es un
  defecto conocido; corregir solo con cuidado y en los 28 archivos HTML.
- La home de la raíz no trae contenido prerenderizado (ver §3).
- No hay documentado un procedimiento de deploy ni una ficha técnica en `pawlonia-holdings/fichas-tecnicas/`.
  Si se hace un relevamiento, este documento es la fuente.

## 8. Checklist rápido antes de empezar

- [ ] ¿Es texto? → identificar idioma, editar HTML y bundle, revisar los 3 idiomas.
- [ ] ¿Es estilo? → usar tokens de `index-DI8wI5Vj.css`, sin scripts externos.
- [ ] ¿Es formulario/hosting? → confirmar ruta y credenciales con Sergio; no adivinar.
- [ ] ¿Terminaste? → `git status`, commit, push, y avisar.
