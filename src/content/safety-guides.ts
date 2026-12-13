export const propertyChecks = [
  ['Private rented home', 'Gas safety check every 12 months where gas safety duties apply, an EICR at least every five years, smoke alarms on every storey used as living accommodation, carbon monoxide alarms where required, and an EPC rated E or above where the minimum standard applies, unless exempt.'],
  ['House in multiple occupation (HMO)', 'The applicable rented-home checks plus a fire risk assessment for shared areas. Fire doors, emergency lighting and alarm testing may also be needed. Check the council’s licence conditions.'],
  ['Block of flats (shared areas)', 'Fire risk assessment and suitable fire door checks, plus emergency lighting and fire alarm testing where fitted. Check for asbestos management duties in applicable buildings.'],
  ['Shop, office or other business', 'Fire risk assessment, with alarms, extinguishers and emergency lighting as needed. Maintain fixed wiring and portable equipment safely and check whether asbestos management applies.'],
  ['Owner-occupied home', 'Keep suitable smoke, heat and carbon monoxide alarms working. Arrange regular gas appliance maintenance and consider an electrical inspection about every ten years, or earlier if advised.'],
];

export const inspectionChecks = [
  ['Gas safety check', 'Every 12 months where required', 'Gas Safe registered engineer', 'Landlord Gas Safety Record'],
  ['Residential EICR', 'At least every five years for covered rented homes, or sooner if specified', 'Qualified person competent in inspection and testing', 'Electrical Installation Condition Report'],
  ['Fire risk assessment', 'Review regularly and after significant changes', 'Responsible person or competent assessor', 'Written assessment and action plan'],
  ['Fire door inspection', 'Quarterly for communal doors and best endeavours annually for flat entrance doors in qualifying blocks above 11 m', 'Responsible person or competent inspector, depending on scope', 'Door-by-door check records or inspection report'],
  ['Fire alarm', 'Typically a weekly call-point test and six-monthly servicing', 'Designated tester and competent service engineer', 'Test or service record'],
  ['Emergency lighting', 'Typically monthly function tests and an annual full-duration test', 'Designated tester and competent engineer', 'Test record and logbook entry'],
  ['Fire extinguishers', 'Typically annual servicing', 'Competent engineer', 'Service record and labels'],
  ['PAT testing', 'Risk-based schedule with no blanket annual requirement', 'Competent tester', 'Test record for each item tested'],
  ['Asbestos management survey', 'Survey as needed. Review the management plan and register at least annually where the duty applies', 'Competent surveyor and an accredited laboratory for samples', 'Survey report to inform the asbestos register'],
];

export const landlordChecklist = [
  ['Gas safety record', 'Arrange a check every 12 months where required. Give existing tenants the record within 28 days of the check and new tenants a copy before they move in.'],
  ['Electrical report (EICR)', 'Arrange an inspection at least every five years, or sooner if the report specifies. Give tenants the report and complete required remedial work within 28 days or the shorter period stated.'],
  ['Energy Performance Certificate (EPC)', 'An EPC usually lasts ten years. Where minimum energy standards apply, aim for rating E or above unless you have a valid exemption. The government plans a higher standard equivalent to EPC C from October 2030.'],
  ['Smoke and carbon monoxide alarms', 'Fit a smoke alarm on each storey used as living accommodation. Fit a CO alarm in any room used as living accommodation that contains a fixed combustion appliance, excluding gas cookers. Check the required alarms at the start of each new tenancy.'],
  ['Fire risk assessment', 'Check the duties that apply to HMOs and the shared areas of multi-occupied residential buildings. Record and regularly review any required assessment.'],
  ['Records and renewals', 'Keep copies of certificates, inspection reports and evidence of remedial work. Set reminders before the next due dates.'],
];

