import features from './service-features.json';

type FireSlug = keyof Pick<typeof features,
  'fire-risk-assessment' | 'fire-door-inspection' | 'fire-extinguisher-servicing' |
  'fire-alarm-installation-testing' | 'emergency-lighting' | 'smoke-heat-alarms' | 'fire-strategy-report'>;

type GuidanceLink = { label: string; href: string };
export type FireTopic = { title: string; body: string; source?: GuidanceLink };
export type FireFaq = { question: string; answer: string };

export type FireService = {
  slug: FireSlug;
  name: string;
  icon: string;
  label: string;
  summary: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  inlineForm?: boolean;
  benefits: string[];
  deliverables: FireTopic[];
  topics: FireTopic[];
  faqs: FireFaq[];
  related: FireSlug[];
};

const riskGuidance = {
  label: 'GOV.UK fire risk assessment guidance',
  href: 'https://www.gov.uk/workplace-fire-safety-your-responsibilities/fire-risk-assessments',
};
const workplaceGuidance = {
  label: 'GOV.UK guidance for offices and shops',
  href: 'https://www.gov.uk/government/publications/fire-safety-risk-assessment-offices-and-shops/fire-safety-risk-assessment-offices-and-shops-accessible',
};
const doorGuidance = {
  label: 'GOV.UK fire door guidance',
  href: 'https://www.gov.uk/government/publications/fire-safety-england-regulations-2022-fire-door-guidance/fire-safety-england-regulations-2022-fire-door-guidance',
};
const landlordGuidance = {
  label: 'GOV.UK alarm guidance for landlords',
  href: 'https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants',
};
const buildingGuidance = {
  label: 'GOV.UK Approved Document B',
  href: 'https://www.gov.uk/government/publications/fire-safety-approved-document-b',
};

