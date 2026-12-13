type CostBlock =
  | { kind: 'paragraph' | 'heading'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; headings: string[]; rows: string[][]; targets?: string[] }
  | { kind: 'link'; label: string; href: string };

type CostSection = { id: string; title: string; blocks: CostBlock[] };

export const costSections: CostSection[] = [
  {
    id: "at-a-glance",
    title: "Property Safety Costs in London at a Glance",
    blocks: [
      {
        kind: "table",
        headings: ["Check", "Typical London price", "Typical timing"],
        rows: [
          ["Gas safety check (landlord record)", "£80 to £120", "Every 12 months"],
          ["Landlord electrical safety certificate (EICR)", "£130 to £350", "At least every 5 years"],
          ["Commercial EICR", "£250 to £900", "Depends on the premises and report"],
          ["PAT testing", "£1 to £3 per item, minimum £70 to £140", "Based on equipment and risk"],
          ["Consumer unit replacement", "£600 to £1,200", "When needed"],
          ["Fire risk assessment", "£300 to £1,100 plus VAT", "Review regularly and after significant changes"],
          ["Fire door inspection", "£10 to £65 per door", "Depends on building height and door type"],
          ["Commercial fire alarm installation", "£800 to £3,500 for small premises", "Typically serviced every 6 months"],
          ["Smoke alarm installation", "£55 to £125 per alarm fitted", "Follow the manufacturer’s replacement date"],
          ["Fire extinguisher servicing", "£5 to £15 per unit plus visit charge", "Typically yearly"],
          ["Emergency lighting installation", "£100 to £300 per fitting", "Typically monthly and annual tests"],
          ["Fire strategy report", "From about £2,500 plus VAT", "At design stage"],
          ["Carbon monoxide alarm", "£15 to £25 per alarm", "Replace by end-of-life date"],
          ["Asbestos management survey", "£200 to £400 residential, £350 to £2,000+ commercial", "Review the register at least annually where the duty applies"],
        ],
        targets: ["gas", "residential-eicr", "commercial-eicr", "pat-testing", "consumer-unit", "fire-risk-assessment", "fire-doors", "fire-alarms", "smoke-alarms", "fire-extinguishers", "emergency-lighting", "fire-strategy", "carbon-monoxide", "asbestos"],
      },
      { kind: "paragraph", text: "The ranges above are for typical London properties. Larger, older or harder-to-reach buildings cost more." },
    ],
  },
  {
    id: "quote-factors",
    title: "What Affects the Cost of Property Safety Checks?",
    blocks: [
      { kind: "paragraph", text: "Safety check prices depend on the size and type of the property, how many appliances, circuits, doors or alarms there are, and how easy access is. Travel, parking and labour can raise the price in London. Providers may charge a premium for urgent or out-of-hours bookings." },
      { kind: "paragraph", text: "When you compare quotes, check what each includes:" },
      { kind: "list", items: ["the certificate or report itself", "VAT, which is often shown separately on commercial and landlord quotes", "any minimum or call-out charge", "repairs, parts and re-tests, which are usually quoted separately"] },
      { kind: "link", label: "Explore our safety guides", href: "/resources/safety-guides" },
    ],
  },
  {
    id: "gas",
    title: "Gas Safety Certificate Cost in London",
    blocks: [
      { kind: "paragraph", text: "A landlord gas safety certificate, officially the Landlord Gas Safety Record, usually costs about £80 to £120 in London for a check covering a boiler and one other appliance. Outside London, £60 to £90 is typical." },
      { kind: "heading", text: "How Much Does a Gas Safety Check Cost?" },
      { kind: "paragraph", text: "Each extra appliance, such as a gas hob or fire, usually adds £10 to £20. The record is normally included in the engineer’s fee, so always ask. Landlords often search for the cost of a “gas safety cert”, which is the same document. Combining the check with a boiler service often costs less than booking them separately." },
      { kind: "heading", text: "What Affects the Cost of a Gas Safety Certificate?" },
      { kind: "list", items: ["The number of gas appliances and flues", "Access to the boiler, pipework and flues", "The size and type of property", "Whether you book several properties together", "Urgent or out-of-hours bookings"] },
      { kind: "link", label: "Gas safety checks", href: "/gas-safety/gas-safety-checks" },
    ],
  },
  {
    id: "residential-eicr",
    title: "Landlord Electrical Safety Certificate Cost (EICR)",
    blocks: [
      { kind: "paragraph", text: "The cost of an electrical safety certificate, called an EICR, typically runs from about £130 for a one-bed flat to £320 for a three-bed house in London. The price depends mostly on the number of circuits, not floor area." },
      {
        kind: "table",
        headings: ["Property", "Typical London EICR cost"],
        rows: [
          ["1-bed flat", "£130 to £200"],
          ["2-bed flat or house", "£160 to £250"],
          ["3-bed house", "£200 to £320"],
          ["4-bed house", "£250 to £380"],
          ["5-bed house or larger", "£300 to £450"],
          ["HMO (communal areas included)", "£250 to £500"],
        ],
      },
      { kind: "heading", text: "Electrical Safety Check Cost: What Affects the Price?" },
      { kind: "paragraph", text: "Circuit count is the biggest factor. Older installations, extra consumer units, hard-to-reach wiring and the number of properties booked together also change the price. Some electricians price per circuit instead of per property." },
      { kind: "heading", text: "What Is Included, and What Is Extra?" },
      { kind: "paragraph", text: "The written report is included. Repairs are not. If the report identifies required remedial work or further investigation, landlords covered by the rules in England must complete it within 28 days or the shorter time specified in the report. The work is quoted separately. A faulty consumer unit adds the cost shown in the consumer unit section below." },
      { kind: "link", label: "GOV.UK electrical safety standards for landlords", href: "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance" },
      { kind: "link", label: "Residential EICR", href: "/electrical-safety/residential-eicr" },
    ],
  },
  {
    id: "commercial-eicr",
    title: "Commercial EICR Cost in London",
    blocks: [
      { kind: "paragraph", text: "A small office or shop with up to about 10 circuits typically costs £250 to £450, and medium premises with 10 to 30 circuits cost £400 to £900. Large or industrial premises are quoted individually after the number of circuits and distribution boards is known." },
      { kind: "heading", text: "Commercial EICR Cost per Circuit" },
      { kind: "paragraph", text: "Many providers price per circuit or per distribution board, with a minimum charge of about £200 to £500. Per-circuit rates vary from roughly £10 to £50, so ask how many circuits and boards your quote assumes and whether the minimum applies." },
      { kind: "link", label: "Commercial EICR", href: "/electrical-safety/commercial-eicr" },
    ],
  },
  {
    id: "consumer-unit",
    title: "Consumer Unit Replacement Cost",
    blocks: [
      { kind: "paragraph", text: "Most London homes pay about £600 to £1,200 to replace a consumer unit (fuse box), fitted, tested and certified. A standard 10-way unit typically costs £700 to £950 in London and £450 to £750 elsewhere in the UK." },
      { kind: "heading", text: "Cost of Replacing a Consumer Unit by Property" },
      { kind: "list", items: ["Small flat (6 to 8 circuits): £450 to £700", "Typical 2 to 3 bed house: £650 to £950", "Larger home, full RCBO board or surge protection: £950 to £1,200 or more"] },
      { kind: "heading", text: "What Is Included in a New Consumer Unit Cost?" },
      { kind: "paragraph", text: "A quote should cover the unit, labour, testing of every circuit, the Electrical Installation Certificate and building control notification. Extras can include surge protection (about £80 to £150) and minor remedial work (about £150 to £400) if the wiring needs attention." },
      { kind: "paragraph", text: "If an EICR recommends a new unit, landlords should price it into the repair plan." },
      { kind: "link", label: "Consumer unit replacement", href: "/electrical-safety/consumer-unit-replacement" },
    ],
  },
  {
    id: "pat-testing",
    title: "PAT Testing Cost (Portable Appliance Testing Cost)",
    blocks: [
      { kind: "paragraph", text: "PAT testing usually costs about £1 to £3 per item, but most London providers apply a minimum visit charge of about £70 to £140. Small flats and offices with fewer than 30 items are normally priced at that minimum. A small office with around 100 items often costs about £150 to £250." },
      { kind: "heading", text: "What Changes the PAT Testing Price?" },
      { kind: "list", items: ["The number and type of items", "Whether items are easy to reach", "Minor repairs such as plug or fuse changes, usually £5 to £10 per item", "Whether you need an asset register and reports", "Annual contracts, which often reduce the per-item rate"] },
      { kind: "link", label: "PAT testing", href: "/electrical-safety/pat-testing" },
    ],
  },
  {
    id: "fire-risk-assessment",
    title: "Fire Risk Assessment Cost",
    blocks: [
      { kind: "paragraph", text: "A fire risk assessment typically costs about £300 to £450 plus VAT for a small HMO and £400 to £750 for a small shop or office, rising to £1,200 or more for large premises. Published London prices vary by provider, the scope of the assessment and whether VAT is included." },
      {
        kind: "table",
        headings: ["Premises", "Typical cost (plus VAT)"],
        rows: [
          ["Small HMO (3 to 6 occupants)", "£300 to £450"],
          ["Larger HMO (7+ occupants or 3+ storeys)", "£450 to £600"],
          ["Small block of flats (communal areas)", "£400 to £800"],
          ["Small shop, office or café (under about 150 m²)", "£400 to £750"],
          ["Medium commercial premises (150 to 500 m²)", "£700 to £1,100"],
          ["Large commercial premises (500 m² and over)", "£1,200 to £1,800+"],
          ["Industrial, care or specialist buildings", "£1,500 to £3,000+"],
        ],
      },
      { kind: "heading", text: "What Affects the Cost of a Fire Risk Assessment?" },
      { kind: "paragraph", text: "Size, number of floors, sleeping accommodation and vulnerable occupants matter most. Whether flat interiors are included, access to roofs and plant rooms, and urgent booking fees also change the price." },
      { kind: "heading", text: "Fire Safety Cost Beyond the Assessment" },
      { kind: "paragraph", text: "The assessment produces an action plan. Fire doors, alarms, emergency lighting, extinguishers and repairs are quoted separately, often by different providers. Ask for the assessment price first, then price each action as it comes up." },
      { kind: "link", label: "Fire risk assessments", href: "/fire-safety/fire-risk-assessment" },
    ],
  },
  {
    id: "fire-doors",
    title: "Fire Door Inspection Cost",
    blocks: [
      { kind: "paragraph", text: "Fire door inspections are usually priced per door, commonly about £10 to £65 per door. A basic visual check across a large block sits at the lower end, while a detailed report with photographs and a repair schedule costs more. Most providers apply a minimum charge." },
      { kind: "heading", text: "Fire Door Replacement Cost" },
      { kind: "paragraph", text: "An installed internal FD30 fire door usually costs about £300 to £600. Flat entrance and higher-specification doors often cost £600 to £1,200 or more, depending on size, hardware and frame work." },
      { kind: "heading", text: "What Affects Fire Door Inspection Cost?" },
      { kind: "paragraph", text: "Door count, access to individual flats, the depth of the report and how the building is arranged all matter. Flat entrance doors may need resident appointments, which adds time." },
      { kind: "link", label: "Fire door inspections", href: "/fire-safety/fire-door-inspection" },
    ],
  },
  {
    id: "fire-alarms",
    title: "Fire Alarm Installation Cost",
    blocks: [
      { kind: "paragraph", text: "For commercial premises, a small shop or café typically costs £800 to £1,800 installed, a small office £1,200 to £3,500, and a medium building £3,000 to £10,000. A small HMO system commonly costs about £2,000 to £6,000, depending on size." },
      { kind: "heading", text: "Conventional vs Addressable Fire Alarm Cost" },
      { kind: "paragraph", text: "A small conventional system usually costs £800 to £2,500. A small addressable system costs more, often £1,500 to £3,500, but shows the exact device that triggered. A quote should include programming, commissioning and certificates. Ongoing servicing is a separate cost." },
      { kind: "link", label: "Fire alarm installation and testing", href: "/fire-safety/fire-alarm-installation-testing" },
    ],
  },
  {
    id: "smoke-alarms",
    title: "Smoke Alarm Installation Cost",
    blocks: [
      { kind: "paragraph", text: "Smoke alarm installers typically charge about £55 to £125 per mains-wired alarm fitted, and £300 to £600 for a complete interlinked system in a 3-bed house, including a kitchen heat alarm." },
      { kind: "heading", text: "Smoke Alarm Cost (the Alarms Only)" },
      { kind: "paragraph", text: "Battery alarms cost about £10 to £25, mains-powered alarms about £15 to £45, and a heat alarm about £20 to £35. Sealed ten-year and smart alarms cost more." },
      { kind: "heading", text: "Smoke Alarm Installers Cost by Property" },
      { kind: "paragraph", text: "Fitting labour is typically £110 to £200 for a flat with two alarms, £220 to £400 for a terraced house, £275 to £500 for a semi-detached house and £330 to £600 for a detached house. Add the cost of the alarms." },
      { kind: "link", label: "Smoke and heat alarms", href: "/fire-safety/smoke-heat-alarms" },
    ],
  },
  {
    id: "fire-extinguishers",
    title: "Fire Extinguisher Cost",
    blocks: [
      { kind: "heading", text: "Cost to Buy a Fire Extinguisher" },
      { kind: "paragraph", text: "A 1 kg domestic powder extinguisher costs about £20, a 6-litre water or foam unit £45 to £60, a 2 kg CO2 unit £53 to £60, and a 6-litre wet chemical unit for kitchens about £135." },
      { kind: "heading", text: "Fire Extinguisher Servicing Cost" },
      { kind: "paragraph", text: "Annual servicing usually costs £5 to £15 per extinguisher, plus a minimum visit charge of about £40 to £120. An extended service every five years costs more, and for small units replacement can cost about the same." },
      { kind: "link", label: "Fire extinguisher servicing", href: "/fire-safety/fire-extinguisher-servicing" },
    ],
  },
  {
    id: "emergency-lighting",
    title: "Emergency Lighting Installation Cost",
    blocks: [
      { kind: "paragraph", text: "Emergency lighting installation typically costs £100 to £300 per fitting. A London HMO LED bulkhead with new wiring can reach about £450, and a complete small HMO system of 4 to 8 fittings usually costs £800 to £2,000." },
      { kind: "paragraph", text: "An annual test and certificate costs about £100 to £200 for a small system, up to about £400 for around 30 fittings. A replacement battery costs £40 to £80 per fitting." },
      { kind: "link", label: "Emergency lighting", href: "/fire-safety/emergency-lighting" },
    ],
  },
  {
    id: "fire-strategy",
    title: "Fire Strategy Report Cost",
    blocks: [
      { kind: "paragraph", text: "Fire strategy reports for small projects typically start from about £2,500 plus VAT. Taller, larger or more complex buildings cost more. The price depends on size, height, project stage, building control liaison and the number of revisions, and it is quoted after the drawings are reviewed." },
      { kind: "link", label: "Fire strategy reports", href: "/fire-safety/fire-strategy-report" },
    ],
  },
  {
    id: "carbon-monoxide",
    title: "Carbon Monoxide Alarm Cost",
    blocks: [
      { kind: "heading", text: "Carbon Monoxide Detector Cost" },
      { kind: "paragraph", text: "A ten-year carbon monoxide alarm costs about £15 to £25, and twin packs about £40 to £50. Battery alarms are simple to fit. Hard-wired or combined smoke and CO alarms cost more to install." },
      { kind: "link", label: "Carbon monoxide alarms", href: "/gas-safety/carbon-monoxide-alarms" },
    ],
  },
  {
    id: "asbestos",
    title: "Asbestos Management Survey Cost",
    blocks: [
      { kind: "paragraph", text: "A residential asbestos management survey typically costs about £200 to £400, with a 3-bed London house around £375. Commercial surveys cost about £350 to £2,000 or more, depending on building size and complexity." },
      { kind: "paragraph", text: "A refurbishment or demolition survey is intrusive and costs more, often £350 to £700 for a house. Laboratory analysis may be extra, so check whether it is included." },
      { kind: "link", label: "Asbestos management surveys", href: "/property-surveys/asbestos-management-survey" },
    ],
  },
  {
    id: "annual-costs",
    title: "Property Safety Cost: What a Landlord Pays Each Year",
    blocks: [
      { kind: "paragraph", text: "Annual cost depends on the property and which checks apply. These examples show typical spending, before repairs and new equipment." },
      {
        kind: "table",
        headings: ["Example", "Checks", "Typical yearly cost"],
        rows: [
          ["2-bed rented flat", "Gas check yearly, EICR every 5 years", "About £110 to £170"],
          ["Small HMO (4 to 5 bedrooms)", "Gas check, EICR, fire risk assessment, extinguisher service, emergency lighting test", "About £600 to £1,000"],
          ["Block of flats (communal areas)", "Fire risk assessment, fire door checks, emergency lighting test", "Quoted per building"],
        ],
      },
      { kind: "link", label: "Keep renewal dates and certificates together with property safety management", href: "/property-surveys/property-safety-management" },
    ],
  },
  {
    id: "save-on-costs",
    title: "How to Keep Safety Check Costs Down",
    blocks: [
      { kind: "list", items: ["Bundle checks. Booking several checks for one property or portfolio can cut call-out and travel charges.", "Plan ahead. Ask about any surcharge for urgent or out-of-hours bookings.", "Prepare access. Clear access to the boiler, consumer unit, doors and plant rooms reduces visit time.", "Share earlier reports. Gas records, EICRs and fire risk assessments help the provider scope the job.", "Compare like for like. Check that each quote includes the certificate, VAT, minimum charges and re-tests."] },
    ],
  },
  {
    id: "confirm-price",
    title: "How We Confirm Your Price",
    blocks: [
      { kind: "paragraph", text: "When the service launches, tell us your postcode, property type and the checks you need. We match you with suitable providers, and scope, price and access are agreed before any work is booked. There is no payment when you enquire. The provider carries out the work and issues the certificate or report." },
    ],
  },
];

export const costFaqs = [
  {
    question: "Are these prices fixed quotes?",
    answer: "No. They are typical London ranges to help you budget. Your price depends on your property, and we confirm it before any work is booked.",
  },
  {
    question: "Why are London prices higher than elsewhere?",
    answer: "Travel time, parking, access and labour costs can all add to a London quote. The difference varies by service and provider.",
  },
  {
    question: "Do these prices include VAT?",
    answer: "It varies. Commercial and landlord quotes are often shown without VAT, so always ask whether VAT is included.",
  },
  {
    question: "Should I choose the cheapest quote?",
    answer: "Not on price alone. Check the provider’s registration or qualifications and what is included, such as the certificate, minimum charge and repairs.",
  },
  {
    question: "Where can I find more answers?",
    answer: "Find more answers about the rules, what each check involves and who carries out the work.",
  },
];