export const safetyGuideGroups = [
  {
    id: 'fire', title: 'Fire Safety Guides', icon: 'shield', hub: '/fire-safety', hubLabel: 'Explore fire safety services',
    guides: [
      {
        title: 'Fire Risk Assessment', href: '/fire-safety/fire-risk-assessment',
        body: 'A fire risk assessment looks at hazards, escape routes and existing precautions. The responsible person must arrange one where the fire safety rules apply, including most non-domestic premises and common parts of multi-occupied buildings. Review it regularly and after significant changes. You receive a written assessment and action plan.',
      },
      {
        title: 'Fire Door Inspection', href: '/fire-safety/fire-door-inspection',
        body: 'Fire doors slow the spread of fire and smoke along escape routes. In qualifying blocks of flats with a top storey more than 11 metres above ground, check communal doors at least quarterly and use best endeavours to check flat entrance doors annually. Elsewhere, follow the applicable duties and assessment. A technical inspection records defects and recommended repairs door by door.',
      },
      {
        title: 'Fire Extinguisher Servicing', href: '/fire-safety/fire-extinguisher-servicing',
        body: 'Keep extinguishers in working order with regular visual checks and servicing by a competent person, typically once a year. Many water, foam and powder units have an extended service around five years. CO₂ units commonly need an overhaul around ten years. Confirm the schedule for the equipment and keep the service record and labels.',
      },
      {
        title: 'Fire Alarm Installation and Testing', href: '/fire-safety/fire-alarm-installation-testing',
        body: 'Fire alarms give people early warning. For a typical commercial system, test a different manual call point each week and arrange servicing by a competent person at least every six months. For a new system, ask for the design, installation and commissioning documents at handover.',
      },
      {
        title: 'Emergency Lighting', href: '/fire-safety/emergency-lighting',
        body: 'Emergency lighting illuminates escape routes if the mains power fails. Typical schedules include a short monthly function test and an annual full-duration test, often three hours. Keep the results in the logbook and ask for handover documentation for a new system.',
      },
      {
        title: 'Smoke and Heat Alarms', href: '/fire-safety/smoke-heat-alarms',
        body: 'Smoke alarms suit circulation spaces such as hallways and landings. Heat alarms are recommended for kitchens. Relevant landlords in England must provide a smoke alarm on every storey used as living accommodation and check required alarms work at the start of a new tenancy. Interlinked alarms sound together when one activates.',
      },
      {
        title: 'Fire Strategy Report', href: '/fire-safety/fire-strategy-report',
        body: 'A fire strategy sets out how the building design addresses fire safety. It can support building control submissions for new buildings, conversions and major changes. A fire risk assessment deals with hazards and precautions in a building already in use.',
      },
    ],
  },
  {
    id: 'electrical', title: 'Electrical Safety Guides', icon: 'bolt', hub: '/electrical-safety', hubLabel: 'Explore electrical safety services',
    guides: [
      {
        title: 'Residential EICR', href: '/electrical-safety/residential-eicr',
        body: 'An EICR reports on the condition of fixed wiring. Landlords covered by the rules in England need an inspection at least every five years, or sooner if specified. C1 and C2 observations make the report unsatisfactory. Under the current reporting standard, C3 recommends improvement and FI advises further investigation. If you have an older report, check the requirements recorded by the inspector.',
      },
      {
        title: 'Commercial EICR', href: '/electrical-safety/commercial-eicr',
        body: 'Businesses must keep electrical installations safe. An EICR records their condition and any faults. About five years for offices and shops and three years for some industrial premises are common starting points. Agree a schedule based on the installation, use, previous findings and any lease or insurance requirements.',
      },
      {
        title: 'PAT Testing', href: '/electrical-safety/pat-testing',
        body: 'Portable appliance testing helps check the safety of items such as kettles, tools and extension leads. Set a schedule based on what is used, how it is handled and the likelihood of damage. Check any applicable licence, insurance or sector requirements.',
      },
      {
        title: 'Consumer Unit Replacement', href: '/electrical-safety/consumer-unit-replacement',
        body: 'A consumer unit, or fuse box, controls and protects the circuits. Replacement is notifiable work in England. Ask a competent electrician about testing, the Electrical Installation Certificate and the notification process. Use the EICR and the electrician’s assessment to decide whether replacement is needed.',
      },
    ],
  },
  {
    id: 'gas', title: 'Gas Safety Guides', icon: 'flame', hub: '/gas-safety', hubLabel: 'Explore gas safety services',
    guides: [
      {
        title: 'Gas Safety Check', href: '/gas-safety/gas-safety-checks',
        body: 'A Gas Safe registered engineer checks the gas appliances and flues covered by the landlord’s duty every 12 months. Landlords must also maintain gas fittings and installation pipework safely. The engineer issues a Landlord Gas Safety Record. Give it to existing tenants within 28 days and to new tenants before they move in.',
      },
      {
        title: 'Carbon Monoxide Alarms', href: '/gas-safety/carbon-monoxide-alarms',
        body: 'Relevant landlords in England must fit a CO alarm in any room used as living accommodation containing a fixed combustion appliance, excluding gas cookers. Check that the required alarms work at the start of each new tenancy. Keep up with gas safety checks and appliance maintenance as well.',
      },
    ],
  },
  {
    id: 'surveys', title: 'Property Surveys and Safety Management Guides', icon: 'building', hub: '/property-surveys', hubLabel: 'Explore property surveys',
    guides: [
      {
        title: 'Asbestos Management Survey', href: '/property-surveys/asbestos-management-survey',
        body: 'The duty to manage asbestos applies to non-domestic premises and common parts of multi-occupancy residential buildings where relevant. A competent surveyor locates and assesses suspected materials and takes samples where appropriate. Use the survey report to prepare or update the asbestos register and management plan.',
      },
      {
        title: 'Property Safety Management', href: '/property-surveys/property-safety-management',
        body: 'Track which fire, electrical, gas and asbestos checks apply to each property. Keep renewal dates, certificates and follow-up actions together. This helps owners and agents manage safety work alongside their wider lettings responsibilities.',
      },
    ],
  },
];

export const safetyGuideSources = [
  ['Landlord gas safety duties', 'https://www.hse.gov.uk/gas/domestic/faqlandlord.htm'],
  ['Electrical safety standards for rented homes', 'https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance'],
  ['Smoke and carbon monoxide alarm rules', 'https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants'],
  ['Minimum energy efficiency standards', 'https://www.gov.uk/guidance/domestic-private-rented-property-minimum-energy-efficiency-standard-landlord-guidance'],
  ['Planned changes to rental energy standards', 'https://www.gov.uk/government/consultations/improving-the-energy-performance-of-privately-rented-homes-2025-update/outcome/improving-the-energy-performance-of-privately-rented-homes-government-response-html'],
  ['Fire safety duties and risk assessments', 'https://www.gov.uk/workplace-fire-safety-your-responsibilities/fire-risk-assessments'],
  ['Fire door checks in residential buildings', 'https://www.gov.uk/government/publications/fire-safety-england-regulations-2022-fire-door-guidance/fire-safety-england-regulations-2022-fire-door-guidance'],
  ['The duty to manage asbestos', 'https://www.hse.gov.uk/asbestos/duty/'],
];
