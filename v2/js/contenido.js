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
 ['Presentación','Presentamos tu marca y sus colecciones en persona a estudios, showrooms y otros profesionales del interiorismo. Llevamos catálogos, muestras, documentación técnica y tarifas para que puedan valorar qué productos encajan en cada proyecto.',
  '','Catálogo, tarifas y muestras de marcas internacionales presentadas por 202 Agency','1','catalogue2.jpg','catalogue2_s.jpg'],
 ['Del presupuesto a la entrega','Atendemos al cliente en su idioma y coordinamos con el fabricante el presupuesto, el pedido, la facturación y la logística. Gestionamos las muestras que requiere el proyecto y comprobamos que lleguen a su destino. Aclaramos con ambas partes las condiciones, los plazos y las responsabilidades según la forma de trabajar de cada mercado.',
  '','Coordinación logística, presupuestos y entrega gestionados por 202 Agency','2','europe.jpg','europe_s.jpg'],
 ['Atención al cliente','Después de la entrega seguimos siendo el interlocutor del cliente. Respondemos a sus consultas y coordinamos con el fabricante la asistencia técnica, la resolución de incidencias y la gestión de garantías.',
  '','Atención al cliente y asesoramiento en showroom de 202 Agency','3','postventa_bn.jpeg','postventa_s.jpg']
];

/* ESTANCIAS DEL PLANO («La agencia, en planta»): [nombre, servicio, descripción, filas de datos [etiqueta, valor]] */
const rooms=[
 ['Recepción','Marcas','Primero conocemos tu marca, tus colecciones y tus objetivos. Juntos decidimos en qué mercados tiene sentido crecer y qué apoyo necesitas para dar el siguiente paso.',[['Actividad','Desarrollo comercial internacional para marcas de interiorismo']]],
 ['Showroom','Red comercial','Presentamos tu marca a showrooms y socios comerciales que encajan con tus colecciones y tu posicionamiento. Facilitamos los primeros contactos y desarrollamos esas relaciones para que puedan dar lugar a nuevas oportunidades comerciales.',[['Red','Agentes, distribuidores y otros socios comerciales elegidos en función de la marca y del mercado.'],['Showrooms','Presentación de colecciones y apertura de nuevos puntos de venta.'],['Visitas','Reuniones con estudios, promotores y equipos de proyecto.']]],
 ['Estudio','Prescripción','Ayudamos a arquitectos e interioristas a elegir materiales y productos para sus proyectos. Presentamos las colecciones, explicamos dónde y cómo se pueden utilizar y resolvemos las dudas que surjan al seleccionarlos y especificarlos.',[['Sectores','Residencial y contract'],['Formatos','Presentaciones en el estudio, visitas y muestras para proyectos.'],['Objetivo','Ayudar al estudio a especificar el producto, el acabado y el formato que mejor respondan a las necesidades del proyecto.']]],
 ['Archivo','Documentación','',[['Idiomas','El inglés es nuestro idioma común.']]],
 ['Despacho','Dirección comercial','',[['Duración','Acordamos la duración según las necesidades de tu marca, el proyecto y la modalidad elegida.'],['Qué recibirás','Según el encargo, recibirás un diagnóstico con recomendaciones, un plan de desarrollo con los primeros contactos o una cartera de oportunidades actualizada con informes mensuales de seguimiento.']]],
 ['Taller','Pedidos y posventa','Gestionamos presupuestos, pedidos e incidencias y coordinamos el apoyo técnico hasta la entrega.',[['Respuesta','Recibirás una primera respuesta personal en el plazo de una hora laborable.']]]];

