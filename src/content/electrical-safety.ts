type Resource = { label: string; href: string };
type Topic = { title: string; body: string; source?: Resource };
type Faq = { question: string; answer: string };

type ElectricalService = {
  slug: string;
  name: string;
  icon: string;
  deliverable: string;
  summary: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  benefits: string[];
  deliverables: Topic[];
  topics: Topic[];
  faqs: Faq[];
};

const landlordGuidance = {
  label: 'GOV.UK guidance for landlords',
  href: 'https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance',
};
const patGuidance = {
  label: 'HSE guidance on portable appliance testing',
  href: 'https://www.hse.gov.uk/ELECTRICITY/faq-portable-appliance-testing.htm',
};

export const electricalServices: ElectricalService[] = [
  {
    slug: 'residential-eicr',
    name: 'Residential EICR',
    icon: 'home',
    deliverable: 'Condition report',
    summary: 'Fixed wiring inspections for flats, houses and HMOs, with a written report on the condition of the installation.',
    title: 'EICR Certificate London | Landlord Electrical Safety Report',
    description: 'Arrange a residential EICR in London for a flat, house or HMO. Get a landlord electrical safety report and agree the price before the inspection.',
    heading: 'Residential EICR in London for landlords and homeowners',
    intro: 'Find out what condition your property’s wiring is in and what needs attention. We connect you with an electrician for an Electrical Installation Condition Report, often called an EICR certificate.',
    benefits: ['For flats, houses and HMOs', 'Faults graded by urgency', 'Scope and price agreed before the visit'],
    deliverables: [
      { title: 'A written condition report', body: 'The Electrical Installation Condition Report records what was inspected, what was tested and any agreed limitations.' },
      { title: 'A clear record of faults', body: 'Observations are coded by seriousness. The report gives an overall satisfactory or unsatisfactory outcome.' },
      { title: 'A date for the next check', body: 'Keep the report with your property records and use the recommended date to plan the next inspection.' },
    ],
    topics: [
      { title: 'What the electrician checks', body: 'The inspection covers the fixed installation within the agreed scope, including the consumer unit, earthing, bonding and circuits. Agree access to rooms and allow for brief interruptions to power.' },
      { title: 'Electrical safety duties for landlords', body: 'Landlords in England must arrange inspection and testing at least every five years, or sooner if the report specifies. Provide the report to tenants and follow the deadlines for any required work.', source: landlordGuidance },
      { title: 'What affects the cost', body: 'The number of circuits, property size, access and existing records shape the quote. Share the number of bedrooms and any previous EICR. Confirm how any remedial work will be priced.' },
    ],
    faqs: [
      { question: 'Is an EICR the same as a landlord electrical safety certificate?', answer: 'That is a common name for an Electrical Installation Condition Report. It records the condition of the fixed wiring within the agreed scope of the inspection.' },
      { question: 'What happens if the report is unsatisfactory?', answer: 'The electrician explains the coded observations and what needs prompt action or further investigation. Arrange required work and keep the written confirmation with your report.' },
      { question: 'Can I arrange an EICR before buying a home?', answer: 'Yes. Ask the owner or agent about access and share any existing reports with the electrician so the scope can be agreed in advance.' },
    ],
  },
  {
    slug: 'commercial-eicr',
    name: 'Commercial EICR',
    icon: 'building',
    deliverable: 'Condition report',
    summary: 'Fixed wiring tests for offices, shops and other business premises, planned around site access and operations.',
    title: 'Commercial EICR London | Electrical Testing for Businesses',
    description: 'Arrange a commercial EICR in London for an office, shop or business premises. Agree site access, testing scope and price before the visit.',
    heading: 'Commercial EICR in London for offices, shops and businesses',
    intro: 'Understand the condition of the fixed wiring at your premises. We connect you with an electrician and help agree the testing scope and access arrangements before the visit.',
    benefits: ['For offices, shops and commercial units', 'Planned around access and trading hours', 'Scope and price agreed before the visit'],
    deliverables: [
      { title: 'A commercial condition report', body: 'The report identifies the premises, distribution boards and circuits within scope, along with any limits agreed before testing.' },
      { title: 'Results and coded observations', body: 'See the test findings, the condition of the installation and observations that need attention or further investigation.' },
      { title: 'A record for your premises', body: 'Keep the report for maintenance planning and provide it to your landlord, insurer or other party when requested.' },
    ],
    topics: [
      { title: 'What fixed-wire testing covers', body: 'The agreed scope can include distribution boards, circuit wiring, earthing, bonding and protective devices. Check your lease or site responsibilities if you share the building.' },
      { title: 'Plan around your operations', body: 'Tell the electrician about trading hours, IT equipment and circuits that support critical operations. Discuss isolation, access and whether testing needs to take place in stages.' },
      { title: 'What affects the cost', body: 'The number of boards and circuits, site size, access and visit timing all affect the quote. Share any previous reports and say if the site has multiple units or floors.' },
    ],
    faqs: [
      { question: 'How often is a commercial EICR needed?', answer: 'The interval depends on the installation, the environment and how the premises are used. Check the last report and any insurer, lease or licensing requirements.' },
      { question: 'Will the power need to go off?', answer: 'Some testing requires circuits to be isolated. Agree which areas will be affected and when with the electrician before the visit.' },
      { question: 'Does a commercial EICR cover portable appliances?', answer: 'An EICR covers fixed wiring within the agreed scope. PAT testing covers portable equipment such as kettles, tools and extension leads.' },
    ],
  },
  {
    slug: 'pat-testing',
    name: 'PAT testing',
    icon: 'bolt',
    deliverable: 'Appliance register',
    summary: 'Portable appliance inspection and testing, with a record of the equipment covered and the results.',
    title: 'PAT Testing London | Certificate and Appliance Register',
    description: 'Arrange portable appliance testing in London for offices, shops, landlords and schools. Agree the list of items, reporting and price before the visit.',
    heading: 'PAT testing in London for businesses, landlords and schools',
    intro: 'Get a clear record of the portable electrical equipment checked at your premises. We connect you with a tester and agree the appliance list, reporting and price before the visit.',
    benefits: ['Appliance register with individual results', 'Reporting and labelling agreed upfront', 'Scope and price agreed before the visit'],
    deliverables: [
      { title: 'A PAT testing record', body: 'Your provider records who carried out the checks, when they took place and the results for equipment in scope.' },
      { title: 'An appliance register', body: 'Keep a list of the items covered, their locations and the outcome for each one. It gives you a starting point for future checks.' },
      { title: 'Clear results for each item', body: 'Agree any labelling requirements before the visit and ask your provider how failed items will be identified.' },
    ],
    topics: [
      { title: 'Which equipment can be checked?', body: 'Common items include kettles, computers, tools, chargers, extension leads and other equipment that plugs into the mains. Share a list of items and where they are kept.' },
      { title: 'How often to arrange checks', body: 'The type of equipment, how often it is moved and where it is used all affect the maintenance schedule. HSE guidance explains how to choose an approach based on risk.', source: patGuidance },
      { title: 'What affects the cost', body: 'Quotes are usually based on the number of items and any minimum visit charge. Give an approximate count and flag items that need special access or can only be unplugged at certain times.' },
    ],
    faqs: [
      { question: 'Is PAT testing a legal requirement every year?', answer: 'Workplace electrical equipment must be maintained to prevent danger. The law does not prescribe annual PAT testing for every item. The right checks and intervals depend on risk.' },
      { question: 'What happens when an appliance fails?', answer: 'Arrange for the item to be taken out of use and follow the provider’s advice on repair or replacement before returning it to service.' },
      { question: 'How is PAT testing different from an EICR?', answer: 'PAT checks portable electrical equipment. An EICR assesses fixed electrical wiring and associated equipment within the agreed scope.' },
    ],
  },
  {
    slug: 'consumer-unit-replacement',
    name: 'Consumer unit replacement',
    icon: 'shield',
    deliverable: 'Installation certificate',
    summary: 'Assess an ageing or faulty fuse box and agree the replacement, testing and certification your property needs.',
    title: 'Consumer Unit Replacement London | Installation and Certificate',
    description: 'Arrange a consumer unit or fuse box replacement in London. Agree the installation, testing, certification and price before any work begins.',
    heading: 'Consumer unit replacement in London',
    intro: 'Replacing an old fuse box starts with a check of the existing installation. We connect you with an electrician to agree the right consumer unit, testing and certification for your property.',
    benefits: ['Existing wiring assessed before the work', 'New consumer unit fitted and tested', 'Electrical Installation Certificate issued after the work'],
    deliverables: [
      { title: 'A fitted and tested consumer unit', body: 'The electrician selects the unit and protective devices for the installation, then fits, labels and tests the circuits in scope.' },
      { title: 'Electrical Installation Certificate', body: 'The certificate records the work and test results. Keep it with the rest of your electrical records for the property.' },
      { title: 'Building Regulations documentation', body: 'For notifiable domestic work in England, confirm who handles the notification and what compliance paperwork you will receive.', source: { label: 'GOV.UK guidance on Approved Document P', href: 'https://www.gov.uk/government/publications/electrical-safety-approved-document-p' } },
    ],
    topics: [
      { title: 'When to get the fuse box assessed', body: 'An EICR recommendation, signs of damage or changes to the property are reasons to ask an electrician to assess the existing unit and protective devices.' },
      { title: 'What happens on the day', body: 'The electrician agrees when power can be turned off and checks the existing wiring, earthing and bonding. Ask how long the interruption is likely to last and prepare for equipment that needs a continuous supply.' },
      { title: 'What affects the cost', body: 'The number of circuits, unit specification, access and any repairs to the existing installation affect the quote. Send any previous report so the electrician can review its recommendations.' },
    ],
    faqs: [
      { question: 'Does an old fuse box always need replacing?', answer: 'Age is one factor. An electrician can assess the condition of the unit, the protection it provides and the findings of any previous report.' },
      { question: 'Will I need additional work on the wiring?', answer: 'The initial assessment can identify faults that need attention before the upgrade. Ask the electrician to explain those findings and confirm what the quote includes.' },
      { question: 'What paperwork should I keep?', answer: 'Keep the Electrical Installation Certificate and any Building Regulations compliance paperwork that applies to the work.' },
    ],
  },
];

