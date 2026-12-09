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

/* LÁMINAS DEL PROCESO (sección «Un solo interlocutor»): [título, texto, dibujo antiguo sin uso, texto alternativo de la foto, código de etapa, imagen color, imagen boceto opcional]. */
const sheets=[
 ['Presentación','Presentamos la marca y sus colecciones en persona a estudios, showrooms y otros profesionales del interiorismo. Llevamos catálogos, muestras, documentación técnica y tarifas para que puedan valorar qué productos encajan en sus proyectos.',
  '','Catálogo, tarifas y muestras de marcas internacionales presentadas por 202 Agency','1','catalogue2.jpg','catalogue2_s.jpg'],
 ['Del presupuesto a la entrega','Acompañamos al cliente en su idioma y coordinamos con el fabricante el presupuesto, el pedido, la facturación y la logística. Gestionamos el envío de las muestras que requiere cada proyecto y hacemos seguimiento hasta su recepción. Aclaramos con ambas partes las condiciones, los plazos y lo que se espera de cada una, teniendo en cuenta la forma de trabajar de cada mercado.',
  '','Coordinación logística, presupuestos y entrega gestionados por 202 Agency','2','europe.jpg','europe_s.jpg'],
 ['Atención al cliente','Desde el inicio somos el punto de contacto del cliente. Atendemos sus consultas y coordinamos con el fabricante el soporte técnico, las incidencias y la tramitación de garantías.',
  '','Atención al cliente y asesoramiento en showroom de 202 Agency','3','postventa_bn.jpeg','postventa_s.jpg']
];

/* ESTANCIAS DEL PLANO («La agencia, en planta»): [nombre, servicio, descripción, filas de datos [etiqueta, valor]] */
const rooms=[
 ['Recepción','Marcas','Empezamos por conocer la marca, sus colecciones y sus objetivos. A partir de ahí, decidimos juntos dónde tiene sentido crecer y qué apoyo necesita.',[['Actividad','Desarrollo comercial internacional para marcas de interiorismo']]],
 ['Showroom','Red comercial','Presentamos cada marca a showrooms y socios comerciales que encajan con sus colecciones y su posicionamiento. Acompañamos las primeras conversaciones y damos continuidad a las relaciones que pueden abrir oportunidades en el mercado.',[['Red','Agentes, distribuidores y socios comerciales según la marca y el mercado.'],['Showrooms','Presentación de colecciones y apertura de puntos de venta.'],['Visitas','Reuniones con estudios, promotores y equipos de proyecto.']]],
 ['Estudio','Prescripción','Acompañamos a arquitectos e interioristas en la elección de materiales y productos para sus proyectos. Presentamos las colecciones, explicamos sus aplicaciones y resolvemos dudas durante la selección y la especificación.',[['Sectores','Residencial y contract'],['Formatos','Presentaciones en estudio, visitas y muestras para proyectos.'],['Objetivo','Ayudar al estudio a especificar el producto, el acabado y el formato adecuados para cada proyecto.']]],
 ['Archivo','Documentación','',[['Idiomas','Inglés como idioma común.']]],
 ['Despacho','Dirección comercial','',[['Duración','Ajustada a las necesidades de la marca y del proyecto, según la forma de colaboración acordada.'],['Entregable','Según el encargo, un diagnóstico con recomendaciones, un plan de desarrollo con los primeros contactos o una cartera de oportunidades actualizada e informes mensuales de seguimiento.']]],
 ['Taller','Pedidos y posventa','Presupuestos, pedidos, incidencias y soporte técnico hasta la entrega.',[['Respuesta','Primera respuesta personal en un máximo de una hora laborable.']]]];

