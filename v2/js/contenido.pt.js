/* ============================================================
   202 Agency · CONTEÚDO EDITÁVEL (PORTUGUÊS)
   Textos independentes em português para as etapas, planta,
   consultoria, FAQ, mostruário, diagnóstico e interface.
   Os textos estáticos estão em pt/index.html, pt/marcas.html e
   pt/profesionales.html.
   ============================================================ */

const ui={
  stage:'Etapa', of:'de', room:'Divisão', planLabel:'202A · Planta geral',
  founded:'Fundação', yearTbd:'[ano]', hq:'Sede', cityTbd:'[cidade]', scope:'Âmbito', scopeVal:'Global',
  durationHint:'duração indicativa', includes:'Inclui', deliverable:'Entregável', startHere:'Começar por aqui',
  faqTitle:'Perguntas frequentes', close:'Fechar', selectLang:'Selecionar idioma',
  phases:['Esboço','Planta','Showroom','Obra'], sample:'Amostra',
  pauseVideo:'Pausar vídeo', playVideo:'Reproduzir vídeo',
  brandLabel:'Marca', brandPh:'Nome da marca', brandMsgPh:'O que produzem e que mercados procuram alcançar',
  proLabel:'Estúdio', proPh:'Estúdio ou empresa', proMsgPh:'Que marca lhe interessa e para que projeto',
  roleBrand:'Marca', rolePro:'Profissional',
  errFields:'Preencha o seu nome, um email válido e a sua mensagem para enviar.',
  sending:'A enviar mensagem...', sendingBtn:'A enviar...', sendBtn:'Enviar',
  sentOk:'Mensagem enviada. Obrigado pelo seu contacto.',
  sendErr:'Não foi possível enviar a mensagem. Tente novamente mais tarde.'
};

/* ETAPAS DO PROCESSO («Cinco etapas»): [título, texto, sem uso, alt da foto, código, imagem cor, imagem esboço opcional] */
const sheets=[
 ['Apresentação · Catálogo e preços','Levamos a marca cara a cara ao estúdio, ao showroom e ao ponto de venda, com catálogo, tarifas e posicionamento local.',
  '','Catálogo, tarifas e amostras de marcas internacionais apresentadas pela 202 Agency','1','catalogue2.jpg','catalogue2_s.jpg'],
 ['Amostras e informação técnica','Sem esperas nem idas e voltas com a fábrica. Entregamos amostras físicas, fichas técnicas, normativa e ficheiros BIM/CAD para especificar com segurança.',
  '','Mãos de uma arquiteta com uma amostra de mármore junto a um alçado de casa de banho','2','lam3'],
 ['Encomenda e orçamento','Preparamos orçamentos à medida, esclarecemos dúvidas técnicas com o estúdio ou showroom e gerimos a encomenda completa diretamente com a fábrica.',
  '','Interior de design e especificação de projeto gerido pela 202 Agency','3','livingroom.jpg','livingroom_s.jpg'],
 ['Faturação e logística','Faturamos diretamente a partir da 202 Agency e coordenamos toda a logística desde a fábrica até ao showroom ou à obra, sem burocracia internacional.',
  '','Coordenação logística e faturação direta na Europa, Espanha e Portugal','4','europe.jpg','europe_s.jpg'],
 ['Serviço de pós-venda','Acompanhamos o profissional e o showroom do início ao fim: suporte técnico em obra, garantias, incidências e relação a longo prazo.',
  '','Showroom de interiores num edifício histórico com dois arquitetos e uma agente','5','lam2']
];

/* DIVISÕES DA PLANTA («A agência, em planta»): [nome, serviço, descrição, linhas [etiqueta, valor]] */
const rooms=[
 ['Receção','Marcas','Onde tudo começa: conhecemos a marca, o seu produto e a sua ambição internacional.',[['Atividade','Representação comercial de marcas'],['Âmbito','Global · mercados europeus e internacionais'],['Marca parceira','VALLONE (Alemanha)']]],
 ['Showroom','Rede comercial','A marca, presente onde se decide: showrooms e agentes regionais em cada zona.',[['Rede','<span class="tbd">[N] agentes em [regiões]</span>'],['Showrooms','<span class="tbd">[showrooms associados]</span>'],['Visitas','Estúdios, promotores e hotelaria']]],
 ['Estúdio','Prescrição','Apresentações em estúdios e acompanhamento até o produto entrar no projeto.',[['Setores','Residencial, contract e hotelaria'],['Formatos','Apresentações, amostras, visitas'],['Objetivo','Especificação em projeto']]],
 ['Arquivo','Documentação','Tudo o que um técnico precisa para especificar, pronto no seu idioma.',[['Material','Catálogos, fichas técnicas, BIM e CAD'],['Idiomas','Inglês, espanhol e português'],['Normativa','Marcação CE e ensaios exigidos']]],
 ['Gabinete','Consultoria','Análise, estratégia e direção comercial para marcas que ainda estão a validar o mercado.',[['Opções','A · Análise, B · Estratégia, C · Direção'],['Duração','De 2 semanas a 6 meses ou mais'],['Entregável','Relatório, plano ou carteira ativa']]],
 ['Oficina','Obra e pós-venda','Orçamentos, encomendas, incidências e suporte técnico até à entrega.',[['Resposta','<span class="tbd">[prazo]</span>'],['Encomendas','Acompanhamento até à entrega'],['Pós-venda','Interlocutor local para a obra']]]];