export const fireServices: FireService[] = [
  {
    slug: 'fire-risk-assessment',
    name: 'Fire risk assessment',
    icon: 'document',
    label: 'Report and action plan',
    summary: 'Review fire hazards, escape arrangements and existing precautions, with a written action plan for the premises.',
    title: 'Fire Risk Assessment London | Report and Action Plan',
    description: 'Fire risk assessments in London for flats, HMOs, blocks and businesses. Written report and action plan from assessors. Price agreed before any visit.',
    heading: 'Fire Risk Assessment in London for Homes, HMOs and Businesses',
    intro: 'Find out what needs attention and which changes should come first. We connect landlords, managing agents, employers and building owners with suitable assessors for a written fire risk assessment and action plan.',
    inlineForm: true,
    benefits: ['Written assessment and prioritised action plan', 'Scope tailored to the building and its occupants', 'Price agreed before the visit'],
    deliverables: [
      { title: 'Written fire risk assessment', body: 'The report describes the premises, who could be at risk and the fire precautions in place. It records the areas reviewed and any limits on access or evidence.' },
      { title: 'Prioritised action plan', body: 'Findings are organised by urgency so the responsible person can plan work, assign actions and keep evidence of what has been completed.' },
      { title: 'A record for your property', body: 'Keep the assessment with your fire safety records. Share it with the relevant people, and use it when the building, occupancy or arrangements change.' },
    ],
    topics: [
      { title: 'Who needs a fire risk assessment?', body: 'The Fire Safety Order covers most non-domestic premises and the shared parts of multi-occupied residential buildings. Where the Order applies, the responsible person must assess the risks, keep a written record and review it regularly.', source: riskGuidance },
      { title: 'What the assessor looks at', body: 'The visit can cover ignition risks, people who may need help to evacuate, escape routes, alarms, extinguishers and management records. For blocks of flats, confirm whether external walls or hidden construction require specialist input.' },
      { title: 'Agree the scope before the visit', body: 'Share plans, the building use, approximate floor area, number of storeys and any previous report. Confirm the areas to be accessed and whether any opening-up or separate external-wall appraisal is proposed.' },
      { title: 'What to do after the assessment', body: 'Review the action plan with the people who manage the property. Assign responsibilities, keep records of completed actions and revisit the assessment after significant changes or when there is reason to think it is no longer valid.' },
      { title: 'What affects the price', body: 'Size, occupancy, complexity, access and the assessment scope all affect the quote. Ask what report, plans or follow-up is included and whether specialist inspections are priced separately.' },
    ],
    faqs: [
      { question: 'Do I get a fire risk assessment certificate?', answer: 'The main deliverable is the written assessment and its action plan. Keep the full report with your fire safety records.' },
      { question: 'Can I carry out my own fire risk assessment?', answer: 'A responsible person can carry out an assessment where they have the competence for the premises. More complex buildings often need specialist help.' },
      { question: 'How often should an assessment be reviewed?', answer: 'Review it regularly and whenever there is reason to think it is no longer valid or the premises or their use change significantly.' },
      { question: 'How long does a visit take?', answer: 'Timing depends on the building’s size, complexity and access. Confirm the visit length and report turnaround with your assessor.' },
    ],
    related: ['fire-door-inspection', 'fire-alarm-installation-testing', 'fire-strategy-report'],
  },
  {
    slug: 'fire-door-inspection',
    name: 'Fire door inspection',
    icon: 'shield',
    label: 'Door-by-door report',
    summary: 'Check communal and flat entrance fire doors for defects in doors, frames, seals and closing mechanisms.',
    title: 'Fire Door Inspections London | Door-by-Door Report',
    description: 'Fire door inspection in London for blocks of flats, HMOs and workplaces. Door-by-door report on defects and repairs. Price confirmed before any visit.',
    heading: 'Fire Door Inspection in London for Blocks, HMOs and Workplaces',
    intro: 'Find out which fire doors need attention and why. We connect landlords, managing agents and employers with inspectors who can record the condition of communal doors and flat entrance doors.',
    inlineForm: true,
    benefits: ['A record for each door inspected', 'Defects and recommended actions listed', 'Price agreed before the visit'],
    deliverables: [
      { title: 'Door-by-door report', body: 'Each entry identifies the door and location, records the checks carried out and notes visible defects. Photos can be included where agreed.' },
      { title: 'Repair priorities', body: 'The report identifies defects that need repair, further investigation or possible replacement. Agree whether a return visit to check repairs is included.' },
      { title: 'Inspection history', body: 'Keep the report with door schedules and any manufacturer documentation. Confirm whether your provider also issues individual pass or fail records.' },
    ],
    topics: [
      { title: 'What the inspector checks', body: 'Checks can cover the leaf, frame, gaps, hinges, glazing, seals, closer and latch. Inspectors also record damage, alterations and doors that fail to close firmly into the frame.' },
      { title: 'Routine checks for blocks of flats', body: 'In relevant blocks in England with a top storey above 11 metres, communal fire doors must be checked at least every three months. The responsible person must use best endeavours to check flat entrance fire doors at least every 12 months.', source: doorGuidance },
      { title: 'Arrange access for the inspection', body: 'Provide your door count, plans or schedule, previous reports and a site contact. Where flat entrance doors are included, discuss how residents will be notified and how access attempts will be recorded.' },
      { title: 'What happens if a door has a defect?', body: 'Use the report to prioritise work with a competent contractor. Keep the repair record and arrange follow-up checks where recommended.' },
      { title: 'What affects the price', body: 'Door count, door types, inspection depth and access affect the quote. Confirm what happens if a visit is needed to reach doors that were inaccessible.' },
    ],
    faqs: [
      { question: 'Will I receive a fire door inspection certificate?', answer: 'Ask your inspector what is included. A door report records the findings on site, while manufacturer certification relates to the tested door set.' },
      { question: 'Who is responsible in a block of flats?', answer: 'The responsible person should identify who controls the communal areas and who is responsible for individual doors. Check the building arrangements and relevant leases.' },
      { question: 'Do routine checks replace a specialist inspection?', answer: 'Routine checks can spot visible maintenance problems. Questions about specification, fire resistance or significant defects may need a competent specialist.' },
      { question: 'How long will the inspection take?', answer: 'It depends on the number of doors, the type of inspection and access. A door list helps the provider estimate timing.' },
    ],
    related: ['fire-risk-assessment', 'fire-alarm-installation-testing', 'emergency-lighting'],
  },
  {
    slug: 'fire-extinguisher-servicing',
    name: 'Fire extinguisher servicing',
    icon: 'extinguisher',
    label: 'Service records',
    summary: 'Arrange inspection, servicing and labelling of portable fire extinguishers, with a record of the units checked.',
    title: 'Fire Extinguisher Servicing London | Service and Records',
    description: 'Fire extinguisher service in London for flats, HMOs, offices and shops. Each unit checked and labelled, with records for your files. Get a quote.',
    heading: 'Fire Extinguisher Servicing in London for Homes, HMOs and Businesses',
    intro: 'Keep track of which extinguishers have been serviced and which need attention. We connect you with an engineer to agree the unit list, maintenance work and service records before the visit.',
    benefits: ['Portable extinguishers checked and labelled as agreed', 'Service records for your fire log book', 'Repairs and replacements scoped separately'],
    deliverables: [
      { title: 'Service record and equipment list', body: 'The record identifies each extinguisher in scope, its location and the work carried out so you can track the equipment between visits.' },
      { title: 'Labels on serviced units', body: 'The engineer updates servicing information on the units as appropriate and identifies equipment that needs further attention.' },
      { title: 'Recommendations for next steps', body: 'Missing units, damage or unsuitable equipment are recorded. Agree costs before authorising repair, refill or replacement.' },
    ],
    topics: [
      { title: 'What a service covers', body: 'An engineer can check the extinguisher body, hose, seals, mounting and signage, as well as pressure or weight where relevant. The service needed depends on extinguisher type and condition.' },
      { title: 'How often to arrange servicing', body: 'Government guidance for offices and shops recommends regular checks and annual competent maintenance of firefighting equipment. Follow the arrangements for your building and the manufacturer’s instructions.', source: workplaceGuidance },
      { title: 'Extinguisher types and placement', body: 'Water, foam, powder, carbon dioxide and wet chemical units suit different risks. Have a competent provider review the hazards and the location of equipment before making changes.' },
      { title: 'Common faults and follow-up', body: 'An engineer may find corrosion, damage, missing seals, expired service labels, obstructed access or a unit that is discharged. Ask which equipment needs attention first and what the quote covers.' },
      { title: 'What affects the price', body: 'The number, type and location of units affect the cost, along with extended servicing or replacement. Share an asset list and photos of service labels if available.' },
    ],
    faqs: [
      { question: 'Do I get a certificate after servicing?', answer: 'The provider normally supplies a service record. Confirm whether it also issues a separate certificate and which units it lists.' },
      { question: 'How often should extinguishers be serviced?', answer: 'Annual service by a competent person is a common baseline for workplaces. The provider can confirm any additional service needed for the type and age of your equipment.' },
      { question: 'Can servicing and replacement happen at the same visit?', answer: 'Ask the engineer in advance. Replacement depends on the faults found, the equipment required and your approval of the cost.' },
    ],
    related: ['fire-risk-assessment', 'fire-alarm-installation-testing', 'emergency-lighting'],
  },
  {
    slug: 'fire-alarm-installation-testing',
    name: 'Fire alarm installation and testing',
    icon: 'flame',
    label: 'Installation and test records',
    summary: 'Plan a new fire alarm system, upgrade existing equipment or arrange testing and maintenance for your premises.',
    title: 'Fire Alarm Installation London | Installers and Testing',
    description: 'Fire alarm installation in London for flats, HMOs, offices and shops. Installers, testing and records for your system. Price confirmed before any visit.',
    heading: 'Fire Alarm Installation and Testing in London',
    intro: 'Arrange a new system, an upgrade or a service visit for your existing fire alarm. We connect landlords, managing agents and employers with a suitable engineer who can confirm the work and paperwork for your building.',
    benefits: ['Installation, upgrades and routine testing', 'Records for your fire log book', 'Scope and price agreed before work starts'],
    deliverables: [
      { title: 'Installation or commissioning records', body: 'For new work, confirm the documents supplied for design, installation and commissioning, along with operating instructions and any updated zone plan.' },
      { title: 'Testing and maintenance records', body: 'Keep the date, scope and result of each visit in the fire log book. Ask the engineer to note devices tested and any parts of the system that were inaccessible.' },
      { title: 'Faults and next actions', body: 'The provider records faults, repeat false alarms or battery and device issues, and recommends follow-up work where necessary.' },
    ],
    topics: [
      { title: 'What installation and testing include', body: 'New systems can involve detection, call points, sounders, a control panel and commissioning. An existing system visit can check agreed devices, panel indications, alarm signals and standby power.' },
      { title: 'Who needs a system?', body: 'The type of warning system depends on the building, how it is occupied and the fire risk assessment. Share relevant assessment findings, lease or licensing conditions and details of existing equipment.' },
      { title: 'Routine tests and engineer servicing', body: 'The GOV.UK guide for offices and shops gives weekly user tests and periodic maintenance by a competent person as examples. Agree a suitable programme for your site and keep the results.', source: workplaceGuidance },
      { title: 'How to prepare for a visit', body: 'Share panel details, zone charts and recent faults. Agree how occupants, reception or any alarm monitoring centre will be notified before testing takes place.' },
      { title: 'What affects the price', body: 'Building layout, system type, device count, cabling, access and whether you need an installation or maintenance visit all affect the quote.' },
    ],
    faqs: [
      { question: 'Will I get a certificate after installing a fire alarm?', answer: 'Ask the provider to specify which installation and commissioning records are included. Keep them with the operating instructions and fire log book.' },
      { question: 'Which alarm system does my building need?', answer: 'The design depends on the premises and its fire risk assessment. Share the building layout and any recommendations with the designer or installer.' },
      { question: 'What if the alarm gives repeated false alarms?', answer: 'Keep details of each event and arrange investigation with the maintainer. Record where it happened, when and what was going on in the area.' },
    ],
    related: ['fire-risk-assessment', 'emergency-lighting', 'smoke-heat-alarms'],
  },
  {
    slug: 'emergency-lighting',
    name: 'Emergency lighting installation and testing',
    icon: 'bolt',
    label: 'Test certificates and records',
    summary: 'Arrange installation, testing and fault investigation for the lighting used along emergency escape routes.',
    title: 'Emergency Lighting Installation London | Testing and Records',
    description: 'Emergency lighting installation and testing in London for flats, HMOs, offices and shops. Test certificates and records. Price confirmed before any visit.',
    heading: 'Emergency Lighting Installation and Testing in London',
    intro: 'Emergency lighting helps people find their way out when the mains lighting fails. We connect you with an engineer to agree installation, functional checks, full-duration tests or maintenance for your building.',
    inlineForm: true,
    benefits: ['New installations and routine testing', 'Test results and faults recorded', 'Price agreed before the visit'],
    deliverables: [
      { title: 'Emergency lighting test record', body: 'Keep a record of the fittings tested, locations, type of test, results and date. Ask whether the engineer also issues a certificate.' },
      { title: 'Installation and handover information', body: 'For new work, confirm the commissioning paperwork, system instructions and the information needed for future checks.' },
      { title: 'Fault list and recommendations', body: 'Failed fittings, battery issues and poor illumination can be identified for follow-up. Agree who is responsible for repairs, retesting and updating the log book.' },
    ],
    topics: [
      { title: 'Where to consider emergency lighting', body: 'Escape routes, stairs, changes in level, final exits and signs may need lighting when the normal supply fails. Requirements depend on the premises and its fire risk assessment.' },
      { title: 'Functional checks and duration tests', body: 'A short function test checks that fittings switch to their emergency supply. A full-duration test checks performance over the specified period. Plan testing around use of the building and battery recharge.', source: workplaceGuidance },
      { title: 'What happens when a fitting fails?', body: 'Record the location and result, arrange investigation and agree any temporary precautions with the responsible person. Keep the repair and retest results with the original entry.' },
      { title: 'What affects the price', body: 'The number of fittings, system type, access and whether the visit covers installation, testing or remedial work shape the quote. Share a layout or the last test record if available.' },
    ],
    faqs: [
      { question: 'Do I get a certificate after testing?', answer: 'Your engineer can provide a test record. Ask whether a separate certificate is included and which parts of the installation it covers.' },
      { question: 'How often is emergency lighting tested?', answer: 'Monthly functional checks and an annual full-duration test are commonly used. Confirm the maintenance programme for your system and premises.' },
      { question: 'Who is responsible for emergency lighting?', answer: 'The people responsible for fire safety should agree who arranges the checks, keeps records and follows up on faults, especially where a site is shared.' },
    ],
    related: ['fire-risk-assessment', 'fire-alarm-installation-testing', 'fire-door-inspection'],
  },
  {
    slug: 'smoke-heat-alarms',
    name: 'Smoke and heat alarms',
    icon: 'home',
    label: 'Installation and test records',
    summary: 'Arrange fitting, testing or replacement of smoke and heat alarms for homes, rental properties and shared houses.',
    title: 'Smoke and Heat Alarms London | Installation and Testing',
    description: 'Smoke alarm and heat alarms in London for landlords, HMOs and homeowners. Installation, testing and records. Price confirmed before any visit. Get a quote.',
    heading: 'Smoke and Heat Alarm Installation and Testing in London',
    intro: 'Plan an alarm installation or replace equipment that is faulty or out of date. We connect landlords, managing agents and homeowners with providers who can check the layout, existing alarms and records you need.',
    benefits: ['Smoke, heat and interlinked alarms', 'Installation, testing and replacement', 'Records agreed before the visit'],
    deliverables: [
      { title: 'Installation and test record', body: 'The record can identify the type, location and result of each alarm fitted or tested, including checks of any interconnection in scope.' },
      { title: 'Operating and maintenance information', body: 'Ask for instructions covering checks, the expected replacement date and what to do if the alarm signals a fault.' },
      { title: 'Replacement recommendations', body: 'An engineer can flag incompatible, damaged, faulty or expired devices and explain what work and equipment the quote includes.' },
    ],
    topics: [
      { title: 'Smoke alarms, heat alarms and interlinks', body: 'Smoke alarms respond to smoke. Heat alarms respond to temperature and may be appropriate where cooking fumes or steam cause unwanted alarms. Interlinked devices sound together where required by the design.' },
      { title: 'Landlord duties in England', body: 'For tenancies covered by the rules, landlords must provide a smoke alarm on each storey with living accommodation, check prescribed alarms on the day a new tenancy begins and repair or replace alarms found faulty after a report.', source: landlordGuidance },
      { title: 'Check the property and existing equipment', body: 'Share the number of floors, existing alarm locations, make and model, and whether the property is an HMO. The provider can check compatibility and any licensing or building requirements.' },
      { title: 'What affects the price', body: 'The number of alarms, power supply, type of interlink and whether cabling or fault investigation is needed affect the quote.' },
    ],
    faqs: [
      { question: 'Does a heat alarm replace a smoke alarm?', answer: 'The two detect different conditions. Choose the detector type and position for the room and the property’s requirements, with advice from a competent installer.' },
      { question: 'How often should I test my alarms?', answer: 'Follow the manufacturer’s testing guidance and keep any records needed for the tenancy or building. Investigate faulty alarms promptly.' },
      { question: 'What is the difference between wired and battery alarms?', answer: 'Mains-powered devices connect to the electrical supply and normally have backup power. Battery-powered devices use a battery as their main supply. Either type may support interlinking, depending on the model.' },
    ],
    related: ['fire-alarm-installation-testing', 'fire-risk-assessment', 'fire-door-inspection'],
  },
  {
    slug: 'fire-strategy-report',
    name: 'Fire strategy report',
    icon: 'document',
    label: 'Design report',
    summary: 'Commission a fire strategy for a new build, conversion or refurbishment, with the design assumptions and scope agreed upfront.',
    title: 'Fire Strategy Report London | Fire Strategy Plans',
    description: 'Fire strategy report in London for new builds, conversions and refurbishments. Written plan for building control and design teams. Get a quote.',
    heading: 'Fire Strategy Report in London for New Builds and Conversions',
    intro: 'Give the design team a clear record of how a building is intended to perform in a fire. We connect developers, architects and owners with suitable consultants and help agree the report scope and project stage before work starts.',
    inlineForm: true,
    benefits: ['Written design strategy and agreed plan annotations', 'For conversions, refurbishments and new buildings', 'Scope and price agreed before work starts'],
    deliverables: [
      { title: 'Written strategy for the design team', body: 'The report sets out building use, occupancy, escape arrangements and design assumptions. It can also cover detection, compartmentation, smoke control and fire service access within the agreed scope.' },
      { title: 'Plans and handover information', body: 'Confirm which drawings will be reviewed or marked up and what information will be suitable for handover. Agree how revisions and assumptions will be tracked.' },
      { title: 'A document for project discussions', body: 'The team can use the report to discuss proposals with building control and coordinate design decisions. Any separate submissions or sign-offs should be agreed at the start.' },
    ],
    topics: [
      { title: 'When to discuss a fire strategy', body: 'Bring the consultant in while the design can still change. Share the project stage, approval requirements, plans, proposed use and any known departures from standard guidance.', source: buildingGuidance },
      { title: 'Fire strategy and fire risk assessment', body: 'The strategy explains the proposed or existing design and its assumptions. A fire risk assessment evaluates the risks and precautions for premises in use and records actions for the responsible person.' },
      { title: 'Updating the strategy during the project', body: 'Review changes to layout, occupancy, compartmentation or proposed systems with the design team. Agree how the final report will reflect the building as delivered.' },
      { title: 'What affects the price', body: 'Building size, complexity, available drawings, specialist analysis, meetings and revision rounds affect the quote. Confirm which drawings and review stages are included.' },
    ],
    faqs: [
      { question: 'Is a fire strategy the same as a fire statement?', answer: 'They serve different purposes. Ask the project team whether you need a design strategy, a planning fire statement, a fire risk assessment or several documents.' },
      { question: 'What should I send for a quote?', answer: 'Send the latest drawings, intended use, building height, project stage, deadlines and any comments from the design team or building control.' },
      { question: 'Can the report be revised if the design changes?', answer: 'Discuss how revisions are handled before commissioning the report. Significant changes can require a further review of the assumptions and measures.' },
    ],
    related: ['fire-risk-assessment', 'fire-door-inspection', 'emergency-lighting'],
  },
];

