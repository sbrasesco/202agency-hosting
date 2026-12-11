/* ============================================================
   202 Agency · EDITABLE CONTENT (ENGLISH)
   Independent English copy for sheets, floor plan, consulting,
   FAQ modal, material samples, readiness checklist and UI labels.
   Static page copy lives in en/index.html, en/marcas.html and
   en/profesionales.html.
   ============================================================ */

const ui={
  stage:'Stage', of:'of', room:'Room', planLabel:'202A · General plan',
  founded:'Founded', yearTbd:'[year]', hq:'HQ', cityTbd:'[city]', scope:'Scope', scopeVal:'Global',
  durationHint:'indicative duration', includes:'Includes', deliverable:'Deliverable', startHere:'Start here',
  faqTitle:'Frequently asked questions', close:'Close', selectLang:'Select language',
  phases:['Sketch','Plan','Showroom','Site'], sample:'Sample',
  pauseVideo:'Pause video', playVideo:'Play video',
  brandLabel:'Brand', brandPh:'Brand name', brandMsgPh:'Tell us what your brand offers and what you’d like to achieve.',
  proLabel:'Company', proPh:'Company name', proMsgPh:'Tell us about the project you’re working on and what you need.',
  roleBrand:'Brand', rolePro:'Professional',
  errFields:'Please fill in your name, a valid email and your message.',
  sending:'Sending message...', sendingBtn:'Sending...', sendBtn:'Send',
  sentOk:'Message sent. Thank you for reaching out.',
  sendErr:'Could not send the message. Please try again later.',
  dlTitle:'Download catalogue', dlLead:'Leave your email to access the catalogue',
  dlName:'Name', dlNamePh:'Your name', dlCo:'Company or studio (optional)', dlCoPh:'Your company or studio',
  dlMail:'Email', dlMailPh:'name@company.com', dlBtn:'Download PDF',
  dlSending:'Preparing...', dlErr:'Please enter your name and a valid email.',
  dlReady:'Download started.', dlAgain:'Download manually',
  dlQueued:'Request registered. We will send you this catalogue by email as soon as possible.',
  catContact:'Request technical data sheets, BIM/CAD files or samples'
};

/* PROCESS SHEETS ("One point of contact"): [title, text, unused, image alt, stage code, colour image, optional sketch image] */
const sheets=[
 ['Presentation','We introduce the brand and its collections in person to studios, showrooms and other interiors professionals. We bring catalogues, samples, technical documentation and price lists so they can assess which products suit their projects.',
  '','Catalogues, trade pricing and samples of international brands presented by 202 Agency','1','catalogue2.jpg','catalogue2_s.jpg'],
 ['From quotation to delivery','We support the client in their language and coordinate the quotation, order, invoicing and logistics with the manufacturer. We arrange the samples each project requires and follow up until they arrive. We clarify the terms, timings and what each party needs to do, taking into account how business is done in each market.',
  '','Logistics coordination, quotations and delivery managed by 202 Agency','2','europe.jpg','europe_s.jpg'],
 ['Customer support','After delivery, we remain the client’s point of contact. We answer queries and coordinate technical support, issues and warranty claims with the manufacturer.',
  '','Customer support and showroom guidance by 202 Agency','3','postventa_bn.jpeg','postventa_s.jpg']
];