/* FORMAS DE COLABORAR (desplegables A, B, C) */
const opts=[
 {
  key:'A',
  title:'Análisis de Mercado y Estrategia',
  tag:'De 6 a 8 semanas',
  intro:'Priorizamos mercados, evaluamos el posicionamiento y recomendamos cómo entrar.',
  left:[
   {title:'Áreas de análisis',items:[
    'Potencial del mercado, oportunidades, riesgos y barreras comerciales.',
    'Competencia, principales operadores y canales de distribución.',
    'Posicionamiento de la marca y posibles vías de entrada.',
    'Materiales de apoyo a la venta. Revisamos los catálogos digitales e impresos, los muestrarios para presentaciones y las muestras para proyectos. Valoramos si responden a lo que necesitan los profesionales del mercado y del canal elegido.'
   ]}
  ],
  deliverable:{title:'Entregable',paras:[
   'Un diagnóstico comercial con una recomendación sobre si conviene entrar, ajustar el planteamiento o esperar. Si recomendamos avanzar, el plan de entrada concreta qué mercado priorizar, por qué canal empezar y cuáles serían los primeros pasos.',
   'El diagnóstico indica qué materiales están listos para utilizarse, cuáles conviene adaptar y cuáles hay que preparar primero.'
  ]},
  duration:{title:'Duración orientativa',paras:['De 6 a 8 semanas.']},
  cta:'Empezar por aquí'
 },
 {
  key:'B',
  title:'Desarrollo de Mercado',
  tag:'De 8 a 12 semanas',
  intro:'Damos los primeros pasos en el mercado elegido. Presentamos la marca a las cuentas prioritarias y ajustamos el enfoque comercial según la respuesta que recibimos.',
  left:[
   {title:'Áreas de trabajo',items:[
    'Selección de canales y cuentas prioritarias y preparación del argumentario comercial.',
    'Primeras presentaciones a estudios, showrooms, distribuidores y otros socios relevantes, con los catálogos y las muestras adecuados para cada interlocutor.',
    'Seguimiento de las conversaciones y valoración de las oportunidades identificadas.'
   ]}
  ],
  deliverable:{title:'Entregable',paras:[
   'Un plan comercial con cuentas y canales prioritarios, acompañado de un registro de las cuentas contactadas, las respuestas recibidas, las oportunidades identificadas y los próximos pasos.'
  ]},
  duration:{title:'Duración orientativa',paras:['De 8 a 12 semanas para el primer ciclo de contactos y seguimiento.']},
  cta:'Empezar por aquí'
 },
 {
  key:'C',
  title:'Ejecución y Dirección Comercial',
  tag:'Mínimo 12 meses',
  intro:'Asumimos la dirección y la ejecución del plan comercial acordado con la marca. Revisamos los avances y ajustamos las prioridades según la respuesta del mercado.',
  left:[
   {title:'Áreas de trabajo',items:[
    'Prospección, visitas y presentaciones a las cuentas prioritarias.',
    'Selección de dónde conviene que la marca esté presente, ante quién y con qué objetivo comercial.',
    'Coordinación de socios comerciales y seguimiento de proyectos y oportunidades, incluida la negociación y el apoyo al cierre según el alcance acordado.'
   ]},
   {title:'Qué acordamos con la marca',items:[
    'Qué responsabilidades asume 202 Agency y qué decisiones puede tomar.',
    'Qué objetivos comerciales se persiguen y con qué indicadores se medirán.',
    'Qué honorarios, inversión en acciones comerciales y recursos requiere el trabajo, y qué aporta cada parte.',
    'Qué información recibirá la marca para evaluar los avances.',
    'Cuánto durará la colaboración y en qué momentos se revisará el plan.'
   ]}
  ],
  deliverable:{title:'Entregable',items:[
   'Una cartera de oportunidades actualizada.',
   'Un informe mensual con el trabajo realizado, el avance respecto a los objetivos, las decisiones pendientes y los próximos pasos. Con herramientas digitales, seguimos de forma continua la respuesta del mercado y ajustamos el plan comercial. El informe recoge qué cambios hemos hecho y por qué.'
  ]},
  duration:{title:'Duración de la colaboración',paras:[
   'La colaboración se establece por un mínimo de 12 meses, con objetivos y fechas de revisión acordados desde el inicio. Ese periodo permite dar continuidad al desarrollo del mercado, acompañar las oportunidades a lo largo del ciclo de venta y valorar juntos los avances.',
   'Si el encargo incluye el análisis y la apertura de mercado, ese trabajo forma parte del periodo contratado.'
  ]},
  cta:'Empezar por aquí'
 }
];

