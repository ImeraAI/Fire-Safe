type Resource = { label: string; href: string };
export type SurveyTopic = { title: string; body: string; source?: Resource };
type SurveyFaq = { question: string; answer: string };

export type SurveyService = {
  slug: 'asbestos-management-survey' | 'property-safety-management';
  name: string;
  icon: string;
  label: string;
  photo: string;
  summary: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  inlineForm?: boolean;
  benefits: string[];
  deliverables: SurveyTopic[];
  topics: SurveyTopic[];
  faqs: SurveyFaq[];
};

const asbestosDuty = { label: 'HSE guidance on the duty to manage asbestos', href: 'https://www.hse.gov.uk/asbestos/duty/check.htm' };
const asbestosSurveys = { label: 'HSE guidance on asbestos survey types', href: 'https://www.hse.gov.uk/asbestos/duty/arrange-asbestos-survey.htm' };
const asbestosPlan = { label: 'HSE guidance on asbestos management plans', href: 'https://www.hse.gov.uk/asbestos/duty/asbestos-management-plan.htm' };
const asbestosProviders = { label: 'HSE guidance on choosing a surveyor', href: 'https://www.hse.gov.uk/asbestos/analysts-surveyors.htm' };
const landlordSafety = { label: 'GOV.UK landlord safety responsibilities', href: 'https://www.gov.uk/private-renting/your-landlords-safety-responsibilities' };
const electricalSafety = { label: 'GOV.UK electrical safety inspection intervals', href: 'https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance' };

export const surveyServices: [SurveyService, SurveyService] = [
  {
    slug: 'asbestos-management-survey',
    name: 'Asbestos management survey',
    icon: 'document',
    label: 'Survey report and register',
    photo: '/images/services-plans.webp',
    summary: 'Record confirmed or presumed asbestos-containing materials and their condition in buildings in normal use.',
    title: 'Asbestos Survey London | Management Survey and Register',
    description: 'Asbestos management survey in London for commercial buildings, landlords and shared areas. Survey report and asbestos register. Price confirmed first.',
    heading: 'Asbestos Management Survey in London',
    intro: 'Buildings constructed or refurbished before 2000 may contain asbestos. We connect owners, agents and employers with surveyors who can inspect an agreed area and report on confirmed or presumed asbestos-containing materials.',
    inlineForm: true,
    benefits: ['Written survey report and asbestos register information', 'Survey scope and any laboratory analysis agreed upfront', 'Price agreed before the visit'],
    deliverables: [
      { title: 'Survey report', body: 'The report records the areas inspected, restrictions on access, confirmed or presumed materials and any laboratory findings. Ask whether marked-up plans and photos are included.' },
      { title: 'Asbestos register', body: 'Agree whether your provider supplies a completed register or the findings needed to create or update one. The register should make material locations and their condition clear.' },
      { title: 'Recommendations for the dutyholder', body: 'The findings help you decide what needs monitoring, further investigation or specialist attention. Share the relevant records with anyone who might disturb the materials.', source: asbestosPlan },
    ],
    topics: [
      { title: 'Who needs a management survey?', body: 'The duty to manage asbestos covers non-domestic premises and common parts of multi-occupied residential premises. Who holds the duty depends on responsibility for maintenance or repair and, where relevant, who controls the premises.', source: asbestosDuty },
      { title: 'Management survey or survey before building work?', body: 'A management survey helps you plan for occupation and routine maintenance. If refurbishment or demolition could disturb hidden materials, agree a more intrusive survey for the affected areas before work starts.', source: asbestosSurveys },
      { title: 'Survey scope and laboratory analysis', body: 'Share building plans, previous surveys, known materials and access restrictions. Ask the surveying organisation about its UKAS accreditation and which accredited laboratory will analyse any samples.', source: asbestosProviders },
      { title: 'What happens after the survey?', body: 'Use the findings to update the register and management plan. Agree who monitors the materials, how contractors get the information, and how records will be reviewed after damage, changes or building work.', source: asbestosPlan },
      { title: 'What affects the price?', body: 'Building size, layout, survey type, access and the number of samples affect the quote. Ask which areas, laboratory fees, register information and report turnaround are included.' },
    ],
    faqs: [
      { question: 'Is an asbestos survey always a legal requirement?', answer: 'The duty is to manage asbestos where the regulations apply. A competent survey is often the way to establish what is present, especially where existing information is missing or incomplete.' },
      { question: 'Can a management survey be used before refurbishment?', answer: 'It helps with ongoing management. If the work could disturb hidden materials, ask a competent surveyor to confirm the required refurbishment or demolition survey before work starts.' },
      { question: 'Does a positive result mean the asbestos must be removed?', answer: 'The next step depends on the material, its condition and whether it could be disturbed. The dutyholder should follow competent advice on managing it in place or arranging specialist work.' },
      { question: 'How often should an asbestos register be reviewed?', answer: 'Keep it current and use the management plan to schedule checks. Update it when materials are damaged, removed or identified, and review it when the building or planned work changes.' },
      { question: 'Is a sample test the same as a survey?', answer: 'A test gives a result for that sample. A survey records the areas inspected, material locations, condition and limitations across the agreed scope.' },
    ],
  },
  {
    slug: 'property-safety-management',
    name: 'Property safety management',
    icon: 'building',
    label: 'Safety records and renewals',
    photo: '/images/services-surveyor.webp',
    summary: 'Plan fire, electrical, gas and survey checks for one building or a portfolio, with reports and due dates organised by property.',
    title: 'Property Safety Management London | Landlord Safety Checks',
    description: 'Property safety management in London for landlords, agents and block managers. Safety checks, certificates and renewals in one place. Price confirmed first.',
    heading: 'Property Safety Management in London for Landlords and Agents',
    intro: 'See what has been checked, what is due and who needs to take the next step. We help landlords, managing agents and block managers coordinate safety checks and organise records for individual buildings or a portfolio.',
    benefits: ['A schedule matched to each property', 'Certificates and reports organised by address', 'Scope and responsibilities agreed upfront'],
    deliverables: [
      { title: 'Property-by-property schedule', body: 'See the checks agreed for each address, existing records, upcoming review or renewal dates and any outstanding actions.' },
      { title: 'Certificates and reports', body: 'The provider who carries out each check issues its paperwork. Agree how the documents will be shared and kept with the relevant property record.' },
      { title: 'Clear follow-up responsibilities', body: 'Identify who arranges access, reviews findings and leads on repairs or retesting. Confirm who keeps the schedule up to date.' },
    ],
    topics: [
      { title: 'Who the service is for', body: 'Use it to organise checks for one rented home, several properties, the common parts of a block or commercial premises. Begin with the addresses, building use, named contacts and current reports.' },
      { title: 'Which checks can be coordinated?', body: 'The scope can include fire risk assessments and equipment checks, EICRs and appliance testing, landlord gas safety checks, alarm work and asbestos management surveys. The appropriate mix depends on the premises.' },
      { title: 'How renewal dates are tracked', body: 'Each property follows its own obligations and report recommendations. For rented homes in scope, track fixed electrical checks at least every five years or sooner if specified. Record annual gas checks where required, fire risk assessment reviews and asbestos monitoring separately.', source: electricalSafety },
      { title: 'Who remains responsible?', body: 'Coordination helps arrange visits and organise evidence. The landlord, dutyholder or responsible person still needs to understand their duties and act on the findings.', source: landlordSafety },
      { title: 'When a check finds a problem', body: 'Log the finding and deadline, agree who will appoint a competent contractor and keep the completion or retest evidence with the original report. Quote repairs separately where needed.' },
      { title: 'What affects the price?', body: 'The number of addresses, checks, existing records and level of coordination all affect the quote. Confirm which provider visits, reporting and follow-up are included.' },
    ],
    faqs: [
      { question: 'Does this include managing tenants, rent or lettings?', answer: 'The service covers safety checks, records and renewals. It can work alongside your existing letting agent or property manager.' },
      { question: 'Can you coordinate checks across several properties?', answer: 'Yes. Start with a property list, existing paperwork and priority deadlines. Agree the checks, access and provider availability for each address.' },
      { question: 'Do I get a single compliance certificate?', answer: 'Each provider issues the relevant report or certificate for its own work. These can be organised against the same address and tracked in one schedule.' },
      { question: 'Can I start with checks I have already completed?', answer: 'Yes. Share current reports and any open actions. The initial review can help identify records you already have and checks or follow-up still needed.' },
    ],
  },
];