/* FLOOR PLAN ROOMS ("The agency floor plan"): [name, service, description, data rows [label, value]] */
const rooms=[
 ['Reception','Brands','We start by getting to know the brand, its collections and its objectives. Together, we then decide where it makes sense to grow and what support the brand needs.',[['Activity','International business development for interiors brands']]],
 ['Showroom','Sales network','We introduce each brand to showrooms and commercial partners that fit its collections and positioning. We support initial conversations and develop the relationships that can lead to opportunities in the market.',[['Network','Agents, distributors and commercial partners selected for the brand and the market.'],['Showrooms','Collection presentations and opening new points of sale.'],['Visits','Meetings with studios, developers and project teams.']]],
 ['Studio','Specification','We help architects and interior designers choose materials and products for their projects. We present the collections, explain their applications and answer questions during selection and specification.',[['Sectors','Residential and hospitality'],['Formats','In-studio presentations, visits and project samples.'],['Objective','Help the studio specify the right product, finish and format for each project.']]],
 ['Archive','Documentation','',[['Languages','English as a common language.']]],
 ['Office','Commercial management','',[['Duration','Tailored to the needs of the brand and the project, in line with the agreed way of working.'],['Deliverable','Depending on the brief, a commercial assessment with recommendations, a market development plan with initial contacts, or an up-to-date opportunity pipeline and monthly progress reports.']]],
 ['Workshop','Orders and after-sales support','Quotations, orders, issue resolution and technical support through to delivery.',[['Response','A personal first response within one working hour.']]]];

/* WAYS TO WORK WITH US (accordion A, B, C) */
const opts=[
 {
  key:'A',
  title:'Market Analysis and Strategy',
  tag:'6 to 8 weeks',
  intro:'We prioritise markets, assess the brand’s positioning and recommend how to enter.',
  left:[
   {title:'Areas of analysis',items:[
    'Market potential, opportunities, risks and barriers to entry.',
    'Competitors, key market players and distribution channels.',
    'Brand positioning and possible routes to market.',
    'Sales materials. We review digital and printed catalogues, sample sets for presentations and samples for projects. We assess whether they meet the needs of professionals in the market and sales channel in question.'
   ]}
  ],
  deliverable:{title:'Deliverable',paras:[
   'A commercial assessment with a recommendation on whether to enter the market, adjust the approach or wait. If we recommend moving ahead, the entry plan identifies the priority market, the first channel to pursue and the initial steps.',
   'The assessment identifies which materials are ready to use, which should be adapted and which need to be prepared first.'
  ]},
  duration:{title:'Indicative duration',paras:['6 to 8 weeks.']},
  cta:'Start here'
 },
 {
  key:'B',
  title:'Market Development',
  tag:'8 to 12 weeks',
  intro:'We take the first steps in the chosen market. We introduce the brand to priority accounts and adjust the commercial approach based on their response.',
  left:[
   {title:'Areas of work',items:[
    'Selecting priority channels and accounts and developing the sales message.',
    'Initial presentations to studios, showrooms, distributors and other relevant partners, with the right catalogues and samples for each audience.',
    'Following up on conversations and assessing the opportunities identified.'
   ]}
  ],
  deliverable:{title:'Deliverable',paras:[
   'A commercial plan identifying priority accounts and channels, with a record of accounts contacted, responses received, opportunities identified and next steps.'
  ]},
  duration:{title:'Indicative duration',paras:['8 to 12 weeks for the first round of outreach and follow-up.']},
  cta:'Start here'
 },
 {
  key:'C',
  title:'Commercial Execution and Management',
  tag:'At least 12 months',
  intro:'We take responsibility for leading and delivering the commercial plan agreed with the brand. We review progress and adjust priorities in response to the market.',
  left:[
   {title:'Areas of work',items:[
    'Prospecting, visits and presentations to priority accounts.',
    'Choosing where the brand should be visible, who it should reach and what each presence should achieve commercially.',
    'Coordinating commercial partners and following up on projects and opportunities, including negotiation and support with closing sales within the agreed scope.'
   ]},
   {title:'What we agree with the brand',items:[
    'Which responsibilities 202 Agency will take on and which decisions it can make.',
    'Which commercial objectives to pursue and how to measure progress against them.',
    'Which fees, commercial investment and resources the work requires, and what each party will contribute.',
    'What information the brand will receive to assess progress.',
    'How long the engagement will last and when we will review the plan.'
   ]}
  ],
  deliverable:{title:'Deliverables',items:[
   'An up-to-date pipeline of opportunities.',
   'A monthly report on work completed, progress against objectives, outstanding decisions and next steps. We use digital tools to monitor how the market responds and adjust the commercial plan as we go. The report explains what changed and why.'
  ]},
  duration:{title:'Engagement duration',paras:[
   'The engagement runs for at least 12 months. We agree objectives and review dates from the start. This gives us time to develop the market consistently, support opportunities through the sales cycle and review progress together.',
   'If the engagement includes market analysis and entry, that work counts towards the contracted period.'
  ]},
  cta:'Start here'
 }
];