/* PREGUNTAS FRECUENTES: [pregunta, respuesta] */
const qs=[['¿Qué hace un agente de representación de marcas de interiorismo?','Vende y da soporte a una marca extranjera en un mercado local: busca prescriptores y distribuidores, presenta el producto y acompaña cada proyecto hasta la obra.'],['¿Cómo trabaja 202 Agency con las marcas?','<span class="tbd">[Modelo real: comisión sobre ventas, cuota mensual o mixto, y duración mínima del acuerdo.]</span>'],['Soy interiorista: ¿cómo pido muestras o un catálogo?','Escríbenos con la marca y el proyecto. Enviamos catálogo, ficha técnica y muestras en <span class="tbd">[plazo]</span>.'],['¿Qué zonas cubrís?','Nuestro mercado es el mundo, con foco principal en España, Reino Unido, Italia, Portugal, Emiratos Árabes, EE. UU., Argentina y Brasil.']];

/* MUESTRARIO: [archivo de imagen en img/ sin .jpg, nombre, descripción, filas [etiqueta, valor]] */
const mats=[
 ['sw_cobre','Cobre','Metal rojizo que cambia con el tiempo y la mano. Muy usado en revestimientos y luminarias.',[['Usos','Revestimientos, lámparas, detalles'],['Cuidado','Oscurece y verdea si no se protege'],['Pide','Espesor, tratamiento superficial y muestras envejecidas']]],
 ['sw_laton','Latón','Aleación de cobre y zinc. Cálido, se puede cepillar, pulir o proteger con acabados PVD.',[['Usos','Grifería, tiradores, perfiles, iluminación'],['Cuidado','Sin barniz desarrolla pátina natural'],['Pide','Tipo de acabado y garantía frente a la corrosión']]],
 ['sw_textil','Lino','Fibra natural de textura visible; aporta calidez a tapicerías y cortinas.',[['Usos','Tapicería, cortinas, paneles'],['Cuidado','Se arruga; mezclas para uso intensivo'],['Pide','Certificado de reacción al fuego para contract']]],
 ['sw_marmol_gris','Mármol gris','Roca metamórfica de calcita con vetas. Aporta peso visual y luz a encimeras, lavabos y revestimientos.',[['Usos','Encimeras, lavabos, revestimientos'],['Cuidado','Poroso y sensible a ácidos: sellar y limpiar con pH neutro'],['Pide','Ficha de absorción, acabados y formatos disponibles']]],
 ['sw_marmol_negro','Mármol negro','El negro veteado en blanco es un clásico; el Negro Marquina, por ejemplo, se extrae en Bizkaia.',[['Usos','Suelos, encimeras, piezas de baño'],['Cuidado','Muestra las marcas de cal: sellado y mantenimiento'],['Pide','Lote y tonalidad reservados para toda la obra']]],
 ['sw_nogal','Nogal','Madera dura de veta marcada y tono cálido; uno de los grandes clásicos del mobiliario.',[['Usos','Mobiliario, frentes, revestimientos'],['Cuidado','Cambia de tono con la luz; aceite o barniz'],['Pide','Origen certificado (FSC o PEFC) y acabado']]],
 ['sw_piedra','Piedra caliza','Roca sedimentaria de tonos suaves; da continuidad en suelos y paredes.',[['Usos','Pavimentos, revestimientos, baños'],['Cuidado','Sellar en zonas húmedas'],['Pide','Resbaladicidad del acabado si va en suelo']]]];