/* CONSULTORIA (desdobráveis): [letra, título, duração, lista de inclusões, entregável] */
const opts=[
 ['A','Estudo de mercado e análise','2–4 semanas',['Concorrência e preços de referência','Canais e perfis de prescritores','Potencial por região'],'Relatório e recomendação clara: entrar, esperar ou ajustar.'],
 ['B','Estratégia de entrada','4–6 semanas',['Posicionamento e argumentário','Perfil de parceiros e distribuidores','Prioridades e orçamento por região'],'Plano comercial a 12 meses pronto a executar.'],
 ['C','Direção comercial','A partir de 6 meses',['Agenda de visitas e apresentações','Feiras e eventos com estúdios','Acompanhamento de oportunidades'],'Carteira de projetos ativa e relatórios mensais.']];

/* PERGUNTAS FREQUENTES (modal no rodapé): [pergunta, resposta] */
const qs=[
 ['O que faz um agente de representação de marcas de interiores?','Vende e dá suporte a uma marca estrangeira no mercado local: procura prescritores e distribuidores, apresenta o produto e acompanha cada projeto até à obra.'],
 ['Como trabalha a 202 Agency com as marcas?','<span class="tbd">[Modelo comercial: comissão sobre vendas, avença mensal ou misto, e duração mínima do acordo.]</span>'],
 ['Sou designer de interiores: como peço amostras ou um catálogo?','Escreva-nos com a marca e o projeto. Enviamos catálogo, ficha técnica e amostras em <span class="tbd">[prazo]</span>.'],
 ['Que mercados cobrem?','O nosso mercado é o mundo, com foco principal em Espanha, Reino Unido, Itália, Portugal, Emirados Árabes, EUA, Argentina e Brasil.']
];

/* MOSTRUÁRIO («profesionales.html»): [arquivo em img/ sem .jpg, nome, descrição, linhas [etiqueta, valor]] */
const mats=[
 ['sw_marmol_gris','Mármore cinzento','Rocha metamórfica de calcite com veios. Confere peso visual e luz a bancadas, lavatórios e revestimentos.',[['Usos','Bancadas, lavatórios, revestimentos'],['Cuidado','Poroso e sensível a ácidos: selar e limpar com pH neutro'],['Peça','Ficha de absorção, acabamentos e formatos disponíveis']]],
 ['sw_marmol_negro','Mármore negro','O negro com veios brancos é um clássico; o Negro Marquina, por exemplo, é extraído no norte de Espanha.',[['Usos','Pavimentos, bancadas, peças de casa de banho'],['Cuidado','Mostra marcas de calcário: selagem e manutenção adequadas'],['Peça','Lote e tonalidade reservados para toda a obra']]],
 ['sw_laton','Latão','Liga de cobre e zinco. Quente, pode ser escovado, polido ou protegido com acabamentos PVD.',[['Usos','Torneiras, puxadores, perfis, iluminação'],['Cuidado','Sem verniz desenvolve pátina natural'],['Peça','Tipo de acabamento e garantia contra corrosão']]],
 ['sw_cobre','Cobre','Metal avermelhado que evolui com o tempo e o toque. Muito usado em revestimentos e luminárias.',[['Usos','Revestimentos, luminárias, detalhes arquitetónicos'],['Cuidado','Escurece e oxida se não for protegido'],['Peça','Espessura, tratamento superficial e amostras envelhecidas']]],
 ['sw_nogal','Nogueira','Madeira nobre de veio marcado e tom quente; um dos grandes clássicos da marcenaria.',[['Usos','Mobiliário, frentes, painéis'],['Cuidado','Muda suavemente de tom com a luz; óleo ou verniz'],['Peça','Origem certificada (FSC ou PEFC) e acabamento']]],
 ['sw_piedra','Pedra calcária','Rocha sedimentar de tons suaves; cria continuidade em pavimentos e paredes.',[['Usos','Pavimentos, revestimentos, casas de banho'],['Cuidado','Selar cuidadosamente em zonas húmidas'],['Peça','Classe de escorregamento quando aplicada em pavimento']]],
 ['sw_textil','Linho','Fibra natural de textura visível; traz calor e conforto a estofos e cortinados.',[['Usos','Estofos, cortinados, painéis acústicos'],['Cuidado','Amarfanha naturalmente; misturas para uso intensivo'],['Peça','Certificado de reação ao fogo para hotelaria e contract']]]];

