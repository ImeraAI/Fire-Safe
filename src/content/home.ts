export const serviceCards = [
  { title: 'Fire Risk Assessments, Alarms and Equipment', body: 'Fire risk assessments, fire doors, alarms, extinguishers, emergency lighting and fire strategy reports for homes, HMOs, blocks and workplaces.', href: '/fire-safety', action: 'Explore fire safety services', image: '/images/services-equipment.webp', icon: 'shield' },
  { title: 'Electrical Safety Testing and Upgrades', body: 'EICR reports for homes and businesses, portable appliance testing (PAT) and consumer unit replacement.', href: '/electrical-safety', action: 'Explore electrical safety', image: '/images/services-electrical.webp', icon: 'bolt' },
  { title: 'Gas Safety Checks and Alarms', body: 'Gas safety checks, landlord gas safety records and carbon monoxide alarms. Gas work goes to Gas Safe registered engineers.', href: '/gas-safety', action: 'Explore gas safety', image: '/images/services-gas.webp', icon: 'flame' },
  { title: 'Property Surveys and Safety Management', body: 'Asbestos management surveys and help organising safety checks across one building or a whole portfolio.', href: '/property-surveys', action: 'Explore property surveys', image: '/images/property-surveys-card-updated.webp', icon: 'building' },
];

export const certificateCards = [
  { title: 'Fire Risk Assessment', body: 'A written review of fire hazards, escape routes and existing precautions, with an action plan for the responsible person.', href: '/fire-safety/fire-risk-assessment', action: 'Explore fire risk assessment', icon: 'shield' },
  { title: 'Fire Door Inspection', body: 'Checks on door leaves, frames, seals and closers, with defects recorded in a door-by-door report.', href: '/fire-safety/fire-door-inspection', action: 'Explore fire door inspection', icon: 'document' },
  { title: 'Emergency Lighting Testing', body: 'Testing of the lights on escape routes, with results for your fire safety logbook.', href: '/fire-safety/emergency-lighting', action: 'Explore emergency lighting testing', icon: 'bolt' },
  { title: 'Fire Strategy Report', body: 'A written plan for fire safety in new builds, conversions and major changes to existing buildings.', href: '/fire-safety/fire-strategy-report', action: 'Explore fire strategy report', icon: 'document' },
  { title: 'Residential EICR', body: 'A report on the fixed wiring in a home. Arrange it at least every five years for rented homes covered by the rules, or sooner if specified.', href: '/electrical-safety/residential-eicr', action: 'Explore residential EICR', icon: 'circuit' },
  { title: 'Commercial EICR', body: 'Electrical inspection and a written condition report for offices, shops and other business premises.', href: '/electrical-safety/commercial-eicr', action: 'Explore commercial EICR', icon: 'building' },
  { title: 'PAT Testing', body: 'Inspection and testing of portable electrical appliances, with a record for each item tested.', href: '/electrical-safety/pat-testing', action: 'Explore PAT testing', icon: 'plug' },
  { title: 'Gas Safety Check and Landlord Record', body: 'The annual check of covered gas appliances and flues, with the record landlords give to tenants.', href: '/gas-safety/gas-safety-checks', action: 'Explore gas safety checks', icon: 'flame' },
  { title: 'Asbestos Management Survey', body: 'A survey to identify suspected asbestos materials and inform a register and management plan.', href: '/property-surveys/asbestos-management-survey', action: 'Explore asbestos surveys', icon: 'building' },
];

export const enquirySteps = [
  ['Tell Us About Your Property', 'Share the postcode, how the building is used and any earlier reports, such as a gas safety record, EICR or fire risk assessment.'],
  ['Identify the Checks You Need', 'We help work out which checks apply and which ones can be arranged together.'],
  ['Get Matched with Suitable Professionals', 'We look for providers who cover your area and property type. Gas work goes to Gas Safe registered engineers.'],
  ['Agree Scope and Price', 'Agree what’s included, access and the price before booking. Keep the resulting certificates and reports together.'],
];

export const audienceGuidance = {
  home: { title: 'Safety Checks for Homeowners and Residents', body: 'Keep smoke, heat and carbon monoxide alarms working. Arrange regular gas appliance maintenance and consider an electrical inspection about every ten years, or sooner if advised. One enquiry can cover several checks.' },
  landlord: { title: 'Landlord Safety Checks for Private Landlords and HMO Owners', body: 'Keep gas records, electrical reports and required alarms up to date. Check the additional fire safety duties for HMOs and any local licence conditions.' },
  manager: { title: 'Compliance for Agents and Block Managers', body: 'Bring building records, shared-area checks and open actions together. Property safety management helps you track one block or a portfolio.' },
  business: { title: 'Safety Checks for Businesses and Commercial Premises', body: 'Start with your fire risk assessment and the condition of your electrical installation. Consider alarm, lighting, extinguisher and portable equipment checks based on the risks and your insurer’s requirements.' },
};

export const reasons = [
  ['Support for Residential and Commercial Properties', 'Find a starting point for a flat, HMO, block or workplace.', 'building'],
  ['Access to Qualified Specialists', 'We explain who carries out each check and who issues the certificate or report.', 'shield'],
  ['Clear Communication and Coordination', 'Keep the property details, scope and next steps together from the first enquiry.', 'mail'],
  ['One Place for Multiple Safety Requirements', 'Ask about fire, gas, electrical and survey checks for the same property in one enquiry.', 'document'],
];