/* FAQ (opened in footer modal): [question, answer] */
const qs=[
 ['What does an interior design commercial representation agency do?','We sell and support international brands in local markets: identifying specifiers and distributors, presenting the product and following every project right through to installation.'],
 ['How does 202 Agency work with partner brands?','<span class="tbd">[Commercial model: commission on sales, monthly retainer or hybrid, and minimum agreement term.]</span>'],
 ['I am an interior designer: how do I request samples or a catalogue?','Send us a message with the brand and project details. We provide catalogues, technical data sheets and physical samples in <span class="tbd">[lead time]</span>.'],
 ['Which regions do you cover?','Our market is global, with a primary focus on Spain, the United Kingdom, Italy, Portugal, the United Arab Emirates, the United States, Argentina and Brazil.']
];

/* MATERIAL SAMPLES ("profesionales.html"): [image stem, name, description, rows [label, value]] */
const mats=[
 ['sw_marmol_negro','Black marble','Pale veins cross a dark background, with contrasts that vary from piece to piece.',[['Applications','Floors, worktops and bathroom pieces.'],['Care','Limescale is more visible on a dark surface. Check the recommended sealing and maintenance.'],['What to confirm','Batch reservation and tonal consistency across the project.']],'marmol_negro2'],
 ['sw_laton','Brass','A warm-toned metal available with brushed, polished or PVD finishes.',[['Applications','Taps, handles, profiles and lighting.'],['Care','Unlacquered brass develops a natural patina.'],['What to confirm','Finish type and corrosion warranty.']],'brass'],
 ['sw_cobre','Copper','A reddish metal that develops a patina over time.',[['Applications','Wall finishes, lighting and interior details.'],['Care','It can darken or develop a green patina depending on the finish and exposure.'],['What to confirm','Thickness, surface treatment and samples showing how the finish ages.']],'cobre'],
 ['sw_marmol_gris','Grey marble','Stone with pronounced veining and shades of grey that vary from piece to piece.',[['Applications','Worktops, washbasins and wall finishes.'],['Care','Marble is sensitive to acids, so check the recommended sealing and cleaning methods.'],['What to confirm','Absorption data, finishes and available formats.']],'grey_marble'],
 ['sw_piedra','Limestone','A softly toned stone that creates continuity between floors and walls.',[['Applications','Floors, wall finishes and bathrooms.'],['Care','In wet areas, check the sealing and maintenance recommended for the finish.'],['What to confirm','Slip resistance of the finish if used for flooring.']],'piedra_caliza'],
 ['sw_textil','Linen','A natural-fibre fabric with a visible weave that adds texture to upholstery and curtains.',[['Applications','Upholstery, curtains and textile panels.'],['Care','Linen creases naturally. For heavy use, ask the manufacturer which blends they recommend.'],['What to confirm','Reaction-to-fire classification, where required by the project.']],'linen2'],
 ['sw_nogal','Walnut','A warm-toned timber with a distinctive grain, widely used in furniture and interior joinery.',[['Applications','Furniture, cabinet fronts and wall panelling.'],['Care','Light can change its tone. Check the care requirements for the oiled or lacquered finish.'],['What to confirm','Origin, FSC or PEFC certification and finish.']],'walnut']];

