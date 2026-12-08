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
  brandLabel:'Brand', brandPh:'Brand name', brandMsgPh:'What you make and which markets you want to reach',
  proLabel:'Studio', proPh:'Studio or company', proMsgPh:'Which brand interests you and for what project',
  roleBrand:'Brand', rolePro:'Professional',
  errFields:'Please fill in your name, a valid email and your message.',
  sending:'Sending message...', sendingBtn:'Sending...', sendBtn:'Send',
  sentOk:'Message sent. Thank you for reaching out.',
  sendErr:'Could not send the message. Please try again later.'
};

/* PROCESS SHEETS ("One point of contact"): [title, text, unused, image alt, stage code, colour image, optional sketch image] */
const sheets=[
 ['Presentation','We introduce the brand and its collections in person to studios, showrooms and other interiors professionals. We bring catalogues, samples, technical documentation and price lists so they can assess which products suit their projects.',
  '','Catalogues, trade pricing and samples of international brands presented by 202 Agency','1','catalogue2.jpg','catalogue2_s.jpg'],
 ['From quotation to delivery','We support the client in their language and coordinate the quotation, order, invoicing and logistics with the manufacturer. We arrange the samples each project requires and follow up until they arrive. We clarify the terms, timings and what each party needs to do, taking into account how business is done in each market.',
  '','Interior design project specification managed by 202 Agency','2','livingroom.jpg','livingroom_s.jpg'],
 ['Customer support','After delivery, we remain the client’s point of contact. We answer queries and coordinate technical support, issues and warranty claims with the manufacturer.',
  '','Interior design showroom in a historic building with two architects and an agent','3','lam2']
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
 ['sw_marmol_gris','Grey marble','Metamorphic calcite stone with natural veining. Brings visual weight and light to countertops, basins and wall cladding.',[['Uses','Countertops, basins, wall cladding'],['Care','Porous and acid-sensitive: seal and clean with pH-neutral products'],['Ask for','Absorption sheet, finishes and available formats']]],
 ['sw_marmol_negro','Black marble','White-veined black marble is timeless; Negro Marquina, for instance, is quarried in northern Spain.',[['Uses','Flooring, countertops, bathroom pieces'],['Care','Shows limescale easily: proper sealing and maintenance required'],['Ask for','Reserved batch and tone consistency for the entire project']]],
 ['sw_laton','Brass','Copper and zinc alloy. Warm in tone, available brushed, polished or protected with PVD finishes.',[['Uses','Brassware, hardware, trims, lighting'],['Care','Unlacquered brass develops a natural patina over time'],['Ask for','Finish specification and corrosion warranty']]],
 ['sw_cobre','Copper','Reddish metal that evolves with light and touch. Widely used in cladding and architectural lighting.',[['Uses','Wall cladding, luminaires, architectural details'],['Care','Darkens and oxidises if left unprotected'],['Ask for','Gauge, surface treatment and aged samples']]],
 ['sw_nogal','Walnut','Hardwood with rich grain and warm undertones; one of the enduring classics of interior joinery.',[['Uses','Furniture, cabinetry fronts, panelling'],['Care','Shifts gently with light; specify oil or lacquer finish'],['Ask for','Certified origin (FSC or PEFC) and finish sample']]],
 ['sw_piedra','Limestone','Sedimentary stone in calm, understated tones; creates seamless continuity across floors and walls.',[['Uses','Flooring, wall cladding, bathrooms'],['Care','Seal carefully in wet areas'],['Ask for','Slip-resistance rating when specified for floors']]],
 ['sw_textil','Linen','Natural fibre with tactile weave; adds warmth and softness to upholstery and drapery.',[['Uses','Upholstery, curtains, acoustic panels'],['Care','Creases naturally; consider blends for heavy commercial use'],['Ask for','Fire-reaction certificate for hospitality & contract']]]];

/* READINESS CHECKLIST ("Is your brand ready?"): [requirement, explanation] */
const checks=[
 ['CE marking & Declaration of Performance','Mandatory for construction products in the EU (Regulation EU 305/2011).'],
 ['Reaction to fire (Euroclasses)','Classification under EN 13501-1; essential for hospitality and contract projects.'],
 ['Slip resistance for flooring','Required technical classifications depending on dry, wet or public areas.'],
 ['Data sheets & catalogue in English, Spanish and Portuguese','Studios specify in their working language and pass documentation directly to contractors.'],
 ['Downloadable BIM & CAD files','Ready for architects to integrate straight into their project drawings.'],
 ['Samples delivered within a week','Local sample stock so specification decisions never stall.'],
 ['Local warranty & after-sales support','A clear point of contact on site if any issue arises.']];

/* CHECKLIST SCORE MESSAGES (0, 1-2, 3-4, 5-6, 7) */
const msgs=['Start checking items and we will tell you where to begin.','There is a foundation, but most of what specifiers ask for is still missing. A market analysis (option A) is the right first step.','You are on the right track. A market entry strategy (option B) closes the remaining gaps.','Your brand is almost ready: it is time to discuss commercial representation.','Ready to be specified internationally. Let us talk about representation.'];