export const fireHub = {
  title: 'Fire Safety Services London | Fire Protection Services',
  description: 'Fire safety and fire protection services in London for homes, landlords and businesses. Risk assessments, alarms, doors and extinguishers. Get a quote.',
  heading: 'Fire Safety in London: Risk Assessments, Alarms, Doors and Extinguishers',
  intro: 'Arrange fire safety assessments, inspections and maintenance from one place. London Fire Safety Group connects landlords, managing agents, homeowners and businesses with suitable professionals. We agree the scope and price before any work is booked.',
  benefits: [
    { icon: 'document', title: 'Reports and service records', description: 'For homes, managed buildings and businesses' },
    { icon: 'shield', title: 'Price confirmed before work', description: 'Agree the scope and quote upfront' },
    { icon: 'location', title: 'Fire safety services across London', description: 'Confirm availability for your postcode' },
  ],
  topics: [
    { title: 'What affects the cost of fire safety checks?', body: 'Price depends on the building’s size, use and layout, the number of doors or devices, access and the documentation you need. Compare quotes by what they include and ask about repairs or follow-up visits.' },
    { title: 'What do inspectors commonly find?', body: 'Common findings include doors that fail to close, gaps in fire stopping, incomplete test records, obstructed escape routes, failed lighting and overdue equipment servicing. The relevant report helps you prioritise follow-up.' },
    { title: 'How often should fire safety checks happen?', body: 'Review the fire risk assessment regularly and after significant changes. Alarm, lighting, extinguisher and door checks follow their own schedules, based on the premises, equipment and any specific legal duties.', source: workplaceGuidance },
    { title: 'Who is responsible under the Fire Safety Order?', body: 'The responsible person must assess and manage fire risk where the Order applies. In a shared premises, those with duties should identify their responsibilities and work together.', source: riskGuidance },
    { title: 'Fire Safety Act 2021', body: 'For multi-occupied residential buildings, the Act clarifies that the Fire Safety Order covers the structure, external walls and the flat entrance doors leading onto common parts.', source: { label: 'GOV.UK Fire Safety Act guidance', href: 'https://www.gov.uk/government/publications/fire-safety-act-2021' } },
    { title: 'Fire Safety (England) Regulations 2022', body: 'Additional duties apply to relevant multi-occupied residential buildings. Requirements such as resident information and fire door checks depend on the building.', source: doorGuidance },
  ] satisfies FireTopic[],
  faqs: [
    { question: 'Which fire checks does my property need?', answer: 'A fire risk assessment is a useful starting point for workplaces, HMOs and managed common areas. For a private home, start by checking the smoke and heat alarms. A new build or conversion may need a fire strategy.' },
    { question: 'Does a rented flat need its own fire risk assessment?', answer: 'For blocks of flats, the Fire Safety Order applies to the common parts, structure, external walls and flat entrance doors. Separate duties apply inside rented homes, including rules for smoke alarms.' },
    { question: 'How much does a fire safety inspection cost?', answer: 'The cost depends on the property, access and what you need checked. Share your postcode, building type and any previous reports so the scope and price can be agreed.' },
    { question: 'Who carries out the work?', answer: 'London Fire Safety Group connects you with a suitable provider. The assessor, inspector or engineer carries out the agreed work and issues the relevant records.' },
    { question: 'Can I arrange several checks for the same site?', answer: 'Yes. List the relevant services when you enquire. The providers, access needs and timing can then be agreed for each service.' },
  ] satisfies FireFaq[],
};

