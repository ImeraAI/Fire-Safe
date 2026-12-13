export type GasTopic = { title: string; body: string; source?: { label: string; href: string } };
export type GasFaq = { question: string; answer: string; source?: GasTopic['source'] };

export const gasHubPath = '/gas-safety';

const landlordGasGuide = { label: 'HSE gas safety guidance for landlords', href: 'https://www.hse.gov.uk/gas/domestic/faqlandlord.htm' };
const landlordRecordGuide = { label: 'HSE guidance on gas safety records', href: 'https://www.hse.gov.uk/gas/landlords/gassaferecord.htm' };
const pipeworkGuide = { label: 'HSE guidance on appliances, flues and pipework', href: 'https://www.hse.gov.uk/gas/landlords/gasappliances.htm' };
const homeownerGuide = { label: 'HSE gas safety guidance for homeowners', href: 'https://www.hse.gov.uk/gas/domestic/faqownerocc.htm' };
const landlordAlarmGuide = {
  label: 'GOV.UK alarm guidance for landlords and tenants',
  href: 'https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants',
};
export const gasRegisterGuide = { label: 'Check Gas Safe registration', href: 'https://www.hse.gov.uk/gas/gas-safe-register-check.htm' };
export const gasEmergencyGuide = { label: 'Cadent gas emergency guidance', href: 'https://cadentgas.com/smell-gas' };
export const coEmergencyGuide = { label: 'NHS carbon monoxide guidance', href: 'https://www.nhs.uk/conditions/carbon-monoxide-poisoning/' };

export type GasService = {
  slug: 'gas-safety-check' | 'carbon-monoxide-alarms';
  route: 'gas-safety-checks' | 'carbon-monoxide-alarms';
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
  deliverables: GasTopic[];
  topics: GasTopic[];
  faqs: GasFaq[];
};