/* FORMAS DE COLABORAR (desplegables A, B, C) */
const opts=[
 {
  key:'A',
  title:'Análisis de mercado y estrategia',
  tag:'De 6 a 8 semanas',
  intro:'Identificamos qué mercados conviene priorizar, evaluamos cómo encaja tu marca en cada uno y te proponemos una vía de entrada.',
  left:[
   {title:'Áreas de análisis',items:[
    'Potencial del mercado, oportunidades, riesgos y barreras de entrada.',
    'Competidores, operadores clave y canales de distribución.',
    'Posicionamiento de la marca y opciones para entrar en el mercado.',
    'Materiales de venta. Revisamos los catálogos digitales e impresos, los muestrarios para presentaciones y las muestras para proyectos. Valoramos si se ajustan a lo que necesitan los profesionales a los que quieres llegar, según el mercado y el canal elegido.'
   ]}
  ],
  deliverable:{title:'Qué recibirás',paras:[
   'Un diagnóstico comercial con una recomendación sobre si conviene entrar, ajustar el enfoque o esperar. Si recomendamos avanzar, el plan indica qué mercado priorizar, por qué canal empezar y qué pasos dar primero.',
   'El diagnóstico indica qué materiales puedes usar ya, cuáles conviene adaptar y cuáles hace falta preparar primero.'
  ]},
  duration:{title:'Duración orientativa',paras:['De 6 a 8 semanas.']},
  cta:'Empezar por aquí'
 },
 {
  key:'B',
  title:'Desarrollo de mercado',
  tag:'De 8 a 12 semanas',
  intro:'Empezamos a trabajar en el mercado elegido. Presentamos tu marca a las cuentas prioritarias y ajustamos el enfoque comercial a partir de sus respuestas.',
  left:[
   {title:'Áreas de trabajo',items:[
    'Priorizamos los canales y las cuentas, y preparamos el argumentario comercial.',
    'Presentamos la marca a estudios, showrooms, distribuidores y otros socios. Seleccionamos los catálogos y las muestras para cada presentación.',
    'Hacemos seguimiento de los contactos y valoramos qué oportunidades merece la pena desarrollar.'
   ]}
  ],
  deliverable:{title:'Qué recibirás',paras:[
   'Un plan comercial que señala qué canales y cuentas conviene priorizar. Incluye las cuentas contactadas, las respuestas, las oportunidades detectadas y los próximos pasos.'
  ]},
  duration:{title:'Duración orientativa',paras:['De 8 a 12 semanas para la primera ronda de contactos y su seguimiento.']},
  cta:'Empezar por aquí'
 },
 {
  key:'C',
  title:'Ejecución y dirección comercial',
  tag:'Mínimo 12 meses',
  intro:'Dirigimos y ejecutamos el plan comercial que hemos acordado contigo. Seguimos los avances y ajustamos las prioridades según la respuesta del mercado.',
  left:[
   {title:'Áreas de trabajo',items:[
    'Buscamos nuevos clientes, visitamos a las cuentas prioritarias y les presentamos la marca.',
    'Definimos dónde conviene que esté presente la marca, a quién queremos llegar y qué buscamos conseguir en cada caso.',
    'Coordinamos a los socios comerciales y seguimos de cerca los proyectos y las oportunidades. Según el alcance acordado, intervenimos en la negociación y apoyamos el cierre de ventas.'
   ]},
   {title:'Qué acordamos contigo',items:[
    'Las responsabilidades que asume 202 Agency y las decisiones que puede tomar.',
    'Los objetivos comerciales y los indicadores que utilizaremos para medir los resultados.',
    'Los honorarios, la inversión comercial, los recursos necesarios y la aportación de cada parte.',
    'La información que recibirás para valorar los avances.',
    'La duración de la colaboración y las fechas previstas para revisar el plan.'
   ]}
  ],
  deliverable:{title:'Qué recibirás',items:[
   'Una cartera de oportunidades actualizada.',
   'Un informe mensual sobre el trabajo realizado, los avances respecto a los objetivos, las decisiones pendientes y los próximos pasos. Utilizamos herramientas digitales para seguir la respuesta del mercado y ajustar el plan. El informe recoge qué hemos ajustado y por qué.'
  ]},
  duration:{title:'Duración de la colaboración',paras:[
   'La colaboración dura al menos 12 meses. Acordamos los objetivos y las fechas de revisión desde el inicio. Así podemos desarrollar el mercado con continuidad, acompañar cada oportunidad a lo largo del ciclo de venta y valorar juntos los avances.',
   'Si el encargo incluye el análisis y la entrada en el mercado, ese trabajo forma parte del plazo contratado.'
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
 ['Elegir el mercado y los primeros clientes','Decidir dónde empezar y a qué estudios, showrooms o socios dirigirte te ayuda a concentrar la inversión comercial.'],
 ['Definir qué ofrecer y en qué condiciones','Valora qué colecciones y tarifas encajan en el mercado y cómo se sitúa tu marca frente a la competencia.'],
 ['Revisar los requisitos y la documentación técnica','Con las fichas y la documentación adecuadas para cada producto y mercado, los profesionales pueden especificar tus productos con más facilidad.'],
 ['Adaptar los catálogos y materiales de venta','Un catálogo en el idioma del cliente facilita la presentación y la consulta. Si el proyecto lo requiere, los archivos BIM y CAD permiten al estudio incorporar el producto a sus planos.'],
 ['Planificar los muestrarios y las muestras para proyectos','Decide qué muestrarios llevar a cada presentación y cómo enviar las muestras que necesite el cliente. Así podrá valorar los acabados a tiempo.'],
 ['Organizar el proceso del presupuesto a la entrega','Define quién se encarga del presupuesto, del pedido, de la facturación y de la entrega. Con esas responsabilidades claras es más fácil cumplir los plazos del proyecto.'],
 ['Prever el apoyo técnico y la posventa','El cliente gana confianza desde el primer contacto si sabe a quién acudir en su idioma y cómo se atenderán sus consultas, incidencias y solicitudes de garantía.']];