export const fireChooser: { title: string; body: string; services: FireSlug[] }[] = [
  { title: 'My own home or flat', body: 'Start with smoke and heat alarms. Share your layout and any existing alarms when asking about fitting or replacement.', services: ['smoke-heat-alarms'] },
  { title: 'An HMO or shared house', body: 'Start with a fire risk assessment and use its findings to plan alarm testing, fire door inspections and emergency lighting checks.', services: ['fire-risk-assessment', 'fire-alarm-installation-testing', 'fire-door-inspection', 'emergency-lighting'] },
  { title: 'A block of flats or managed building', body: 'Start with the fire risk assessment for the common parts and identify what checks are needed for entrance doors, shared alarms and escape lighting.', services: ['fire-risk-assessment', 'fire-door-inspection', 'emergency-lighting'] },
  { title: 'An office, shop or workplace', body: 'Use the assessment and the site’s fire log book to identify checks for fire alarms, extinguishers and emergency lighting.', services: ['fire-risk-assessment', 'fire-alarm-installation-testing', 'fire-extinguisher-servicing', 'emergency-lighting'] },
  { title: 'A new build, conversion or refurbishment', body: 'Discuss a fire strategy with the design team before the layout and fire safety measures are fixed.', services: ['fire-strategy-report'] },
];

export function getFireService(slug: string) {
  return fireServices.find(service => service.slug === slug);
}