/* CATÁLOGO VALLONE (marcas.html — 7 categorías oficiales de catálogos, orden alfabético): [imagen sin extensión en img/, categoría, descripción, filas [etiqueta, valor], descargables [[título, archivo PDF en docs/vallone/]]] */
const valloneCats=[
 ['val_general','General','Catálogo general de VALLONE y edición VALLONE® Atelier: bañeras exentas en VELVET STONE®, consolas, espejos, accesorios y colecciones completas.',[['Incluye','Bañeras, consolas, espejos, accesorios y gama completa'],['Para proyecto','Lookbook PDF, fichas técnicas, archivos BIM/CAD y muestras']],[['Lookbook general','VALLONE_LOOKBOOK_EN.pdf'],['VALLONE® Atelier','KATALOG-ATELIER-WEB.pdf']]],
 ['val_taps','Grifería','Grifería arquitectónica y sistemas de ducha de precisión en acero inoxidable cepillado y acabados mate coordinados.',[['Colecciones','Como (acero cepillado) · Noya (negro/blanco mate) · Marea (wellness)'],['Para proyecto','Lookbooks PDF, esquemas de empotramiento y muestras']],[['Como Lookbook','VALLONE-LOOKBOOK-COMO.pdf'],['Marea Lookbook','VALLONE_LOOKBOOK_MAREA_EN.pdf'],['Noya Lookbook','VALLONE_LOOKBOOK_NOYA.pdf']]],
 ['val_toilets','Inodoros','Líneas sanitarias de inodoros suspendidos y bidés en cerámica mate con tecnología sin brida y fijaciones ocultas.',[['Colecciones','Vao · Quad'],['Para proyecto','Lookbook PDF, plantillas de instalación y fichas técnicas']],[['WC Lookbook','VALLONE_LOOKBOOK_WC.pdf']]],
 ['val_sinks','Lavabos','Lavabos escultóricos en mármol, acero inoxidable y VELVET STONE® en versiones suspendidas, sobre encimera, exentas y de cortesía.',[['Colecciones','Apua (mármol) · Tune (acero) · Ovaso · VELVET STONE®'],['Para proyecto','Lookbook PDF, válvulas coordinadas y archivos BIM/CAD']],[['Apua Lookbook','VALLONE_APUA_LOOKBOOK_EN.pdf']]],
 ['val_custom_sinks','Lavabos a medida','Lavabos fabricados a medida para adaptarse a cada proyecto en una amplia selección de materiales arquitectónicos.',[['Colecciones','Litho · Nano · Murale · Qoro · Onda · Exalt'],['Para proyecto','Lookbooks PDF, configuraciones a medida y fichas CAD/BIM']],[['Made-to-measure Washbasin','VALLONE_LOOKBOOK_MASSWASCHTISCHE.pdf'],['Litho Lookbook','VALLONE_LOOKBOOK_LITHO.pdf']]],
 ['val_furniture','Muebles de baño','Sistemas modulares de mobiliario de baño concebidos para dialogar con la arquitectura del espacio y los lavabos VALLONE.',[['Colecciones','Auré · Exalt · Lax · Tremezzo · Tiore'],['Para proyecto','Lookbooks PDF, carta de acabados y presupuestos']],[['Auré Lookbook','VALLONE_LOOKBOOK_AURE.pdf'],['Exalt Lookbook','VALLONE_LOOBOOK_EXALT.pdf'],['Lax Lookbook','VALLONE_LOOKBOOK_LAX.pdf'],['Tremezzo Lookbook','VALLONE_LOOKBOOK_TREMEZZO.pdf']]],
 ['val_showertrays','Platos de ducha','Platos de ducha extraplanos en material mineral continuo, antideslizantes y configurables a ras de suelo.',[['Colecciones','Riale · Riale Loft'],['Para proyecto','Lookbook PDF, corte a medida y fichas técnicas']],[['Riale Lookbook','VALLONE_LOOKBOOK_RIALE.pdf']]]
];

/* TEMAS «Antes de entrar en un nuevo mercado»: [tema, explicación] */
const checks=[
 ['Elegir el mercado y los primeros clientes','Priorizar un mercado y decidir a qué estudios, showrooms o socios dirigirte ayuda a concentrar la inversión comercial.'],
 ['Definir qué ofrecer y en qué condiciones','Revisar las colecciones, el posicionamiento frente a la competencia y las tarifas permite ajustar la propuesta al mercado.'],
 ['Revisar los requisitos y la documentación técnica','Preparar las fichas y la documentación que corresponde al producto y al mercado facilita que el profesional lo especifique.'],
 ['Adaptar los catálogos y materiales de venta','Un catálogo en el idioma del cliente facilita la presentación. Los archivos BIM y CAD, cuando el proyecto los requiere, ayudan al estudio a incorporar el producto a sus planos.'],
 ['Planificar los muestrarios y las muestras para proyectos','Prever qué llevar a cada presentación y cómo enviar las muestras ayuda al cliente a valorar los acabados a tiempo.'],
 ['Organizar el proceso del presupuesto a la entrega','Acordar quién prepara el presupuesto, gestiona el pedido, factura y coordina la entrega ayuda a cumplir los plazos del proyecto.'],
 ['Prever el apoyo técnico y la posventa','Definir quién responde en el idioma del cliente y cómo se gestionan las consultas, las incidencias y las garantías da confianza desde el primer contacto.']];
