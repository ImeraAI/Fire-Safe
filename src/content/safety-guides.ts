export const safetyIntro = "Plain-English guides to the fire, electrical and gas checks that London landlords, agents, businesses and homeowners need: who needs each check, how often, and what you receive. Use this page to work out what applies to your property, then open the service page for details. The rules below are for England, so check current GOV.UK guidance for your property.";
export const safetyReview = "Reviewed by [name and qualification] · Last reviewed [date]";

export const propertyChecks = {
  headings: ["Property", "Usual checks"],
  rows: [
    ["Rented home (private landlord, England)", "Gas safety check every 12 months where there is gas, an EICR at least every 5 years, working smoke alarms on every storey, carbon monoxide alarms where there is a fixed combustion appliance, and an EPC rated E or above"],
    ["HMO", "All of the above, plus a fire risk assessment. Many HMOs also need fire door inspections, emergency lighting and alarm testing, and council licence conditions can add more"],
    ["Block of flats (shared areas)", "Fire risk assessment, fire door checks, emergency lighting where fitted, fire alarm testing, and asbestos management for older buildings"],
    ["Shop, office or other business premises", "Fire risk assessment, alarms, extinguishers and emergency lighting, a commercial EICR, PAT testing, and asbestos management for older buildings"],
    ["Homeowner", "Working smoke, heat and carbon monoxide alarms, a yearly gas check (recommended), and an electrical inspection about every 10 years (recommended)"],
  ],
};

export const inspectionChecks = {
  headings: ["Check", "How often", "Who issues it", "What you receive"],
  rows: [
    ["Gas safety check", "Every 12 months", "Gas Safe registered engineer", "Landlord Gas Safety Record"],
    ["Residential EICR", "At least every 5 years", "Qualified electrician", "Electrical Installation Condition Report"],
    ["Fire risk assessment", "Reviewed regularly, often yearly", "Competent assessor", "Written report and action plan"],
    ["Fire door inspection", "Quarterly or yearly in buildings over 11 metres, otherwise as your assessment says", "Trained inspector", "Door-by-door report"],
    ["Fire alarm", "Weekly call point test, service every 6 months", "Fire alarm engineer", "Test or service record"],
    ["Emergency lighting", "Monthly test, full-duration test yearly", "Competent engineer", "Test record and log book entry"],
    ["Fire extinguishers", "Yearly", "Competent engineer", "Service record and labels"],
    ["PAT testing", "No fixed interval", "Competent tester", "Test record per item"],
    ["Asbestos management survey", "Survey once, register reviewed regularly", "Surveyor and laboratory", "Survey report and register"],
  ],
};

export const inspectionNote = "For typical prices, see our Cost Guides.";
export const landlordNote = "Keep your renewal dates together with property safety management, or see answers to common questions on our FAQs page.";

export const landlordChecklist = [
  ["Gas safety record", "every 12 months where there are gas appliances. Give existing tenants a copy within 28 days and new tenants a copy before they move in."],
  ["EICR", "at least every five years. Give tenants a copy and complete any required repairs within 28 days, or sooner if the report says so."],
  ["EPC", "rated E or above, valid for ten years. The government plans to raise the minimum to C from October 2030."],
  ["Alarms", "at least one smoke alarm on every storey used as living space, carbon monoxide alarms where there is a fixed combustion appliance, and a test at the start of each tenancy."],
  ["Fire risk assessment", "needed for HMOs and the shared areas of multi-occupied buildings."],
  ["Records", "keep every certificate and diarise each renewal date."],
];