const landlordElectricalRules = 'https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance';
const alarmRules = 'https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants';

export const lawCards = [
  { title: 'Gas Safety Rules', body: 'Under the Gas Safety (Installation and Use) Regulations 1998, a Gas Safe registered engineer must check covered appliances and flues every 12 months. Give existing tenants the record within 28 days and new tenants a copy before they move in.', href: '/gas-safety/gas-safety-checks', label: 'Gas safety checks', source: 'https://www.hse.gov.uk/gas/domestic/faqlandlord.htm', sourceLabel: 'HSE guidance' },
  { title: 'Electrical Safety Rules', body: 'Arrange a fixed-wiring inspection at least every five years, or sooner if specified. Give tenants the report and complete required work within 28 days or the shorter period stated. Current enforcement guidance allows a penalty of up to £40,000 for specified breaches.', href: '/electrical-safety/residential-eicr', label: 'Residential EICR', source: landlordElectricalRules, sourceLabel: 'GOV.UK guidance' },
  { title: 'Fire Safety Rules', body: 'The responsible person must assess and regularly review fire risks where the Fire Safety Order applies. Qualifying blocks of flats also have regular fire door checks. Rented homes covered by the alarm rules need working smoke alarms and carbon monoxide alarms where required.', href: '/fire-safety/fire-risk-assessment', label: 'Fire risk assessments', source: 'https://www.gov.uk/government/publications/fire-safety-england-regulations-2022-fire-door-guidance/fire-safety-england-regulations-2022-fire-door-guidance', sourceLabel: 'GOV.UK fire door guidance' },
];

export const guideCards = [
  { title: 'Landlord Safety Certificates in London', body: 'Find the gas, electrical and fire checks that apply to your property.', href: '/resources/safety-guides#landlord-checklist' },
  { title: 'Fire Risk Assessment Cost in London', body: 'See how building use and assessment scope affect the quote.', href: '/resources/cost-guides#fire-risk-assessment' },
  { title: 'EICR Cost in London', body: 'Compare prices for homes and see how circuit count affects the cost.', href: '/resources/cost-guides#residential-eicr' },
  { title: 'Gas Safety Certificate Cost in London', body: 'See what a landlord gas safety record costs and what changes the price.', href: '/resources/cost-guides#gas' },
];

export const homeFaqs = [
  { question: 'What certificates do landlords need in London?', answer: 'Where the rules apply, keep a gas safety record, an Electrical Installation Condition Report (EICR) and an Energy Performance Certificate (EPC). Provide working smoke and carbon monoxide alarms as required. The current minimum EPC is generally E unless exempt, and a higher C-equivalent standard is planned for October 2030. HMOs and shared areas can have additional fire safety duties. Portable appliance checks depend on the risk and applicable requirements.', links: [['Landlord safety certificates guide', '/resources/safety-guides#landlord-checklist']] },
  { question: 'What is a landlord certificate?', answer: 'People use the term for several documents, including the annual gas safety record, EICR, EPC and any required fire risk assessment. Each has its own issuer and schedule. The landlord’s certificate under the Building Safety Act 2022 is a separate document about leaseholder protections and historical remediation costs.', links: [['GOV.UK guidance on the Building Safety Act certificate', 'https://www.gov.uk/guidance/mandatory-information-required-from-leaseholders-and-building-owners']] },
  { question: 'How often do landlord safety certificates need renewing?', answer: 'Arrange the gas safety check every 12 months where required. Have the fixed wiring checked at least every five years, or sooner if specified. An EPC usually lasts ten years. Review the fire risk assessment regularly and after significant changes, and test required alarms at the start of each new tenancy.', links: [['Safety check schedules', '/resources/safety-guides#at-a-glance']] },
  { question: 'What happens if a landlord does not have the right certificates?', answer: 'The consequences depend on the duty and the date of the breach. Councils can impose up to £40,000 for specified breaches of current electrical safety duties and up to £5,000 for failing to comply with an alarm remedial notice. Gas safety breaches can lead to prosecution. Missing documentation can also affect insurance and licensing.', links: [['Electrical safety enforcement', landlordElectricalRules], ['Alarm enforcement guidance', alarmRules]] },
  { question: 'How much do landlord safety checks cost in London?', answer: 'As a budgeting guide, allow about £80 to £120 for a landlord gas check, £130 to £350 for a residential EICR and from around £300 for a fire risk assessment. The building, scope and access affect the quote. Ask whether VAT, repairs or re-testing are included.', links: [['London cost guide', '/resources/cost-guides']] },
  { question: 'Who can issue a gas safety record or an EICR?', answer: 'A Gas Safe registered engineer issues a landlord gas safety record. An EICR needs a qualified person competent in inspection and testing. A fire risk assessment should be carried out by a competent person. Check the provider’s registration or qualifications for the work you’re booking.', links: [['Gas Safe Register', 'https://www.gassaferegister.co.uk/']] },
  { question: 'What extra certificates does an HMO need?', answer: 'Start with the gas, electrical and alarm duties that apply to the property. Check fire risk assessment duties for shared areas, including fire doors, emergency lighting and alarm testing where needed. Local licence conditions can add requirements, so check with your borough.', links: [['Checks for different property types', '/resources/safety-guides#property-checks']] },
];