export const surveysHub = {
  title: 'Property Surveys London | Asbestos and Safety Management',
  description: 'Asbestos management surveys and property safety management in London for landlords, agents and businesses. Price confirmed before any visit.',
  heading: 'Property Surveys and Safety Management in London',
  intro: 'Arrange an asbestos management survey or bring your property safety checks into one schedule. London Fire Safety Group connects landlords, managing agents and businesses with suitable surveyors and safety providers, with scope and price agreed before the visit.',
  benefits: [
    { icon: 'document', title: 'Reports and registers', description: 'Keep survey findings and records together' },
    { icon: 'building', title: 'One building or a portfolio', description: 'Plan the checks each property needs' },
    { icon: 'location', title: 'Property surveys across London', description: 'Confirm availability for your postcode' },
  ],
  topics: [
    { title: 'Does the duty to manage asbestos apply?', body: 'It applies to non-domestic premises and common parts of multi-occupied residential premises. Check maintenance and repair responsibilities to establish who holds the duty.', source: asbestosDuty },
    { title: 'How often do checks need reviewing?', body: 'Keep the asbestos register and management plan current. If work is planned, confirm the appropriate survey before it starts. Keep separate renewal and review dates for each safety check.', source: asbestosPlan },
    { title: 'Common gaps to look for', body: 'Start with missing surveys, outdated registers, overdue renewals and reports stored in different places. Record who needs to act on each finding.' },
    { title: 'What affects the quote?', body: 'Survey quotes depend on the building, the survey type, access and laboratory work. For portfolio coordination, share the number of addresses and checks and the support you need.' },
  ] satisfies SurveyTopic[],
  faqs: [
    { question: 'Which property survey do I need?', answer: 'For a building in normal use, ask about a management survey. If building work may disturb hidden materials, discuss a refurbishment or demolition survey with a competent surveyor before starting.' },
    { question: 'Who is responsible for asbestos in a block of flats?', answer: 'For the common parts, check who has responsibility for maintenance and repair. A managing agent can act on behalf of the dutyholder, who retains their legal responsibilities.' },
    { question: 'What does property safety management cover?', answer: 'It can include coordinating fire, electrical, gas and survey checks and organising reports, renewal dates and actions for each building.' },
    { question: 'Who carries out the work?', answer: 'London Fire Safety Group helps connect you with a suitable provider. The provider carries out the agreed work and issues the report or records.' },
  ] satisfies SurveyFaq[],
};

export const surveyChooser = [
  { title: 'I manage an older commercial building or shared block', body: 'Check the existing asbestos records. A management survey can help identify gaps for areas in normal use.', service: surveyServices[0] },
  { title: 'I am planning refurbishment or demolition', body: 'Tell the surveyor what materials or areas could be disturbed. Confirm the correct survey type before work starts.', service: surveyServices[0] },
  { title: 'I need to organise checks or track renewals', body: 'Property safety management can put existing reports, upcoming checks and follow-up actions into one schedule.', service: surveyServices[1] },
];