/* CATÁLOGO VALLONE (marcas.html): [imagem opcional sem extensão, categoria, descrição, linhas [etiqueta, valor]] */
const valloneCats=[
 ['','Banheiras','Banheiras independentes de estética escultórica e linhas puras, desenhadas na Alemanha para casas de banho contemporâneas.',[['Material','Velvet Stone™ (solid surface mineral)'],['Acabamentos','Branco mate, bicolor e paleta de cores VALLONE'],['Para projeto','Fichas técnicas, ficheiros BIM/CAD e amostras de acabamento']]],
 ['','Lavatórios','Lavatórios de pousar, suspensos e de coluna com perfis depurados e toque aveludado.',[['Formatos','De pousar, integrados e de pé livre'],['Acabamentos','Mate mineral, tons neutros e cores sob pedido'],['Para projeto','Documentação técnica, válvulas coordenadas e BIM/CAD']]],
 ['','Mobiliário de banho','Sistemas modulares de mobiliário concebidos para dialogar com a arquitetura do espaço.',[['Configuração','Módulos suspensos, gavetas e combinações à medida'],['Acabamentos','Madeiras naturais, lacados mates e superfícies minerais'],['Para projeto','Catálogo de acabamentos, especificações e orçamento']]],
 ['','Torneiras','Torneiras arquitetónicas de precisão para lavatório, banheira e duche numa paleta coordenada de metais.',[['Instalação','De embutir, de bancada e de chão para banheira independente'],['Acabamentos','Latão escovado, aço, grafite, bronze e preto mate'],['Para projeto','Esquemas de embutir, fichas técnicas e amostras']]],
 ['','Consolas','Estruturas leves e consolas arquitetónicas em metal para sustentar lavatórios de design.',[['Design','Perfis finos com toalheiros e prateleiras integradas'],['Acabamentos','Revestimentos minerais mates e metais escovados'],['Para projeto','Dimensões standard, opções à medida e desenhos CAD']]],
 ['','Acessórios','Complementos minimalistas para completar o projeto de casa de banho com coerência material.',[['Peças','Toalheiros, tabuleiros, suportes, cabides e doseadores'],['Acabamentos','Em harmonia com a coleção de torneiras e consolas VALLONE'],['Para projeto','Lista de referências, acabamentos e prazos de entrega']]],
 ['','Bases de duche','Bases de duche extraplanas em material mineral contínuo, antiderrapantes e reparáveis.',[['Instalação','À face do pavimento ou sobreposta'],['Acabamentos','Superfície mate aveludada em vários tons'],['Para projeto','Medidas disponíveis, corte à medida e fichas técnicas']]],
 ['','Sanitas','Sanitas suspensas e bidés de linhas depuradas com tecnologia sem rebordo e fixações ocultas.',[['Design','Fixações ocultas e tampos extrafinos de fecho suave'],['Acabamentos','Cerâmica e acabamentos mates coordenados com o espaço'],['Para projeto','Plantas de instalação, fichas e compatibilidade']]],
 ['','Espelhos','Espelhos arquitetónicos com ou sem retroiluminação LED desenhados como peça central do espaço.',[['Formatos','Circulares, ovais, retangulares e cápsula'],['Opções','Iluminação quente indireta, molduras finas e desembaciador'],['Para projeto','Fichas elétricas, medidas e recomendações de montagem']]],
 ['','Peças de estúdio','Coleção editorial de peças singulares e edições especiais concebidas para projetos com identidade própria.',[['Foco','Objetos escultóricos e edições de autor para interiores'],['Aplicação','Projetos residenciais singulares, boutique e hotelaria'],['Para projeto','Aconselhamento direto com a 202 Agency e amostras dedicadas']]]
];

/* TESTE «A sua marca está pronta?»: [requisito, explicação] */
const checks=[
 ['Marcação CE e Declaração de Desempenho','Obrigatório para produtos de construção na UE (Regulamento UE 305/2011).'],
 ['Reação ao fogo (Euroclasses)','Classificação segundo EN 13501-1; indispensável em hotéis e projetos contract.'],
 ['Resistência ao escorregamento para pavimentos','Classificação técnica exigida consoante zonas secas, húmidas ou públicas.'],
 ['Fichas e catálogo em inglês, espanhol e português','O estúdio especifica no seu idioma e entrega a documentação à construtora.'],
 ['Ficheiros BIM e CAD descarregáveis','Para incluir o produto diretamente no projeto.'],
 ['Amostras em menos de uma semana','Stock local de amostras para não travar decisões.'],
 ['Garantia e serviço de pós-venda local','Quem responde em obra caso surja alguma incidência.']];

/* MENSAGENS DO TESTE conforme a pontuação (0, 1-2, 3-4, 5-6, 7) */
const msgs=['Comece a assinalar e dizemos-lhe por onde começar.','Existe base, mas ainda falta quase tudo o que um prescritor exige. Um estudo de mercado (opção A) é o primeiro passo.','Está no bom caminho. Com uma estratégia de entrada (opção B) fecham-se as lacunas.','A sua marca está quase pronta: é altura de falarmos de representação.','Pronta para ser especificada internacionalmente. Falemos de representação.'];
