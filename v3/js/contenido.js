/* ============================================================
   202 Agency · CONTENIDO EDITABLE
   Aquí están los textos de las secciones que se generan solas
   (láminas, plano, consultoría, preguntas, muestrario y test).
   El resto de textos está directamente en index.html.

   Reglas para no romper nada:
   - Cambia solo lo que va entre comillas '...'.
   - Si un texto lleva un apóstrofo, escríbelo así: \'
   - No borres comas, corchetes [ ] ni el ; final.
   - <span class="tbd">[...]</span> marca un dato pendiente: sustitúyelo
     por el dato real y quita el <span ...> y el </span>.
   ============================================================ */

/* LÁMINAS DEL PROCESO (sección «Cuatro etapas»): [título, texto, dibujo antiguo sin uso, texto alternativo de la foto]. Las fotos son img/lam1.jpg… y su versión a lápiz img/lam1_s.jpg… */
const sheets=[
 ['Presentación · Catálogo y precios','Llevamos la marca cara a cara al estudio, al showroom y al punto de venta en España y Portugal, con catálogo, tarifas y posicionamiento local.',
  `<rect class="draw" pathLength="1" x="40" y="40" width="320" height="200"/><path class="draw d2" pathLength="1" d="M40 90H360M40 140H360M40 190H360M120 40V240M200 40V240M280 40V240"/><path class="draw d3" pathLength="1" d="M70 210 L130 170 L190 182 L250 120 L320 96"/><circle class="draw d3" pathLength="1" cx="250" cy="120" r="34"/><path class="draw d3" pathLength="1" d="M274 144 L312 182"/>`,'Mesa de análisis con un mapa de España y Portugal, lupa y muestras de material'],
 ['Muestras e información técnica','Sin esperas ni idas y vueltas con fábrica. Entregamos muestras físicas, fichas técnicas, normativa y archivos BIM/CAD para especificar con seguridad.',
  `<circle class="draw" pathLength="1" cx="200" cy="140" r="16"/><path class="draw d2" pathLength="1" d="M200 140 L90 70 M200 140 L320 64 M200 140 L70 200 M200 140 L330 210 M200 140 L200 250"/><circle class="draw d3" pathLength="1" cx="90" cy="70" r="9"/><circle class="draw d3" pathLength="1" cx="320" cy="64" r="9"/><circle class="draw d3" pathLength="1" cx="70" cy="200" r="9"/><circle class="draw d3" pathLength="1" cx="330" cy="210" r="9"/><circle class="draw d3" pathLength="1" cx="200" cy="250" r="9"/><path class="draw d3" pathLength="1" d="M90 70 L70 200 M320 64 L330 210"/>`,'Showroom de interiorismo en un edificio histórico con dos arquitectos y una agente'],
 ['Pedido, facturación y logística','Gestionamos el presupuesto y el pedido, facturamos directamente desde 202 Agency y coordinamos la logística completa hasta el showroom o la obra.',
  `<rect class="draw" pathLength="1" x="40" y="60" width="200" height="170"/><path class="draw d2" pathLength="1" d="M40 120H160V230M160 160H240M100 60V120"/><path class="draw d2" pathLength="1" d="M40 250H240M40 244V256M240 244V256"/><rect class="draw d3" pathLength="1" x="270" y="70" width="90" height="56"/><rect class="draw d3" pathLength="1" x="282" y="136" width="90" height="56"/><rect class="draw d3" pathLength="1" x="264" y="202" width="90" height="40"/>`,'Manos de una arquitecta con una muestra de mármol junto a un alzado de baño'],
 ['Servicio postventa y acompañamiento','Acompañamos al profesional y al showroom desde el inicio hasta el final: soporte técnico en obra, garantías, incidencias y relación a largo plazo.',
  `<path class="draw" pathLength="1" d="M60 250V110L200 40L340 110V250Z"/><path class="draw d2" pathLength="1" d="M60 250H340M170 250V180H230V250M100 130H150V170H100ZM250 130H300V170H250Z"/><path class="draw d3" pathLength="1" d="M30 270H370M30 264V276M370 264V276"/><path class="draw d3" pathLength="1" d="M200 40V20M190 20H210"/>`,'Baño de hotel recién terminado con lavabo de piedra y grifería de latón']
];