export const safetyGuideGroups = [
  {
    id: "fire", title: "Fire Safety Guides", icon: "shield", hub: "/fire-safety",
    hubCopy: "For an overview of all fire services, see our fire safety hub.",
    guides: [
      {
        title: "Fire Risk Assessment", href: "/fire-safety/fire-risk-assessment",
        body: "A fire risk assessment is a written review of fire hazards, escape routes and the precautions in place. The responsible person must have one for most non-domestic premises and the shared areas of multi-occupied residential buildings, including HMOs. It should be reviewed regularly and after any change to the building. You receive a written report and action plan, not an official certificate. Read more on our fire risk assessment page.",
      },
      {
        title: "Fire Door Inspection", href: "/fire-safety/fire-door-inspection",
        body: "Fire doors hold back fire and smoke so people can escape. In residential buildings over 11 metres, communal fire doors should be checked at least every three months and flat entrance doors at least yearly. Elsewhere, your fire risk assessment sets the interval. The inspector gives a door-by-door report listing defects and repairs. Read more on our fire door inspection page.",
      },
      {
        title: "Fire Extinguisher Servicing", href: "/fire-safety/fire-extinguisher-servicing",
        body: "Extinguishers must be kept in efficient working order. Most are serviced once a year by a competent engineer. Water, foam and powder units also need an extended service about every five years, and CO2 units a pressure test about every ten. Check them visually each month. You receive a service record, and each unit gets a label. Read more on our fire extinguisher servicing page.",
      },
      {
        title: "Fire Alarm Installation and Testing", href: "/fire-safety/fire-alarm-installation-testing",
        body: "A fire alarm gives early warning in shared areas and commercial premises. Test a manual call point weekly, using a different one each time, and have the system serviced by an engineer at least every six months. A new system should be handed over with design, installation and commissioning certificates. Read more on our fire alarm installation and testing page.",
      },
      {
        title: "Emergency Lighting", href: "/fire-safety/emergency-lighting",
        body: "Emergency lighting lights escape routes when the mains power fails. Do a short function test monthly and a full-duration test, commonly three hours, once a year, and record every result in the log book. A new installation is handed over with a completion certificate. Read more on our emergency lighting page.",
      },
      {
        title: "Smoke and Heat Alarms", href: "/fire-safety/smoke-heat-alarms",
        body: "Fit smoke alarms in hallways, landings and living rooms, and a heat alarm in the kitchen. Private landlords in England must fit at least one smoke alarm on every storey used as living space and test alarms at the start of each tenancy. Mains alarms can be interlinked so they all sound together. Read more on our smoke and heat alarms page.",
      },
      {
        title: "Fire Strategy Report", href: "/fire-safety/fire-strategy-report",
        body: "A fire strategy report is a written plan, prepared at design stage, showing how a building keeps people safe in a fire. It is used for new builds, conversions and major changes, and by building control. It differs from a fire risk assessment, which covers a building already in use. Read more on our fire strategy report page.",
      },
    ],
  },
  {
    id: "electrical", title: "Electrical Safety Guides", icon: "bolt", hub: "/electrical-safety",
    hubCopy: "For an overview of all electrical services, see our electrical safety hub.",
    guides: [
      {
        title: "Residential EICR", href: "/electrical-safety/residential-eicr",
        body: "An EICR is an inspection and test of a property’s fixed wiring. Landlords in England must have one at least every five years, give tenants a copy and complete any required repairs within 28 days. Codes C1, C2 and FI make a report unsatisfactory, while C3 is improvement advice. Read more on our residential EICR page.",
      },
      {
        title: "Commercial EICR", href: "/electrical-safety/commercial-eicr",
        body: "Business premises must keep their electrical installation safe, and an EICR is the usual evidence. There is no fixed legal interval. About every five years for offices and shops and about every three years for industrial premises is a common guide, or as your insurer or lease requires. Read more on our commercial EICR page.",
      },
      {
        title: "PAT Testing", href: "/electrical-safety/pat-testing",
        body: "PAT testing inspects and tests portable appliances that plug into a socket. No law names it, but it is the usual way to show supplied appliances are safe, and HMO licences and insurers often ask for it. How often depends on the equipment and how it is used. Read more on our PAT testing page.",
      },
      {
        title: "Consumer Unit Replacement", href: "/electrical-safety/consumer-unit-replacement",
        body: "A consumer unit (fuse box) controls and protects your circuits. Replacing one is notifiable work for a registered electrician, who tests the installation and issues an Electrical Installation Certificate. Rewirable fuses, no RCD protection or an EICR recommendation are common reasons to replace. Read more on our consumer unit replacement page.",
      },
    ],
  },
  {
    id: "gas", title: "Gas Safety Guides", icon: "flame", hub: "/gas-safety",
    hubCopy: "For an overview of gas services, see our gas safety hub.",
    guides: [
      {
        title: "Gas Safety Check", href: "/gas-safety/gas-safety-checks",
        body: "Landlords must have every gas appliance, flue and pipe they supply checked every 12 months by a Gas Safe registered engineer. The check produces the Landlord Gas Safety Record. Give existing tenants a copy within 28 days and new tenants a copy before they move in. Read more on our gas safety check page.",
      },
      {
        title: "Carbon Monoxide Alarms", href: "/gas-safety/carbon-monoxide-alarms",
        body: "In England, landlords must fit a carbon monoxide alarm in any room used as living space with a fixed combustion appliance, apart from a gas cooker, and test it at the start of each tenancy. An alarm warns you if carbon monoxide is present, but it does not replace a gas safety check. Read more on our carbon monoxide alarms page.",
      },
    ],
  },
  {
    id: "surveys", title: "Property Surveys and Safety Management Guides", icon: "building", hub: "/property-surveys",
    hubCopy: "For an overview, see our property surveys hub.",
    guides: [
      {
        title: "Asbestos Management Survey", href: "/property-surveys/asbestos-management-survey",
        body: "The duty holder of non-domestic buildings and the shared areas of residential buildings must manage asbestos, which starts by finding out whether it is there. A management survey locates and records suspected asbestos materials without disturbing them. You receive a report that feeds your asbestos register. Read more on our asbestos management survey page.",
      },
      {
        title: "Property Safety Management", href: "/property-surveys/property-safety-management",
        body: "Property safety management means arranging and tracking the safety checks a property needs, such as gas, electrical, fire and asbestos, and keeping certificates and renewal dates in one place. It differs from lettings management, which covers rent, tenants and repairs. Read more on our property safety management page.",
      },
    ],
  },
] as const;

export const certificateCopy = "Each certificate has its own renewal date, so one missed date is easy. Keep a single schedule per property, set reminders weeks ahead and store copies together. Give tenants the documents they are due, and keep each gas safety record for at least two years. Ask every provider what certificate or report they issue before you rely on it.";
export const safetyQuote = "Tell us your postcode, building type and the checks you need. We connect you with suitable providers, and scope and price are agreed before any work is booked. The provider carries out the work and issues the certificate or report. Get a quote or see typical prices in our Cost Guides.";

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