export const gasServices: [GasService, GasService] = [
  {
    slug: 'gas-safety-check',
    route: 'gas-safety-checks',
    name: 'Gas safety checks',
    icon: 'document',
    label: 'Landlord Gas Safety Record',
    photo: '/images/services-gas.webp',
    summary: 'Gas Safe registered engineers check the appliances and flues in scope and issue the relevant landlord record.',
    title: 'Gas Safety Certificate London | Landlord Gas Safety Check',
    description: 'Gas safety certificate in London for landlords and homeowners. Gas Safe registered engineers, landlord gas safety record, price confirmed before any visit.',
    heading: 'Gas Safety Checks and Landlord Gas Safety Records in London',
    intro: 'Arrange a gas safety check for a rented property or your own home. London Fire Safety Group connects landlords, letting agents and homeowners with Gas Safe registered engineers for checks on the appliances and flues agreed before the visit.',
    inlineForm: true,
    benefits: ['Landlord Gas Safety Record for eligible rental properties', 'Gas Safe registration and appliance categories can be checked before work', 'Scope and price agreed before the visit'],
    deliverables: [
      { title: 'Landlord Gas Safety Record', body: 'Also called a gas safety certificate or CP12, this record shows that the required appliances and flues were checked at the property.' },
      { title: 'Results for the appliances and flues checked', body: 'The record gives the address, date and engineer’s registration details. It lists the items checked, safety defects found and any action taken.', source: landlordRecordGuide },
      { title: 'A record to share with tenants', body: 'For tenancies covered by the rules, give existing tenants a copy within 28 days and new tenants a copy before they move in. Keep the records for at least two years.', source: landlordGasGuide },
    ],
    topics: [
      { title: 'Who needs an annual gas safety check?', body: 'Landlords must arrange an annual check of the gas appliances and flues they provide for tenants, where the regulations apply. For owner-occupied homes, HSE recommends regular checks and maintenance by a Gas Safe registered engineer.', source: landlordGasGuide },
      { title: 'What the engineer checks', body: 'The engineer assesses safe operation, flue performance, ventilation and relevant safety devices. Landlords also have a separate duty to maintain installation pipework. Ask whether any pipework tests are included in your visit.', source: pipeworkGuide },
      { title: 'What happens if a fault is found?', body: 'The engineer records the finding and explains the action needed. Follow their instructions for any appliance identified as unsafe and keep any written follow-up with the original record.', source: landlordRecordGuide },
      { title: 'What if the record is overdue or access is difficult?', body: 'Arrange the check promptly. Agree a visit with the tenant and keep a record of reasonable access attempts if needed. Check the latest record before a new tenancy begins.', source: landlordGasGuide },
      { title: 'What affects the price?', body: 'The number and type of appliances, flue access and the work requested affect the quote. Confirm which appliances and records are included, and whether you also want a boiler service.' },
    ],
    faqs: [
      { question: 'How long does a Landlord Gas Safety Record last?', answer: 'Landlords normally need to arrange a check every 12 months. HSE explains how the renewal window works if the check is done shortly before its due date.', source: landlordGasGuide },
      { question: 'Is a gas safety check the same as a boiler service?', answer: 'A gas safety check assesses whether the appliances and flues in scope are safe to use. A boiler service is a maintenance visit. Confirm both in the scope if you want them together.' },
      { question: 'Will I receive the record if an appliance fails?', answer: 'The engineer should issue the record after completing the required checks and include any safety defect and action. Keep evidence of repairs or further checks separately.', source: landlordRecordGuide },
      { question: 'What should I send for a quote?', answer: 'Share the postcode, property type, appliance list and previous record if available. Flag restricted access and any deadline for a tenancy or renewal.' },
    ],
  },
  {
    slug: 'carbon-monoxide-alarms',
    route: 'carbon-monoxide-alarms',
    name: 'Carbon monoxide alarms',
    icon: 'shield',
    label: 'Installation and test records',
    photo: '/images/services-cabinet.webp',
    summary: 'Arrange carbon monoxide alarm installation, testing or replacement and ask for a record for the property.',
    title: 'Carbon Monoxide Alarm Installation London | Testing',
    description: 'Carbon monoxide alarm installation and testing in London for landlords, HMOs and homeowners. Installation record. Price confirmed before any visit.',
    heading: 'Carbon Monoxide Alarm Installation and Testing in London',
    intro: 'Carbon monoxide (CO) has no colour or smell. A working alarm can warn people when it is detected. Arrange installation, testing or replacement for a home or rental property, with the scope and price agreed before the visit.',
    benefits: ['Alarms installed, tested or replaced as agreed', 'Installation and test records for your property', 'Advice on routine checks and replacement'],
    deliverables: [
      { title: 'Installation and test record', body: 'Confirm that the record will list the alarm model, location, date and checks carried out. Ask whether the property record includes alarms already in place.' },
      { title: 'Routine testing instructions', body: 'Keep the manufacturer’s instructions and ask the installer to explain the test button, warning patterns and end-of-life date.' },
      { title: 'Advice on replacement', body: 'Ask which alarms need replacing because they are missing, faulty, out of date or unsuitable for their location.' },
    ],
    topics: [
      { title: 'Where to position an alarm', body: 'Identify the rooms with fuel-burning appliances, then use the alarm manufacturer’s positioning instructions. The room, appliance and detector model can all affect where it should go.', source: landlordAlarmGuide },
      { title: 'Testing and replacing alarms', body: 'Use the test button as often as the manufacturer recommends. Follow the instructions for a fault or low-battery signal, and replace the alarm at the end of its stated life.' },
      { title: 'Which type of alarm to choose', body: 'Options include sealed-battery and mains-powered alarms. GOV.UK recommends choosing a model that meets BS 50291 and suits the building and residents, including any additional alerting needs.', source: landlordAlarmGuide },
      { title: 'Landlord duties in England', body: 'For tenancies covered by the rules, provide a CO alarm in each room used as living accommodation with a fixed combustion appliance other than a gas cooker. Check prescribed alarms on the day a new tenancy begins and repair or replace alarms found faulty after a report.', source: landlordAlarmGuide },
      { title: 'What affects the price?', body: 'The number of rooms, the type of alarm and any wiring, replacement or record requirements affect the quote. Send details of existing alarms and fuel-burning appliances.' },
    ],
    faqs: [
      { question: 'Do carbon monoxide alarms replace gas safety checks?', answer: 'An alarm gives a warning. Appliance checks and maintenance address faults that can produce carbon monoxide, so keep both up to date.' },
      { question: 'How do I check whether my alarm is working?', answer: 'Follow the manufacturer’s test-button instructions, read any fault indicator and check the replacement date. Arrange replacement or advice if the alarm is faulty or expired.' },
      { question: 'Why is my carbon monoxide alarm chirping?', answer: 'Signal patterns vary by model. Check the manual for low-battery, fault and end-of-life signals. If you suspect carbon monoxide, go outside and follow the emergency guidance above.' },
      { question: 'Do I need a carbon monoxide alarm in a rented home?', answer: 'In England the requirement applies to rooms used as living accommodation with a fixed combustion appliance other than a gas cooker, for tenancies covered by the regulations.' },
    ],
  },
];