/* ESTANCIAS DEL PLANO («La agencia, en planta»): [nombre, servicio, descripción, filas de datos [etiqueta, valor]] */
const rooms=[
 ['Recepción','Marcas y catálogo','Etapa 1: seleccionamos marcas internacionales, adaptamos catálogo y precios para España y Portugal y definimos el plan de entrada.',[['Actividad','Agencia de Comercio integral'],['Territorio','España y Portugal'],['Marca asociada','VALLONE (Alemania)']]],
 ['Showroom','Punto de venta','Etapa 1: presencia activa en showrooms y puntos de venta, visitas a profesionales y presentación de producto en persona.',[['Red','<span class="tbd">[N] agentes en [regiones]</span>'],['Showrooms','<span class="tbd">[showrooms asociados]</span>'],['Visitas','Estudios, promotores y hostelería']]],
 ['Estudio','Prescripción y presupuestos','Etapas 2 y 3: acompañamiento técnico en proyecto, especificación y preparación de presupuestos a medida.',[['Sectores','Residencial, contract y hostelería'],['Formatos','Presentaciones, muestras y presupuestos'],['Objetivo','Especificación y cierre de pedido']]],
 ['Archivo','Muestras e información','Etapa 2: todo lo que el estudio o showroom necesita para decidir sin esperar respuestas desde origen.',[['Material','Muestras físicas, fichas, BIM y CAD'],['Idiomas','ES · EN · PT'],['Normativa','Marcado CE y ensayos exigidos']]],
 ['Gestión','Facturación y logística','Etapa 3: gestionamos el pedido, facturamos directamente desde 202A y coordinamos la logística hasta el cliente o showroom.',[['Facturación','Directa desde 202 Agency'],['Logística','Coordinación de fábrica a destino'],['Consultoría','Modelos A, B y C previos']]],
 ['Taller','Servicio postventa','Etapa 4: seguimiento hasta la entrega, resolución de incidencias y acompañamiento continuo de inicio a final.',[['Respuesta','<span class="tbd">[plazo]</span>'],['Seguimiento','De la especificación a la obra'],['Postventa','Interlocutor local permanente']]]];

/* CONSULTORÍA (desplegables): [letra, título, duración, lista de lo que incluye, entregable] */
const opts=[
 ['A','Análisis de mercado','2–4 semanas',['Competencia y precios de referencia','Canales y perfiles de prescriptor','Potencial por región'],'Informe y recomendación: entrar, esperar o ajustar.'],
 ['B','Estrategia de entrada','4–6 semanas',['Posicionamiento y argumentario','Perfil de socios y distribuidores','Prioridades y presupuesto por región'],'Plan comercial a 12 meses listo para ejecutar.'],
 ['C','Dirección comercial','Desde 6 meses',['Agenda de visitas y presentaciones','Ferias y eventos con estudios','Seguimiento de oportunidades'],'Cartera de proyectos activa e informes mensuales.']];

/* PREGUNTAS FRECUENTES: [pregunta, respuesta] */
const qs=[['¿Qué diferencia a 202 Agency de un agente comercial tradicional?','Un agente tradicional suele presentar el catálogo y derivar el resto a la fábrica. Como Agencia de Comercio, 202A cubre las 4 etapas de inicio a final: presentación y precios, muestras e información técnica, pedido con facturación directa y logística, y servicio postventa en Iberia.'],['¿Quién factura el pedido y gestiona la logística?','Facturamos nosotros directamente desde 202 Agency y coordinamos la logística desde fábrica hasta el showroom o la obra, con un único interlocutor local para el profesional y para la marca.'],['Soy interiorista o showroom: ¿cómo pido muestras o presupuesto?','Escríbenos con la marca y el proyecto. Gestionamos catálogo, fichas técnicas, muestras físicas y presupuesto en <span class="tbd">[plazo]</span>.'],['¿Qué zonas cubrís?','Toda España y Portugal, con presencia comercial en <span class="tbd">[regiones]</span>.']];