/* VALLONE CATALOGUE (marcas.html — 7 official catalogue categories, alphabetical): [image stem in img/, category, description, rows [label, value], downloads [[title, PDF filename in docs/vallone/]]] */
const valloneCats=[
 ['val_general','Overview','Freestanding VELVET STONE® baths, consoles, mirrors and accessories from the VALLONE collections.',[['For your project','PDF lookbook, technical data sheets, BIM/CAD and samples']],[['General catalogue','VALLONE_LOOKBOOK_EN.pdf'],['VALLONE® Atelier','KATALOG-ATELIER-WEB.pdf']]],
 ['val_furniture','Bathroom furniture','Modular furniture designed to integrate with the bathroom layout and pair with VALLONE washbasins.',[['Collections','Auré · Exalt · Lax · Tremezzo · Tiore'],['For your project','PDF catalogues, finish guide and quotations.']],[['Auré Lookbook','VALLONE_LOOKBOOK_AURE.pdf'],['Exalt Lookbook','VALLONE_LOOBOOK_EXALT.pdf'],['Lax Lookbook','VALLONE_LOOKBOOK_LAX.pdf'],['Tremezzo Lookbook','VALLONE_LOOKBOOK_TREMEZZO.pdf']]],
 ['val_custom_sinks','Made-to-measure washbasins','Washbasins available in a range of materials and configurations to suit the project.',[['Collections','Litho · Nano · Murale · Qoro · Onda · Exalt'],['For your project','PDF catalogues, made-to-measure configurations and BIM/CAD files.']],[['Made-to-measure Washbasin','VALLONE_LOOKBOOK_MASSWASCHTISCHE.pdf'],['Litho Lookbook','VALLONE_LOOKBOOK_LITHO.pdf']]],
 ['val_showertrays','Shower trays','Low-profile mineral shower trays with a slip-resistant surface and the option of flush-floor installation.',[['Collections','Riale · Riale Loft'],['For your project','PDF catalogue, cut-to-size options and technical data sheets.']],[['Riale Lookbook','VALLONE_LOOKBOOK_RIALE.pdf']]],
 ['val_taps','Taps and shower fittings','Taps and shower systems in brushed stainless steel and coordinated matt finishes.',[['Collections','Como (brushed steel) · Noya (matte black/white) · Marea (wellness)'],['For your project','PDF catalogues, concealed installation diagrams and samples.']],[['Como Lookbook','VALLONE-LOOKBOOK-COMO.pdf'],['Marea Lookbook','VALLONE_LOOKBOOK_MAREA_EN.pdf'],['Noya Lookbook','VALLONE_LOOKBOOK_NOYA.pdf']]],
 ['val_sinks','Washbasins','Sculptural washbasins in marble, stainless steel and VELVET STONE®, including wall-hung, countertop, freestanding and guest bathroom models.',[['Collections','Apua (marble) · Tune (steel) · Ovaso · VELVET STONE®'],['For your project','PDF catalogue, matching wastes and BIM/CAD files.']],[['Apua Lookbook','VALLONE_APUA_LOOKBOOK_EN.pdf']]],
 ['val_toilets','WCs','Wall-hung WCs and bidets in matt ceramic. The WCs feature a rimless design and concealed fixings.',[['Collections','Vao · Quad'],['For your project','PDF catalogue, fitting templates and technical data sheets.']],[['WC Lookbook','VALLONE_LOOKBOOK_WC.pdf']]]
];

/* TOPICS ("Before entering a new market"): [topic, explanation] */
const checks=[
 ['Choose your market and first customers','Prioritising a market and deciding which studios, showrooms or partners to approach helps you focus your commercial investment.'],
 ['Decide what to offer and on what terms','Reviewing your collections, competitive positioning and pricing helps you tailor your offer to the market.'],
 ['Review technical requirements and documentation','Preparing the data sheets and documentation relevant to the product and market makes it easier for professionals to specify it.'],
 ['Adapt your catalogues and sales materials','A catalogue in the client’s language makes presentations easier. Where the project requires them, BIM and CAD files help the studio add the product to its plans.'],
 ['Plan sample sets and samples for projects','Planning what to bring to presentations and how to send project samples helps clients assess finishes in time to make a decision.'],
 ['Organise the process from quotation to delivery','Agreeing who prepares the quotation, handles the order, issues the invoice and coordinates delivery helps keep the project on schedule.'],
 ['Plan technical and after-sales support','Knowing who will reply in the client’s language and how queries, issues and warranties will be handled builds confidence from the first conversation.']];