export const gasHub = {
  title: 'Gas Safety Services London | Landlords, Homes and CO Alarms',
  description: 'Gas safety checks and carbon monoxide alarms in London with Gas Safe registered engineers. Landlord records. Price confirmed before any visit.',
  heading: 'Gas Safety Services in London with Gas Safe Registered Engineers',
  intro: 'Arrange gas safety checks and carbon monoxide alarm services from one place. London Fire Safety Group connects landlords, managing agents and homeowners with suitable providers, with the scope and price agreed before the visit.',
  benefits: [
    { icon: 'document', title: 'Gas safety records', description: 'For landlords and property managers' },
    { icon: 'shield', title: 'Gas Safe registration', description: 'Check the engineer before gas work' },
    { icon: 'location', title: 'Gas safety across London', description: 'Confirm availability for your postcode' },
  ],
  topics: [
    { title: 'Landlord gas safety duties', body: 'Arrange a check of the appliances and flues you provide every 12 months, keep the gas safety record and share it with tenants. Installation pipework also needs safe maintenance.', source: landlordGasGuide },
    { title: 'Gas safety in an owner-occupied home', body: 'HSE recommends regular checks and maintenance of your gas appliances. Ask the engineer to confirm the relevant appliance categories on their Gas Safe ID card.', source: homeownerGuide },
    { title: 'Carbon monoxide alarms in rented homes', body: 'Check which rooms need an alarm under the rules for England. Follow the manufacturer’s test instructions and replace alarms when they reach the end of their stated life.', source: landlordAlarmGuide },
    { title: 'Common issues found during a visit', body: 'An engineer may identify a damaged flue, inadequate ventilation or unsafe appliance operation. Missing records and alarms that are faulty or out of date are also worth flagging when you enquire.' },
    { title: 'What affects the cost?', body: 'The number of appliances or alarms, access, visit timing and any additional maintenance affect the quote. Confirm the paperwork included and agree any repair costs separately.' },
  ] satisfies GasTopic[],
  faqs: [
    { question: 'What document do landlords receive?', answer: 'The engineer issues a Landlord Gas Safety Record, commonly called a gas safety certificate or CP12. It lists what was checked and the findings.' },
    { question: 'How often is a gas safety check required?', answer: 'Landlords normally arrange checks every 12 months for the appliances and flues they provide. Homeowners can follow HSE advice and the appliance manufacturer’s maintenance instructions.' },
    { question: 'Who carries out the work?', answer: 'London Fire Safety Group helps you find the relevant provider. A Gas Safe registered engineer carries out the gas safety check and issues the record. Ask to see their ID card and verify that it covers the work.' },
    { question: 'What if I have a gas emergency?', answer: 'Leave the property and use the National Gas Emergency Service number in the emergency notice above. The quote form is for routine enquiries.' },
  ] satisfies GasFaq[],
};

export const gasChooser = [
  { title: 'I let a property with gas appliances', body: 'Arrange the annual check and request a Landlord Gas Safety Record for the property.', service: gasServices[0] },
  { title: 'My gas safety record is due or I own my home', body: 'Ask about a gas safety check. Share the appliance list and any previous record so the provider can agree the scope.', service: gasServices[0] },
  { title: 'I need a CO alarm fitted, tested or replaced', body: 'Share the type and location of the fuel-burning appliances, any existing alarms and whether the property is rented.', service: gasServices[1] },
];