/* MUESTRARIO: [archivo de imagen en img/ sin .jpg, nombre, descripción, filas [etiqueta, valor]] */
const mats=[
 ['sw_marmol_gris','Mármol gris','Roca metamórfica de calcita con vetas. Aporta peso visual y luz a encimeras, lavabos y revestimientos.',[['Usos','Encimeras, lavabos, revestimientos'],['Cuidado','Poroso y sensible a ácidos: sellar y limpiar con pH neutro'],['Pide','Ficha de absorción, acabados y formatos disponibles']]],
 ['sw_marmol_negro','Mármol negro','El negro veteado en blanco es un clásico; el Negro Marquina, por ejemplo, se extrae en Bizkaia.',[['Usos','Suelos, encimeras, piezas de baño'],['Cuidado','Muestra las marcas de cal: sellado y mantenimiento'],['Pide','Lote y tonalidad reservados para toda la obra']]],
 ['sw_laton','Latón','Aleación de cobre y zinc. Cálido, se puede cepillar, pulir o proteger con acabados PVD.',[['Usos','Grifería, tiradores, perfiles, iluminación'],['Cuidado','Sin barniz desarrolla pátina natural'],['Pide','Tipo de acabado y garantía frente a la corrosión']]],
 ['sw_cobre','Cobre','Metal rojizo que cambia con el tiempo y la mano. Muy usado en revestimientos y luminarias.',[['Usos','Revestimientos, lámparas, detalles'],['Cuidado','Oscurece y verdea si no se protege'],['Pide','Espesor, tratamiento superficial y muestras envejecidas']]],
 ['sw_nogal','Nogal','Madera dura de veta marcada y tono cálido; uno de los grandes clásicos del mobiliario.',[['Usos','Mobiliario, frentes, revestimientos'],['Cuidado','Cambia de tono con la luz; aceite o barniz'],['Pide','Origen certificado (FSC o PEFC) y acabado']]],
 ['sw_piedra','Piedra caliza','Roca sedimentaria de tonos suaves; da continuidad en suelos y paredes.',[['Usos','Pavimentos, revestimientos, baños'],['Cuidado','Sellar en zonas húmedas'],['Pide','Resbaladicidad del acabado si va en suelo']]],
 ['sw_textil','Lino','Fibra natural de textura visible; aporta calidez a tapicerías y cortinas.',[['Usos','Tapicería, cortinas, paneles'],['Cuidado','Se arruga; mezclas para uso intensivo'],['Pide','Certificado de reacción al fuego para contract']]]];

/* TEST «¿Está tu marca lista?»: [requisito, explicación] */
const checks=[
 ['Marcado CE y Declaración de Prestaciones','Obligatorio para productos de construcción en la UE (Reglamento UE 305/2011).'],
 ['Reacción al fuego (Euroclases)','Clasificación según UNE-EN 13501-1; imprescindible en hoteles y contract.'],
 ['Resbaladicidad para suelos','El Código Técnico (CTE DB-SUA) exige clase 1, 2 o 3 según la zona.'],
 ['Fichas y catálogo en español y portugués','El estudio especifica en su idioma y lo traslada a la constructora.'],
 ['Archivos BIM y CAD descargables','Para incluir el producto directamente en el proyecto.'],
 ['Muestras en menos de una semana','Stock de muestras en la península para no frenar decisiones.'],
 ['Garantía y servicio posventa local','Quién responde en obra si hay una incidencia.']];

/* MENSAJES DEL TEST según la puntuación (0, 1-2, 3-4, 5-6, 7) */
const msgs=['Empieza a marcar y te decimos por dónde empezar.','Hay base, pero falta casi todo lo que pide un prescriptor. Un análisis de mercado (opción A) es el primer paso.','Vas por buen camino. Con una estrategia de entrada (opción B) se cierran los huecos.','Tu marca está casi lista: es momento de hablar de representación.','Lista para especificarse en España y Portugal. Hablemos de representación.'];