export const electricalHub = {
  title: 'Electrical Safety Inspection London | EICR and PAT Testing',
  description: 'Electrical safety inspections in London for homes, landlords and businesses. Compare EICR reports, PAT testing and consumer unit replacement.',
  heading: 'Electrical Safety in London: EICR, PAT Testing and Consumer Units',
  intro: 'EICR reports, PAT testing and consumer unit upgrades, arranged in one place. London Fire Safety Group connects landlords, managing agents, homeowners and businesses with suitable electricians for electrical safety inspections and upgrades. Scope and price are agreed before any visit.',
  benefits: [
    { icon: 'document', title: 'Reports and certificates', description: 'For landlords, homes and businesses' },
    { icon: 'shield', title: 'Price confirmed before any visit', description: 'Agree the scope and quote upfront' },
    { icon: 'location', title: 'Electrical services across London', description: 'Confirm availability for your postcode' },
  ],
  faqs: [
    { question: 'What’s the difference between an EICR and PAT testing?', answer: 'An EICR assesses a property’s fixed electrical installation. Portable appliance testing checks equipment such as kettles, tools and extension leads.' },
    { question: 'Which electrical safety document do I need?', answer: 'A landlord will usually need an EICR for fixed wiring. PAT testing provides a record for portable appliances. A consumer unit replacement is recorded on an Electrical Installation Certificate.' },
    { question: 'What affects the price of an electrical inspection?', answer: 'Property size, the number of circuits and access affect a fixed wiring inspection. PAT testing depends mainly on the item count. Agree the scope, paperwork and price before the visit.' },
    { question: 'Who carries out the work?', answer: 'London Fire Safety Group helps connect you with a provider. The electrician or tester carries out the work and issues the agreed report, record or certificate.' },
  ],
};

export const electricalChooser = [
  { prompt: 'I let, own or am buying a home', slug: 'residential-eicr', answer: 'Start with a residential EICR to understand the condition of the fixed wiring in a flat, house or HMO.' },
  { prompt: 'I manage a shop, office or business premises', slug: 'commercial-eicr', answer: 'Ask about a commercial EICR for the fixed wiring. Share your trading hours and any equipment that needs a continuous supply.' },
  { prompt: 'I need to check plug-in equipment', slug: 'pat-testing', answer: 'Choose PAT testing for portable items such as office equipment, tools, kettles and extension leads.' },
  { prompt: 'My fuse box is old or flagged on a report', slug: 'consumer-unit-replacement', answer: 'Ask an electrician to assess the existing consumer unit and quote for a replacement if one is needed.' },
];
