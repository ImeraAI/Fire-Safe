type FaqLink = { label: string; href: string };
type Faq = { question: string; answer: string; links?: FaqLink[] };
type FaqSection = { id: string; title: string; intro?: string; questions: Faq[] };

export const faqIntro = "Answers to the questions London landlords, agents, business owners and homeowners ask most about fire, electrical and gas safety checks and property surveys. Prices are typical London ranges, and we confirm the price before any work is booked. Last updated 15 December 2026. For fuller price breakdowns see our Cost Guides and Safety Guides.";
export const faqQuote = {
  "title": "Get a Quote for Your Property Safety Checks",
  "body": "Tell us your postcode, building type and the checks you need. We help you arrange the right fire, gas and electrical checks with suitable professionals, and we confirm scope and price before any work starts. No payment when you enquire. Get a quote. More reading: Cost Guides and Safety Guides."
};

export const propertyFaqSections: FaqSection[] = [
  {
    id: "landlord-law",
    title: "Landlord Certificates and Legal Duties FAQs",
    intro: "These answers cover private rented homes in England. Duties depend on the property, so check current GOV.UK guidance for yours.",
    questions: [
      {
        question: "What safety certificates does a landlord need in London?",
        answer: "Landlords in London need a gas safety record every 12 months where there is gas, an EICR at least every five years, and an EPC rated E or above. Working smoke and carbon monoxide alarms are required, and HMOs need a fire risk assessment. See the full list on our landlord safety certificates overview.",
        links: [{"label": "GOV.UK landlord safety responsibilities", "href": "https://www.gov.uk/private-renting/your-landlords-safety-responsibilities"}, {"label": "GOV.UK minimum energy efficiency standards", "href": "https://www.gov.uk/guidance/domestic-private-rented-property-minimum-energy-efficiency-standard-landlord-guidance"}],
      },
      {
        question: "What is a landlord certificate?",
        answer: "“Landlord certificate” is an everyday term for the safety documents a landlord must hold: mainly the gas safety record, the EICR, the EPC and, where required, a fire risk assessment. Each comes from a different professional and renews on its own schedule. See how we arrange them together.",
        links: [{"label": "Property safety management", "href": "/property-surveys/property-safety-management"}],
      },
      {
        question: "How often do landlord certificates need renewing?",
        answer: "Gas safety record: every 12 months. EICR: at least every five years. EPC: every ten years. Alarms: tested at the start of each tenancy. A fire risk assessment is reviewed regularly and after changes. Keep the dates together with property safety management.",
        links: [{"label": "Property safety management", "href": "/property-surveys/property-safety-management"}, {"label": "GOV.UK electrical safety standards", "href": "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance"}],
      },
      {
        question: "What is the difference between an EICR and a gas safety certificate?",
        answer: "A gas safety certificate (the landlord gas safety record) checks gas appliances, pipework and flues. A Gas Safe registered engineer must do it every 12 months. An EICR tests the fixed electrical wiring, is done by a qualified electrician, and is needed at least every five years. A rented home with gas needs both. See the gas safety check page.",
        links: [{"label": "Gas safety checks", "href": "/gas-safety/gas-safety-checks"}],
      },
      {
        question: "What does a landlord need to do to be compliant in England?",
        answer: "Being compliant means holding in-date certificates and acting on any faults they find: a gas safety record, an EICR, an EPC, working smoke and carbon monoxide alarms, and fire safety measures for HMOs and shared areas. Give tenants the documents, keep records and diarise renewals. Property safety management keeps these dates in one schedule.",
      },
      {
        question: "What are the new safety rules for landlords in 2026?",
        answer: "The Renters’ Rights Act began on 1 May 2026, ending Section 21 notices and moving tenancies to rolling periods. Landlords must still give tenants gas, electrical and EPC certificates. The government also plans to raise the minimum EPC rating to C from 1 October 2030, with a £10,000 spending cap. The core gas, EICR and alarm rules are unchanged. See our landlord law overview.",
        links: [{"label": "Renters’ Rights Act commencement regulations", "href": "https://www.legislation.gov.uk/uksi/2026/421/made"}, {"label": "GOV.UK response on future EPC standards", "href": "https://www.gov.uk/government/consultations/improving-the-energy-performance-of-privately-rented-homes-2025-update/outcome/improving-the-energy-performance-of-privately-rented-homes-government-response-html"}],
      },
      {
        question: "Can a landlord be fined for not having an EICR?",
        answer: "Yes. In England a council can impose a civil penalty of up to £30,000 for breaching the electrical safety rules, such as not having an in-date EICR or not completing required repairs. The landlord may also have to pay for urgent work. See our residential EICR page.",
        links: [{"label": "GOV.UK electrical safety standards", "href": "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance"}, {"label": "Residential EICR", "href": "/electrical-safety/residential-eicr"}],
      },
      {
        question: "When must a landlord give tenants each certificate?",
        answer: "Give new tenants the gas safety record and EICR before they move in, and give existing tenants a copy within 28 days of each new check. New tenants must also receive the EPC. Keep copies and proof of the date you supplied them. Our gas safety check page explains the record.",
        links: [{"label": "HSE landlord gas safety guidance", "href": "https://www.hse.gov.uk/gas/domestic/faqlandlord.htm"}, {"label": "GOV.UK electrical safety standards", "href": "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance"}],
      },
      {
        question: "Do I need a new EICR when the tenant changes?",
        answer: "Not necessarily. An EICR stays valid for up to five years, or until the date shown on the report, even if the tenant changes. A new tenant must receive a copy before moving in. You need a new one sooner only if the report sets a shorter interval or major electrical work is done. See the residential EICR page.",
        links: [{"label": "GOV.UK electrical safety standards", "href": "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance"}, {"label": "Residential EICR", "href": "/electrical-safety/residential-eicr"}],
      },
      {
        question: "Do landlords need an EPC?",
        answer: "Yes. A rented home in England needs a valid EPC, which usually lasts ten years, with a rating of E or above. Properties rated F or G can’t normally be let unless exempt. The minimum is planned to rise to C from October 2030. EPCs are arranged separately from the checks we coordinate. See our certificates overview.",
        links: [{"label": "GOV.UK minimum energy efficiency standards", "href": "https://www.gov.uk/guidance/domestic-private-rented-property-minimum-energy-efficiency-standard-landlord-guidance"}],
      },
      {
        question: "Can a landlord charge a tenant for a safety certificate?",
        answer: "Generally no. Under the Tenant Fees Act 2019, landlords in England can’t pass the cost of gas safety records, EICRs or EPCs to tenants, because these are the landlord’s legal duty. Charging can lead to penalties. See our landlord overview.",
        links: [{"label": "GOV.UK guidance on permitted tenancy fees", "href": "https://www.gov.uk/guidance/fees-you-can-charge-as-part-of-a-tenancy"}],
      },
      {
        question: "Who is responsible for safety checks, the landlord or the agent?",
        answer: "The landlord stays legally responsible, even when a letting or managing agent arranges the checks. An agent can organise and record them if the contract says so, but the duty can’t be passed to a tenant. Agents who control shared areas also carry duties as the responsible person. Property safety management helps track them.",
      },
      {
        question: "Do holiday lets need the same safety certificates?",
        answer: "Rules differ. Gas safety duties can apply to holiday accommodation, and fire safety law usually treats holiday lets as non-domestic premises, so a fire risk assessment is normally needed. The private-rental EICR and alarm regulations may not apply, but insurers often ask for the same evidence. Check your position with the council. See our fire risk assessment page.",
        links: [{"label": "GOV.UK rules for holiday lets in England", "href": "https://www.gov.uk/guidance/letting-out-a-self-catering-holiday-home-in-england-rules-and-regulations"}, {"label": "Fire risk assessments", "href": "/fire-safety/fire-risk-assessment"}],
      },
      {
        question: "What extra certificates does an HMO need?",
        answer: "An HMO needs the usual gas, electrical and alarm checks plus a fire risk assessment. Many also need fire door inspections, emergency lighting and alarm testing, and council licence conditions can add more. Details are on our fire risk assessment page.",
        links: [{"label": "Fire risk assessments", "href": "/fire-safety/fire-risk-assessment"}],
      },
    ],
  },
  {
    id: "gas",
    title: "Gas Safety Check FAQs",
    intro: "More detail on every gas question is on our gas safety hub.",
    questions: [
      {
        question: "What is a landlord gas safety certificate (CP12)?",
        answer: "A CP12 is the common name for the Landlord Gas Safety Record. A Gas Safe registered engineer issues it after checking gas appliances, pipework and flues, and it lists what was tested and any faults found. See the gas safety check page.",
        links: [{"label": "Gas safety checks", "href": "/gas-safety/gas-safety-checks"}],
      },
      {
        question: "How much does a landlord gas safety certificate cost in London?",
        answer: "Most London landlords pay about £80 to £120 for a check covering a boiler and one other appliance. Each extra appliance usually adds £10 to £20, and prices rise with hard access. See what affects the price on our gas safety check page.",
        links: [{"label": "Gas safety checks", "href": "/gas-safety/gas-safety-checks"}, {"label": "Gas safety cost breakdown", "href": "/resources/cost-guides#gas"}],
      },
      {
        question: "Which appliances does a landlord’s gas check cover?",
        answer: "The check covers every gas appliance the landlord supplies, such as boilers, hobs, fires and cookers, plus their flues and the connected pipework. Appliances owned by the tenant aren’t part of the landlord’s duty, though an engineer will flag any that look unsafe. See our gas safety check page.",
        links: [{"label": "Gas safety checks", "href": "/gas-safety/gas-safety-checks"}],
      },
      {
        question: "Can my agent or tenant arrange the gas check for me?",
        answer: "An agent can arrange it if your agreement says so, but you remain legally responsible. You can’t hand the duty to a tenant. If a tenant books it, make sure a Gas Safe registered engineer does the work and you receive the record. Our gas safety check page explains the process.",
        links: [{"label": "Gas safety checks", "href": "/gas-safety/gas-safety-checks"}],
      },
      {
        question: "What if my tenant won’t give access for the gas check?",
        answer: "Keep trying and keep proof. Write to the tenant, explain the safety reason, offer several dates and give proper notice. Keep copies of letters and notes of each visit attempt, because they show you took reasonable steps. Don’t force entry, and take advice if it continues. See the gas safety check page.",
        links: [{"label": "Gas safety checks", "href": "/gas-safety/gas-safety-checks"}, {"label": "HSE landlord gas safety guidance", "href": "https://www.hse.gov.uk/gas/domestic/faqlandlord.htm"}],
      },
      {
        question: "What happens if the gas check finds a defect?",
        answer: "The engineer records it on the gas safety record and may make the appliance safe or switch it off. The landlord must arrange repairs before the appliance is used again and keep proof of the fix. Unsafe appliances should stay off. See our gas safety check page.",
        links: [{"label": "Gas safety checks", "href": "/gas-safety/gas-safety-checks"}],
      },
      {
        question: "Do I need a gas check between tenancies?",
        answer: "Not by law, if the 12-month record is still valid. The new tenant must receive a copy of the current record before moving in. Many landlords still book a check at changeover, especially after work or a long void. See the gas safety check page.",
        links: [{"label": "Gas safety checks", "href": "/gas-safety/gas-safety-checks"}],
      },
      {
        question: "Can I keep the gas safety record electronically?",
        answer: "Yes, if it stays complete, readable and available on request. Keep each record for at least two years, and give tenants their copy within 28 days of the check. See our gas safety check page for the record details.",
        links: [{"label": "Gas safety checks", "href": "/gas-safety/gas-safety-checks"}],
      },
      {
        question: "What if my property is sublet?",
        answer: "The duty usually falls on whoever lets the property to the occupiers, which may be the head tenant rather than the owner. Responsibility depends on who grants the tenancy, so check your lease and take advice if unsure. See the gas safety check page.",
        links: [{"label": "HSE landlord gas safety guidance", "href": "https://www.hse.gov.uk/gas/domestic/faqlandlord.htm"}],
      },
      {
        question: "Does a landlord need to check an LPG appliance?",
        answer: "Yes. The landlord duty covers LPG appliances you supply, such as a bottled-gas fire, as well as mains gas. Ask for an engineer who is registered for LPG when you book. See our gas safety check page.",
        links: [{"label": "Gas safety checks", "href": "/gas-safety/gas-safety-checks"}],
      },
      {
        question: "Who is eligible for a free gas safety check?",
        answer: "Some suppliers and charities offer free checks to older, disabled or vulnerable households, usually for appliances they own. A landlord must still arrange the annual check for a rented home. Ask your gas supplier about the Priority Services Register. See our gas safety hub.",
        links: [{"label": "Gas safety guide", "href": "/gas-safety"}],
      },
      {
        question: "What should I do if I smell gas?",
        answer: "Don’t use switches or flames, open windows, turn off the gas at the meter if it is safe, leave the property and call the National Gas Emergency Service on 0800 111 999. Full steps are on our gas safety check page.",
        links: [{"label": "Call 0800 111 999", "href": "tel:0800111999"}, {"label": "Cadent emergency guidance", "href": "https://cadentgas.com/smell-gas"}],
      },
    ],
  },
  {
    id: "carbon-monoxide",
    title: "Carbon Monoxide Alarm FAQs",
    questions: [
      {
        question: "Do landlords have to provide carbon monoxide alarms in England?",
        answer: "Yes. Landlords must fit a CO alarm in any room used as living space that has a fixed combustion appliance, such as a boiler or wood burner, and test it at the start of each tenancy. A gas cooker on its own doesn’t trigger the rule. See our CO alarms page.",
        links: [{"label": "GOV.UK smoke and carbon monoxide alarm guidance", "href": "https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants"}, {"label": "Carbon monoxide alarms", "href": "/gas-safety/carbon-monoxide-alarms"}],
      },
      {
        question: "Is a carbon monoxide alarm a legal requirement in my own home?",
        answer: "Owner-occupiers aren’t legally required to fit one in England, though it is strongly recommended wherever there is a boiler, gas fire or wood burner. New or replacement fixed combustion appliances installed under Building Regulations do need one. Our CO alarms page explains where to put them.",
        links: [{"label": "Approved Document J", "href": "https://www.gov.uk/government/publications/combustion-appliances-and-fuel-storage-systems-approved-document-j"}, {"label": "Carbon monoxide alarms", "href": "/gas-safety/carbon-monoxide-alarms"}],
      },
      {
        question: "Do I need a carbon monoxide alarm if I only have a gas cooker?",
        answer: "Under the landlord alarm rules, a gas cooker on its own doesn’t require one. A boiler, gas fire or other fixed combustion appliance in a living space does. An alarm is still sensible wherever gas is used, and some licences ask for one. See the CO alarms page.",
        links: [{"label": "Carbon monoxide alarms", "href": "/gas-safety/carbon-monoxide-alarms"}],
      },
      {
        question: "Is a landlord responsible for replacing a carbon monoxide alarm?",
        answer: "Yes. The landlord must supply working alarms and check them at the start of each tenancy, so replacing a faulty or expired one is the landlord’s job once told. Tenants should test monthly and report problems. See our CO alarms page.",
        links: [{"label": "Carbon monoxide alarms", "href": "/gas-safety/carbon-monoxide-alarms"}],
      },
      {
        question: "How long does a carbon monoxide alarm last?",
        answer: "Most last five to ten years, and the end-of-life date is printed on the unit. Replace it when it signals end of life, even if it still tests normally. Sealed ten-year models don’t need new batteries. See the CO alarms page.",
        links: [{"label": "Carbon monoxide alarms", "href": "/gas-safety/carbon-monoxide-alarms"}],
      },
    ],
  },
  {
    id: "electrical",
    title: "Residential EICR FAQs",
    questions: [
      {
        question: "Is an EICR a legal requirement for landlords in England?",
        answer: "Yes. Private landlords must have the electrical installation inspected and tested at least every five years by a qualified person, and give tenants the report. See our residential EICR page for the full answer.",
        links: [{"label": "GOV.UK electrical safety standards", "href": "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance"}, {"label": "Residential EICR", "href": "/electrical-safety/residential-eicr"}],
      },
      {
        question: "Is an EICR needed every five years?",
        answer: "Yes, at least every five years for a rented home, or sooner if the report sets a shorter interval. The next inspection date is on the report. See the residential EICR page.",
        links: [{"label": "Residential EICR", "href": "/electrical-safety/residential-eicr"}],
      },
      {
        question: "How much does an EICR cost for a flat or house in London?",
        answer: "In London, an EICR typically costs about £150 to £350 for most flats and houses, depending on size and the number of circuits. Larger houses and HMOs cost more, and repairs are quoted separately. See what sets the price on our residential EICR page.",
        links: [{"label": "London property safety cost guide", "href": "/resources/cost-guides#residential-eicr"}, {"label": "Residential EICR", "href": "/electrical-safety/residential-eicr"}],
      },
      {
        question: "What do C1, C2 and C3 mean on an EICR, and what if it fails?",
        answer: "C1 means danger is present and needs immediate action. C2 means potentially dangerous and needs urgent repair. C3 means an improvement is recommended. FI means further investigation. A report with C1, C2 or FI is unsatisfactory, and a landlord must complete repairs within 28 days or any shorter time stated. See the residential EICR page.",
        links: [{"label": "GOV.UK electrical safety standards", "href": "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance"}, {"label": "Residential EICR", "href": "/electrical-safety/residential-eicr"}],
      },
      {
        question: "Does an EICR include repairs?",
        answer: "No. An EICR is an inspection and test that produces a report, so repairs are separate. Some electricians quote for fixes after the report, which you can accept or take elsewhere. Keep written proof once repairs are done. See our residential EICR page.",
        links: [{"label": "Residential EICR", "href": "/electrical-safety/residential-eicr"}],
      },
      {
        question: "Who pays for remedial work after an EICR?",
        answer: "In a rented home the landlord pays, because the duty to complete required repairs falls on them. The work must usually be done within 28 days, or any shorter time in the report, and written confirmation goes to the tenant and, on request, the council. See the residential EICR page.",
        links: [{"label": "GOV.UK electrical safety standards", "href": "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance"}, {"label": "Residential EICR", "href": "/electrical-safety/residential-eicr"}],
      },
      {
        question: "How long does an EICR take, and will the power go off?",
        answer: "A flat usually takes one to two hours and a typical house two to four, with larger homes taking longer. Power is switched off to each circuit for short periods, so plan around it. The electrician needs access to the consumer unit and every room. See our residential EICR page.",
        links: [{"label": "Residential EICR", "href": "/electrical-safety/residential-eicr"}],
      },
      {
        question: "Do I need an EICR if the property has an EIC?",
        answer: "An Electrical Installation Certificate (EIC) covers new work or a new installation, so a recent one can serve as evidence while it is current. It doesn’t replace the periodic EICR, which is needed at least every five years. Ask your electrician which applies. See the residential EICR page.",
        links: [{"label": "GOV.UK electrical safety standards", "href": "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance"}, {"label": "Residential EICR", "href": "/electrical-safety/residential-eicr"}],
      },
      {
        question: "How often should a homeowner have an electrical inspection?",
        answer: "There is no legal duty for owner-occupiers. As a guide, have the wiring inspected about every ten years, when you buy a home, after major work, or if you notice tripping, burning smells or scorch marks. See our residential EICR page.",
        links: [{"label": "Residential EICR", "href": "/electrical-safety/residential-eicr"}],
      },
      {
        question: "Can I sell a house without an electrical certificate?",
        answer: "Yes. No law requires an EICR to sell a home, although buyers or lenders sometimes ask for one and a clean report can speed up a sale. Landlords selling with tenants in place should still hold in-date certificates. See the residential EICR page.",
        links: [{"label": "Residential EICR", "href": "/electrical-safety/residential-eicr"}],
      },
    ],
  },
  {
    id: "commercial-eicr",
    title: "Commercial EICR FAQs",
    questions: [
      {
        question: "How often does a commercial property need an EICR?",
        answer: "There is no fixed legal interval. A common guide is about every five years for offices and shops and about every three years for industrial premises, or as your insurer or lease requires. See our commercial EICR page.",
        links: [{"label": "Commercial EICR", "href": "/electrical-safety/commercial-eicr"}],
      },
      {
        question: "How much does a commercial EICR cost in London?",
        answer: "Small offices and shops typically cost about £250 to £800, depending on floor area, distribution boards and circuits. Larger or more complex premises are quoted individually. Our commercial EICR page explains what sets the price.",
        links: [{"label": "London property safety cost guide", "href": "/resources/cost-guides#commercial-eicr"}, {"label": "Commercial EICR", "href": "/electrical-safety/commercial-eicr"}],
      },
      {
        question: "Who pays for an EICR on a commercial property, landlord or tenant?",
        answer: "The lease usually decides. Tenants often pay for their own unit, and landlords for shared areas and the supply. Check your lease or take professional advice. More on the commercial EICR page.",
        links: [{"label": "Commercial EICR", "href": "/electrical-safety/commercial-eicr"}],
      },
      {
        question: "What would fail a commercial EICR?",
        answer: "Reports are graded rather than passed or failed. An unsatisfactory result follows C1 or C2 observations or a request for further investigation, such as exposed live parts, missing earthing, overloaded circuits or damaged cables. C3 items are improvement advice. See the commercial EICR page.",
        links: [{"label": "IET guidance on further investigation codes", "href": "https://electrical.theiet.org/wiring-matters/years/2026/110-july-2026/further-investigation/"}, {"label": "Commercial EICR", "href": "/electrical-safety/commercial-eicr"}],
      },
      {
        question: "Can a domestic electrician carry out a commercial EICR?",
        answer: "Only if they are competent for commercial installations. These often have three-phase supplies, several distribution boards and different protection devices, so check their qualifications, scheme registration, insurance and experience with similar premises. See our commercial EICR page.",
        links: [{"label": "Commercial EICR", "href": "/electrical-safety/commercial-eicr"}],
      },
      {
        question: "Do I need an EICR for a new commercial lease or for insurance?",
        answer: "Not by that name in law, but insurers, landlords and lenders often ask for a recent EICR. The Electricity at Work Regulations require installations to be kept safe, and an EICR is the usual evidence. Check your lease and policy wording. See the commercial EICR page.",
        links: [{"label": "Commercial EICR", "href": "/electrical-safety/commercial-eicr"}],
      },
    ],
  },
  {
    id: "pat-testing",
    title: "PAT Testing FAQs",
    questions: [
      {
        question: "Are landlords legally required to PAT test appliances they supply?",
        answer: "No law names PAT testing, but landlords must make sure the appliances they supply are safe, and PAT testing is the usual way to show it. HMO licences and insurers often ask for it. More on our PAT testing page.",
        links: [{"label": "HSE portable appliance testing guidance", "href": "https://www.hse.gov.uk/electricity/faq-portable-appliance-testing.htm"}, {"label": "GOV.UK electrical safety standards", "href": "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance"}, {"label": "PAT testing", "href": "/electrical-safety/pat-testing"}],
      },
      {
        question: "How often is PAT testing needed for rented homes and offices?",
        answer: "There is no fixed legal interval. Landlords commonly test between tenancies or yearly, offices often every one to two years, and hand tools more often. Your risk assessment or insurer may set the interval. See the PAT testing page.",
        links: [{"label": "HSE portable appliance testing guidance", "href": "https://www.hse.gov.uk/electricity/faq-portable-appliance-testing.htm"}, {"label": "PAT testing", "href": "/electrical-safety/pat-testing"}],
      },
      {
        question: "How much does PAT testing cost in London?",
        answer: "PAT testing usually costs about £1 to £3 per item, but most London providers apply a minimum visit charge of about £70 to £140. A small flat or office is often priced at that minimum. See what affects the price on our PAT testing page.",
        links: [{"label": "PAT testing", "href": "/electrical-safety/pat-testing"}],
      },
      {
        question: "Are an EICR and a PAT test the same?",
        answer: "No. An EICR tests the fixed wiring of a building, such as circuits, sockets and the consumer unit. A PAT test checks the portable appliances that plug into those sockets, such as kettles, lamps and microwaves. Many landlords and businesses need both. See our PAT testing page.",
        links: [{"label": "PAT testing", "href": "/electrical-safety/pat-testing"}],
      },
      {
        question: "Can PAT testing and an EICR be done in one visit?",
        answer: "Often yes, if the electrician is qualified for both and you book them together. Combining them can save a call-out charge and keep your electrical paperwork in one place. Tell the provider roughly how many appliances you have when you enquire. See the PAT testing page.",
        links: [{"label": "PAT testing", "href": "/electrical-safety/pat-testing"}],
      },
      {
        question: "Which items don’t need PAT testing?",
        answer: "Items that don’t plug into a mains socket, such as battery-only devices, usually don’t need PAT testing. Fixed appliances like a built-in oven are checked as part of the EICR instead. New items should get a visual check before first use. See the PAT testing page.",
        links: [{"label": "PAT testing", "href": "/electrical-safety/pat-testing"}],
      },
      {
        question: "What will fail a PAT test?",
        answer: "An appliance fails if it has damaged cables or plugs, loose connections, signs of overheating, a faulty earth connection or poor insulation. It is labelled, taken out of use, repaired if the fault is simple, and retested. Items that can’t be made safe should be replaced. See the PAT testing page.",
        links: [{"label": "PAT testing", "href": "/electrical-safety/pat-testing"}],
      },
      {
        question: "Do I need to test appliances a tenant brings?",
        answer: "No. The landlord’s duty covers appliances the landlord supplies, and tenants are responsible for their own items. Some landlords add a visual plug and cable check at move-in, but tenant-owned equipment isn’t part of the landlord’s PAT test. See our PAT testing page.",
        links: [{"label": "PAT testing", "href": "/electrical-safety/pat-testing"}],
      },
    ],
  },
  {
    id: "consumer-units",
    title: "Consumer Unit Replacement FAQs",
    questions: [
      {
        question: "How much does a consumer unit replacement cost in London?",
        answer: "Most London homes pay about £600 to £1,200 for a new consumer unit, fitted and tested, depending on circuits, RCBOs, surge protection and access. Outside London, £450 to £850 is typical. See our consumer unit replacement page.",
        links: [{"label": "Consumer unit replacement", "href": "/electrical-safety/consumer-unit-replacement"}],
      },
      {
        question: "How long does it take to change a consumer unit?",
        answer: "Usually about a day for a typical home, with the power off for several hours. Larger properties or extra repairs take longer, and your electrician confirms timings in advance. More on our consumer unit replacement page.",
        links: [{"label": "Consumer unit replacement", "href": "/electrical-safety/consumer-unit-replacement"}],
      },
      {
        question: "Do landlords have to replace an old fuse box?",
        answer: "Not automatically. Landlords must keep the electrical installation safe, and the EICR decides what is needed. An old unit with rewirable fuses or no RCD protection often attracts a C2 or C3 code, which can lead to replacement. See our consumer unit replacement page.",
        links: [{"label": "Consumer unit replacement", "href": "/electrical-safety/consumer-unit-replacement"}],
      },
      {
        question: "Does a failed EICR mean I need a new consumer unit?",
        answer: "Not always. A failed EICR lists specific faults, and some can be fixed without replacing the unit. If the unit is damaged, unsafe or lacks RCD protection, the electrician may advise replacing it. Ask them to explain each code. See the consumer unit replacement page.",
        links: [{"label": "Consumer unit replacement", "href": "/electrical-safety/consumer-unit-replacement"}],
      },
      {
        question: "Do consumer units have to be metal?",
        answer: "In England, new domestic consumer units generally need a non-combustible enclosure, such as metal, under the current wiring regulations. Existing plastic units aren’t automatically unlawful, but a replacement should meet current rules. Ask your electrician. See the consumer unit replacement page.",
        links: [{"label": "Consumer unit replacement", "href": "/electrical-safety/consumer-unit-replacement"}],
      },
      {
        question: "Can I sell a house with an old fuse box?",
        answer: "Yes. An old fuse box doesn’t stop a sale, but a buyer’s survey or EICR may flag it and affect negotiations. Replacing it first can reassure buyers, and the work must be done to current rules and notified. See our consumer unit replacement page.",
        links: [{"label": "Consumer unit replacement", "href": "/electrical-safety/consumer-unit-replacement"}],
      },
      {
        question: "Can a consumer unit be moved?",
        answer: "Yes, but moving one is notifiable electrical work and may need wiring changes, so it costs more than a like-for-like swap. The electrician checks the new position against current rules for access and safety. See the consumer unit replacement page.",
        links: [{"label": "Consumer unit replacement", "href": "/electrical-safety/consumer-unit-replacement"}],
      },
    ],
  },
  {
    id: "fire",
    title: "Fire Risk Assessment FAQs",
    questions: [
      {
        question: "Is a fire risk assessment mandatory in the UK?",
        answer: "Yes, for most non-domestic premises and the shared areas of multi-occupied residential buildings in England and Wales, under the Fire Safety Order. A private home used by one household isn’t covered. See our fire risk assessment page.",
        links: [{"label": "Fire risk assessments", "href": "/fire-safety/fire-risk-assessment"}, {"label": "GOV.UK fire safety duties", "href": "https://www.gov.uk/workplace-fire-safety-your-responsibilities/fire-risk-assessments"}],
      },
      {
        question: "Who is the responsible person for fire safety?",
        answer: "The responsible person is the employer in a workplace, or the owner, landlord or managing agent who controls the premises. They must carry out and maintain the fire risk assessment. See our fire safety hub.",
        links: [{"label": "Fire safety guide", "href": "/fire-safety"}],
      },
      {
        question: "How much does a fire risk assessment cost in London?",
        answer: "Most small premises, HMOs and small blocks cost about £150 to £600 plus VAT in London, rising to around £900 for larger buildings. Large blocks and big commercial sites cost more. See what sets the price on our fire risk assessment page.",
        links: [{"label": "London property safety cost guide", "href": "/resources/cost-guides#fire-risk-assessment"}, {"label": "Fire risk assessments", "href": "/fire-safety/fire-risk-assessment"}],
      },
      {
        question: "Can I do my own fire risk assessment?",
        answer: "Yes, if you are the responsible person, you are competent and the building is simple and low risk. For HMOs, blocks of flats and anywhere people sleep, use a competent assessor. See the fire risk assessment page.",
        links: [{"label": "Fire risk assessments", "href": "/fire-safety/fire-risk-assessment"}],
      },
      {
        question: "Who can carry out a fire risk assessment?",
        answer: "A competent person with the training and experience for your type of building. Look for a recognised qualification or third-party certification, professional indemnity insurance and examples of similar work. Competence matters most for HMOs, blocks and sleeping accommodation. See our fire risk assessment page.",
        links: [{"label": "Fire risk assessments", "href": "/fire-safety/fire-risk-assessment"}],
      },
      {
        question: "What happens after a fire risk assessment?",
        answer: "You receive a written report with prioritised findings and an action plan. The responsible person must act on the findings, record what is done, and review the assessment regularly and after changes. Repairs and equipment are usually carried out by separate providers. See the fire risk assessment page.",
        links: [{"label": "Fire risk assessments", "href": "/fire-safety/fire-risk-assessment"}],
      },
      {
        question: "Does an HMO need a fire risk assessment every year?",
        answer: "There is no fixed legal interval, but an HMO’s assessment should be reviewed regularly and after any change, and reviewing it at least yearly is common practice. Council licence conditions can set a shorter interval. See our fire risk assessment page.",
        links: [{"label": "Fire risk assessments", "href": "/fire-safety/fire-risk-assessment"}],
      },
      {
        question: "Do I need a fire risk assessment for a shop or small business?",
        answer: "Yes. If you are an employer or control business premises, you must assess fire risks. Small premises are usually quick to assess. If you employ five or more people, or hold a licence, you must record the significant findings. See our fire risk assessment page.",
        links: [{"label": "GOV.UK fire risk assessment recording duties", "href": "https://www.gov.uk/government/publications/check-your-fire-safety-responsibilities-under-section-156-of-the-building-safety-act-2022/fire-safety-responsibilities-under-section-156-of-the-building-safety-act-2022"}, {"label": "Fire risk assessments", "href": "/fire-safety/fire-risk-assessment"}],
      },
      {
        question: "What are an employer’s fire safety duties?",
        answer: "Employers must carry out and review a fire risk assessment, keep escape routes clear, provide working alarms, emergency lighting and extinguishers where needed, train staff and keep records. The duties apply as soon as you have staff or control premises. See our fire safety hub.",
        links: [{"label": "Fire safety guide", "href": "/fire-safety"}],
      },
      {
        question: "What replaced fire safety certificates for businesses?",
        answer: "Fire certificates were replaced in 2006 by the fire risk assessment under the Fire Safety Order. There is no certificate to apply for. You carry out or commission an assessment and keep it up to date. See our fire risk assessment page.",
        links: [{"label": "Fire risk assessments", "href": "/fire-safety/fire-risk-assessment"}],
      },
    ],
  },
  {
    id: "fire-doors",
    title: "Fire Door Inspection FAQs",
    questions: [
      {
        question: "Do fire doors legally have to be inspected?",
        answer: "In residential buildings over 11 metres, the responsible person must use best endeavours to check communal fire doors at least every three months and flat entrance doors yearly. For other buildings, your fire risk assessment sets the interval. See our fire door inspection page.",
        links: [{"label": "GOV.UK fire door guidance", "href": "https://www.gov.uk/government/publications/fire-safety-england-regulations-2022-fire-door-guidance/fire-safety-england-regulations-2022-fire-door-guidance"}, {"label": "Fire door inspections", "href": "/fire-safety/fire-door-inspection"}],
      },
      {
        question: "How much does a fire door inspection cost?",
        answer: "Fire door inspections are usually priced per door, commonly about £10 to £65 each, often with a minimum charge. Detailed reports with photos and defect grading cost more. See what affects the price on our fire door inspection page.",
        links: [{"label": "Fire door inspections", "href": "/fire-safety/fire-door-inspection"}],
      },
      {
        question: "What is the 11 metre rule for fire doors in flats?",
        answer: "It applies to residential buildings taller than 11 metres, measured from the lowest ground level to the floor of the top storey. In these buildings the 2022 Fire Safety Regulations require quarterly checks of communal fire doors and yearly checks of flat entrance doors. See our fire door inspection page.",
        links: [{"label": "GOV.UK fire door guidance", "href": "https://www.gov.uk/government/publications/fire-safety-england-regulations-2022-fire-door-guidance/fire-safety-england-regulations-2022-fire-door-guidance"}, {"label": "Fire door inspections", "href": "/fire-safety/fire-door-inspection"}],
      },
      {
        question: "Do flat entrance doors have to be fire doors?",
        answer: "In most flats, yes. A flat entrance door should be a fire door that closes properly and holds back fire and smoke. Since the Fire Safety Act 2021, the responsible person’s duties cover these doors in multi-occupied residential buildings. Older flats may need door upgrades. See the fire door inspection page.",
        links: [{"label": "Fire door inspections", "href": "/fire-safety/fire-door-inspection"}],
      },
      {
        question: "What counts as a failed fire door inspection?",
        answer: "Common failures include gaps around the door, damaged or missing seals, faulty self-closers, wrong hinges, damaged frames or glazing, and doors wedged open. The report records each defect and how urgent it is. See what is checked on our fire door inspection page.",
        links: [{"label": "Fire door inspections", "href": "/fire-safety/fire-door-inspection"}],
      },
      {
        question: "What does a fire door inspection report look like?",
        answer: "A good report lists each door by location with a pass or fail, the defects found, photos where included and the repair needed. It should name the inspector and date, and it supports your fire risk assessment records. See our fire door inspection page.",
        links: [{"label": "Fire door inspections", "href": "/fire-safety/fire-door-inspection"}],
      },
      {
        question: "Can I paint or modify a fire door?",
        answer: "You can paint a fire door if you don’t clog the seals or hinges, but cutting holes, adding locks or letterboxes, or changing the hardware can break its fire rating. Use certified parts and a competent fitter. See our fire door inspection page.",
        links: [{"label": "Fire door inspections", "href": "/fire-safety/fire-door-inspection"}],
      },
      {
        question: "What are the fire door requirements for an HMO?",
        answer: "Fire doors in an HMO usually protect escape routes and bedrooms, and they must be self-closing, undamaged and rated for the risk. The exact standard depends on the layout and the council’s licence conditions, so check your fire risk assessment. See the fire door inspection page.",
        links: [{"label": "Fire door inspections", "href": "/fire-safety/fire-door-inspection"}],
      },
      {
        question: "Who pays for fire doors in a block of flats, the freeholder or the leaseholder?",
        answer: "The responsible person is legally liable for fire doors in shared areas and for flat entrance doors. Who bears the cost depends on the lease and service charge terms, which often treat flat entrance doors differently. Check your lease and take advice. See our fire door inspection page.",
        links: [{"label": "Fire door inspections", "href": "/fire-safety/fire-door-inspection"}],
      },
      {
        question: "How much does it cost to replace a fire door?",
        answer: "An installed internal FD30 fire door usually costs about £300 to £600, while flat entrance or higher-specification doors often cost £600 to £1,200 or more, depending on size, hardware and frame work. Quotes should include certification. See our fire door inspection page.",
        links: [{"label": "Fire door inspections", "href": "/fire-safety/fire-door-inspection"}],
      },
    ],
  },
  {
    id: "fire-alarms",
    title: "Fire Alarm, Smoke and Heat Alarm FAQs",
    questions: [
      {
        question: "What are the smoke alarm rules for landlords?",
        answer: "In England, landlords must fit at least one smoke alarm on every storey used as living space, fit carbon monoxide alarms where required, and test alarms at the start of each tenancy. Councils can fine landlords up to £5,000. See our smoke and heat alarms page.",
        links: [{"label": "GOV.UK smoke and carbon monoxide alarm guidance", "href": "https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants"}, {"label": "Smoke and heat alarms", "href": "/fire-safety/smoke-heat-alarms"}],
      },
      {
        question: "Will the fire brigade fit smoke alarms for free?",
        answer: "Some fire services fit alarms free for households they judge higher risk, such as older or disabled people. The London Fire Brigade offers free home fire safety visits. Landlords remain responsible for alarms in their lets. See our smoke and heat alarms page.",
        links: [{"label": "Smoke and heat alarms", "href": "/fire-safety/smoke-heat-alarms"}],
      },
      {
        question: "How much does smoke alarm installation cost?",
        answer: "A typical 3-bed home pays about £300 to £600 for an interlinked system, supplied and fitted. Mains-wired alarms usually cost about £55 to £125 each fitted, and battery alarms cost less. See our smoke and heat alarms page.",
        links: [{"label": "Smoke and heat alarms", "href": "/fire-safety/smoke-heat-alarms"}],
      },
      {
        question: "How often should a fire alarm be tested?",
        answer: "Test a manual call point weekly, using a different one each time, and have the system serviced by an engineer at least every six months. Test again after building work. See our fire alarm page.",
        links: [{"label": "Fire alarm installation and testing", "href": "/fire-safety/fire-alarm-installation-testing"}],
      },
      {
        question: "How many smoke alarms do I need in a 3-bedroom house?",
        answer: "At least one on every storey used as living space, which for a typical 3-bed house is usually two or three, plus a heat alarm in the kitchen. Hallways, landings and the main living room are the usual spots. See our smoke and heat alarms page.",
        links: [{"label": "GOV.UK smoke and carbon monoxide alarm guidance", "href": "https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants"}, {"label": "Smoke and heat alarms", "href": "/fire-safety/smoke-heat-alarms"}],
      },
      {
        question: "Do smoke alarms have to be interlinked?",
        answer: "Not in existing private rentals in England, but interlinked mains alarms are required in new builds and are recommended, because one alarm triggers all. Council licences for HMOs often require them. See our smoke and heat alarms page.",
        links: [{"label": "Smoke and heat alarms", "href": "/fire-safety/smoke-heat-alarms"}],
      },
      {
        question: "Do I need an electrician to install smoke alarms?",
        answer: "Battery and sealed-battery alarms can be fitted by anyone competent. Mains-wired alarms should be installed by a qualified electrician. See our smoke and heat alarms page for which type suits your home.",
        links: [{"label": "Smoke and heat alarms", "href": "/fire-safety/smoke-heat-alarms"}],
      },
      {
        question: "How often should smoke alarms be replaced?",
        answer: "Most smoke alarms should be replaced after about ten years, and the date is printed on the unit. Test them monthly and replace batteries as needed. Replace any that is damaged, discoloured or fails testing. See the smoke and heat alarms page.",
        links: [{"label": "Smoke and heat alarms", "href": "/fire-safety/smoke-heat-alarms"}],
      },
      {
        question: "Who is responsible for smoke alarm batteries, the landlord or the tenant?",
        answer: "The landlord must supply working alarms and test them at the start of each tenancy. After that, tenants normally replace batteries and test monthly, but they should report faults. Sealed ten-year alarms avoid battery changes. See our smoke and heat alarms page.",
        links: [{"label": "GOV.UK smoke and carbon monoxide alarm guidance", "href": "https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants"}, {"label": "Smoke and heat alarms", "href": "/fire-safety/smoke-heat-alarms"}],
      },
      {
        question: "Does an HMO need a fire alarm panel?",
        answer: "Not always. Small HMOs often use interlinked mains alarms, while larger or higher-risk HMOs may need a panel-based system. The type and grade depend on layout, occupancy and council licence conditions, and the fire risk assessment sets them. See our fire alarm page.",
        links: [{"label": "Fire alarm installation and testing", "href": "/fire-safety/fire-alarm-installation-testing"}],
      },
      {
        question: "How much does a commercial fire alarm system cost?",
        answer: "A small commercial or HMO system typically costs about £2,000 to £6,000 installed. Larger or addressable systems cost more, depending on size, device count and cabling. Quotes should include programming, commissioning and certificates. See our fire alarm installation page.",
        links: [{"label": "London property safety cost guide", "href": "/resources/cost-guides#fire-alarms"}, {"label": "Fire alarm installation and testing", "href": "/fire-safety/fire-alarm-installation-testing"}],
      },
    ],
  },
  {
    id: "extinguishers-and-lighting",
    title: "Fire Extinguisher and Emergency Lighting FAQs",
    questions: [
      {
        question: "How often do fire extinguishers need servicing?",
        answer: "Once a year for the basic service. Water, foam and powder units need an extended service about every five years and CO2 units about every ten, with monthly visual checks. See our extinguisher servicing page.",
        links: [{"label": "Fire extinguisher servicing", "href": "/fire-safety/fire-extinguisher-servicing"}],
      },
      {
        question: "How much does fire extinguisher servicing cost?",
        answer: "Servicing usually costs about £5 to £15 per extinguisher plus a minimum visit charge of about £40 to £120. Extended services cost more. See our extinguisher servicing page.",
        links: [{"label": "Fire extinguisher servicing", "href": "/fire-safety/fire-extinguisher-servicing"}],
      },
      {
        question: "How often must emergency lighting be tested?",
        answer: "Do a short function test monthly and a full-duration test, usually three hours, once a year. Record every result in the log book. See our emergency lighting page.",
        links: [{"label": "Emergency lighting", "href": "/fire-safety/emergency-lighting"}],
      },
      {
        question: "How much does emergency lighting installation cost in London?",
        answer: "Installation is typically about £100 to £300 per fitting, with annual testing and certification around £100 to £200 for a small system. Wiring and access change the price. See our emergency lighting page.",
        links: [{"label": "Emergency lighting", "href": "/fire-safety/emergency-lighting"}],
      },
      {
        question: "Do landlords or homeowners have to provide a fire extinguisher?",
        answer: "Not inside a single let home, where there is no general legal duty to provide one, although they can be useful. In shared areas, HMOs and workplaces, the fire risk assessment decides. See our extinguisher servicing page.",
        links: [{"label": "Fire extinguisher servicing", "href": "/fire-safety/fire-extinguisher-servicing"}],
      },
      {
        question: "Are fire extinguishers required in an HMO?",
        answer: "Often yes for shared areas, but it depends on the HMO’s size, layout and the council’s licence conditions. The fire risk assessment sets the type and number, and any that are provided should be serviced yearly. See our extinguisher servicing page.",
        links: [{"label": "Fire extinguisher servicing", "href": "/fire-safety/fire-extinguisher-servicing"}],
      },
      {
        question: "Is it cheaper to recharge an extinguisher or buy a new one?",
        answer: "For small water or powder units, replacement can cost about the same as an extended service, so many providers offer exchange. For larger units and CO2, servicing is usually cheaper. Ask for both prices. See our extinguisher servicing page.",
        links: [{"label": "Fire extinguisher servicing", "href": "/fire-safety/fire-extinguisher-servicing"}],
      },
      {
        question: "Which buildings need emergency lighting?",
        answer: "Most non-domestic premises and the shared escape routes of flats and HMOs need it, because the lights must work if mains power fails. The fire risk assessment decides where. Single private homes usually don’t. See our emergency lighting page.",
        links: [{"label": "Emergency lighting", "href": "/fire-safety/emergency-lighting"}],
      },
      {
        question: "What is an emergency lighting log book?",
        answer: "It is the record of every monthly function test and annual full-duration test, with dates, results and faults fixed. Inspectors and insurers often ask to see it. Keep it with your fire risk assessment records. See our emergency lighting page.",
        links: [{"label": "Emergency lighting", "href": "/fire-safety/emergency-lighting"}],
      },
    ],
  },
  {
    id: "fire-strategy",
    title: "Fire Strategy Report FAQs",
    questions: [
      {
        question: "What is a fire strategy report?",
        answer: "A fire strategy report is a written plan showing how a building keeps people safe in a fire: how they escape, how fire is detected and held back, and how the fire service gets in. Designers and building control use it at design stage. See our fire strategy report page.",
        links: [{"label": "Fire strategy reports", "href": "/fire-safety/fire-strategy-report"}],
      },
      {
        question: "Is a fire strategy report a legal requirement?",
        answer: "Not always by that name, but Building Regulations require fire safety to be designed in, and a fire strategy is the usual way to show it. For some London developments and higher-risk buildings it is effectively required. See our fire strategy report page.",
        links: [{"label": "Fire strategy reports", "href": "/fire-safety/fire-strategy-report"}],
      },
      {
        question: "Is a fire strategy the same as a fire risk assessment?",
        answer: "No. A fire strategy is written at the design stage for a building being built or altered. A fire risk assessment covers a building already in use, under the Fire Safety Order. See our fire strategy report page.",
        links: [{"label": "Fire strategy reports", "href": "/fire-safety/fire-strategy-report"}],
      },
      {
        question: "How much does a fire strategy report cost?",
        answer: "Small projects typically start from about £2,500 plus VAT, and larger, taller or more complex buildings cost more. The price depends on size, project stage and the number of revisions. See our fire strategy report page.",
        links: [{"label": "Fire strategy reports", "href": "/fire-safety/fire-strategy-report"}],
      },
      {
        question: "What does a fire strategy report include?",
        answer: "It usually covers means of escape, fire detection and alarm, emergency lighting, compartmentation and fire doors, smoke control, structural fire resistance, fire service access and management arrangements. The content depends on the building type and design stage. See our fire strategy report page.",
        links: [{"label": "Fire strategy reports", "href": "/fire-safety/fire-strategy-report"}],
      },
      {
        question: "At what stage of a project is a fire strategy needed?",
        answer: "Early. Fire strategy input works best at concept and design stage, before layouts are fixed, because later changes cost more. Building control normally expects it with the application, and it is updated as the design develops. See our fire strategy report page.",
        links: [{"label": "Fire strategy reports", "href": "/fire-safety/fire-strategy-report"}],
      },
      {
        question: "Does an existing building need a fire strategy?",
        answer: "Not routinely. Buildings in use rely on a fire risk assessment. A retrospective fire strategy may be needed after a change of use or major works, when records are missing, or if building control or an insurer asks for one. See our fire strategy report page.",
        links: [{"label": "Fire strategy reports", "href": "/fire-safety/fire-strategy-report"}],
      },
    ],
  },
  {
    id: "surveys",
    title: "Asbestos Survey FAQs",
    questions: [
      {
        question: "Is an asbestos survey a legal requirement in the UK?",
        answer: "The Control of Asbestos Regulations 2012 require the duty holder of non-domestic premises and the shared areas of residential buildings to manage asbestos. A survey is the usual way to start. See our asbestos management survey page.",
        links: [{"label": "Asbestos management surveys", "href": "/property-surveys/asbestos-management-survey"}, {"label": "HSE duty to manage asbestos", "href": "https://www.hse.gov.uk/asbestos/duty/"}],
      },
      {
        question: "Does a landlord have to provide an asbestos survey?",
        answer: "For the shared areas of blocks of flats and HMOs, yes, because the duty holder must manage asbestos. For a single let home there is no specific survey duty, but a survey is wise before any refurbishment. See our asbestos management survey page.",
        links: [{"label": "HSE duty to manage asbestos", "href": "https://www.hse.gov.uk/asbestos/duty/"}, {"label": "Asbestos management surveys", "href": "/property-surveys/asbestos-management-survey"}],
      },
      {
        question: "How much does an asbestos survey cost in London?",
        answer: "A residential management survey typically costs about £200 to £400 in London, and commercial surveys about £350 to £2,000 or more depending on size. Laboratory analysis may be extra. See our asbestos management survey page.",
        links: [{"label": "Asbestos management surveys", "href": "/property-surveys/asbestos-management-survey"}],
      },
      {
        question: "What should I do if a survey finds asbestos?",
        answer: "If it is in good condition, it is usually left in place, recorded and monitored. If it is damaged or in the way of work, it needs repair or removal by a licensed contractor. See our asbestos management survey page.",
        links: [{"label": "HSE duty to manage asbestos", "href": "https://www.hse.gov.uk/asbestos/duty/"}, {"label": "Asbestos management surveys", "href": "/property-surveys/asbestos-management-survey"}],
      },
      {
        question: "Can I test for asbestos myself?",
        answer: "Not safely. Disturbing a suspect material can release fibres, so don’t scrape or drill it. A competent person should take samples, and a laboratory should analyse them. See our asbestos management survey page.",
        links: [{"label": "Asbestos management surveys", "href": "/property-surveys/asbestos-management-survey"}, {"label": "HSE guidance on arranging a survey", "href": "https://www.hse.gov.uk/asbestos/duty/arrange-asbestos-survey.htm"}],
      },
      {
        question: "Who is responsible for asbestos in a commercial property?",
        answer: "The duty holder, usually the owner, landlord or whoever controls repair and maintenance under the lease. In multi-let buildings, that may be the landlord for shared parts and the tenant for their own unit. See our property surveys hub.",
        links: [{"label": "Property surveys guide", "href": "/property-surveys"}],
      },
      {
        question: "What should an asbestos management survey include?",
        answer: "A management survey is a non-intrusive inspection that locates suspected asbestos-containing materials, takes samples for laboratory testing, and records their type, location and condition. The report supports an asbestos register and action plan. See our asbestos management survey page.",
        links: [{"label": "HSE guidance on arranging a survey", "href": "https://www.hse.gov.uk/asbestos/duty/arrange-asbestos-survey.htm"}, {"label": "Asbestos management surveys", "href": "/property-surveys/asbestos-management-survey"}],
      },
      {
        question: "What does an asbestos surveyor do during the survey?",
        answer: "The surveyor walks the building, inspects accessible areas, samples suspect materials, photographs and records each location, and notes condition and risk. Samples go to a laboratory, and you receive the report afterwards. See our asbestos management survey page.",
        links: [{"label": "Asbestos management surveys", "href": "/property-surveys/asbestos-management-survey"}],
      },
      {
        question: "When is a refurbishment asbestos survey required?",
        answer: "Before any refurbishment, demolition or major work that could disturb the building’s fabric. A refurbishment survey is intrusive and covers the areas to be worked on, unlike a management survey. See our asbestos management survey page.",
        links: [{"label": "Asbestos management surveys", "href": "/property-surveys/asbestos-management-survey"}],
      },
      {
        question: "Is asbestos dangerous if it isn’t disturbed?",
        answer: "Asbestos in good condition and left undisturbed poses a low risk. The danger comes when fibres are released by damage, drilling or breakdown, which is why it is surveyed, recorded and monitored rather than always removed. See our asbestos management survey page.",
        links: [{"label": "Asbestos management surveys", "href": "/property-surveys/asbestos-management-survey"}],
      },
      {
        question: "What is an asbestos register, and do I have to report asbestos?",
        answer: "An asbestos register records where asbestos is, its condition and how it is managed. There is generally no duty to report asbestos to HSE just for finding it, but licensed removal work must be notified. Tell contractors and occupiers before any work. See our asbestos management survey page.",
        links: [{"label": "Asbestos management surveys", "href": "/property-surveys/asbestos-management-survey"}],
      },
      {
        question: "Do I need an asbestos report to sell a commercial property?",
        answer: "No law requires one to sell, but buyers, lenders and solicitors usually ask whether an asbestos register or survey exists, because the buyer inherits the duty. Having one ready can speed up a sale. See our property surveys hub.",
        links: [{"label": "Property surveys guide", "href": "/property-surveys"}],
      },
    ],
  },
  {
    id: "property-management",
    title: "Property Safety Coordination FAQs",
    questions: [
      {
        question: "What is property safety management?",
        answer: "It means arranging and tracking the safety checks a property needs, such as gas, electrical, fire and asbestos, and keeping certificates and renewal dates in one place. It is different from lettings management. See our property safety management page.",
        links: [{"label": "Property safety management", "href": "/property-surveys/property-safety-management"}],
      },
      {
        question: "What is the best way to track certificate expiry dates?",
        answer: "Keep one schedule per property listing each certificate, the provider, the date issued and the next due date, and set reminders weeks ahead. Store copies together so they are easy to show tenants, councils and insurers. See our property safety management page.",
        links: [{"label": "Property safety management", "href": "/property-surveys/property-safety-management"}],
      },
      {
        question: "What records should a landlord keep, and for how long?",
        answer: "Keep each gas safety record for at least two years, plus the current EICR, EPC, alarm test dates, fire risk assessments and proof of repairs. Many landlords keep records longer in case of a dispute. See our property safety management page.",
        links: [{"label": "Property safety management", "href": "/property-surveys/property-safety-management"}],
      },
      {
        question: "What are a managing agent’s responsibilities for safety checks?",
        answer: "It depends on the management agreement. Agents often arrange and record checks, but the owner stays legally responsible, and an agent who controls shared areas can also be the responsible person. Confirm in writing who holds each duty. See our property safety management page.",
        links: [{"label": "Property safety management", "href": "/property-surveys/property-safety-management"}],
      },
      {
        question: "Who is responsible for fire safety in a block of flats, the freeholder or the leaseholder?",
        answer: "The responsible person, usually the freeholder, landlord or managing agent who controls the shared areas, must assess fire risk and keep the assessment up to date. Leaseholders look after their own flat. Costs follow the lease. See our fire risk assessment page.",
        links: [{"label": "Fire risk assessments", "href": "/fire-safety/fire-risk-assessment"}],
      },
    ],
  },
  {
    id: "costs-and-booking",
    title: "Costs and Quotes FAQs",
    intro: "For full price breakdowns by service, see our Cost Guides.",
    questions: [
      {
        question: "How much do landlord safety certificates cost in London?",
        answer: "A gas safety record is about £80 to £120 each year, an EICR about £150 to £350 every five years, and a fire risk assessment for an HMO from about £150 plus VAT. Prices vary by property. See what we arrange.",
        links: [{"label": "London property safety cost guide", "href": "/resources/cost-guides"}],
      },
      {
        question: "Do you charge before the inspection?",
        answer: "No. There is no payment when you enquire, and we confirm the price before any work is booked. See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "Why do safety check prices vary?",
        answer: "Prices depend on property size, number of circuits, appliances, doors or alarms, access, location, the level of reporting and the provider’s own rates. A cheap quote may exclude the certificate or repairs, so compare what each includes. See how we confirm the price.",
        links: [{"label": "How quotes are confirmed", "href": "/resources/cost-guides#confirm-price"}],
      },
      {
        question: "What does a quote include, and what is extra?",
        answer: "A good quote states the checks covered, the certificate or report, VAT, any call-out or minimum charge, and travel or access costs. Repairs, parts and re-tests found during a check are usually quoted separately. Ask what is excluded before you agree. See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "Are repairs quoted separately?",
        answer: "Yes. Inspections and tests produce a report or certificate, while repairs, replacements and new equipment are quoted after the check, often by a different provider. You can compare quotes and keep records of each fix. See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "Is there a call-out fee?",
        answer: "Some providers charge a minimum visit or call-out fee, especially for small jobs such as PAT testing. Others build it into the price. We confirm the full price, including any minimum charge, before any work is booked. See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "Does booking several checks together reduce the cost?",
        answer: "It can. Combining checks at one property or across a portfolio can cut travel and call-out costs, and some providers offer a package price. Savings aren’t guaranteed, so ask for a combined quote. See how we group checks.",
        links: [{"label": "How to keep safety check costs down", "href": "/resources/cost-guides#save-on-costs"}],
      },
      {
        question: "Can I get a price without a site visit?",
        answer: "Often yes for standard jobs. Gas safety checks, EICRs on typical homes and smoke alarms can be priced from your postcode, property type and number of appliances or circuits. Larger buildings, fire strategy reports and asbestos surveys may need more detail. See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "Are safety certificate costs tax-deductible for landlords?",
        answer: "Generally, the cost of routine safety checks on a let property is an allowable expense against rental income, while improvements may be treated differently. This isn’t tax advice, and the rules depend on how you are taxed, so check with an accountant. See our landlord overview.",
        links: [{"label": "HMRC guidance on allowable rental expenses", "href": "https://www.gov.uk/renting-out-a-property/paying-tax"}],
      },
    ],
  },
  {
    id: "booking",
    title: "Booking, Process and Who Does the Work FAQs",
    questions: [
      {
        question: "Who can issue a gas safety record or an EICR?",
        answer: "A Gas Safe registered engineer must issue a gas safety record. An EICR must come from a qualified, competent electrician, usually registered with a scheme such as NICEIC or NAPIT. We tell you who does the work before you book. See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "How do I arrange landlord safety checks in London?",
        answer: "Send your postcode, property type and the checks you need. We help identify which checks apply, match you with suitable providers who cover your area, and agree scope and price before booking. One enquiry can cover several checks. See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "What happens after I submit an enquiry?",
        answer: "You will hear back to confirm your property details and the checks you need. Availability in your area is confirmed, scope and price are agreed, and only then is work booked. Submitting an enquiry doesn’t commit you to anything. See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "Is an enquiry a booking?",
        answer: "No. London Fire Safety Group connects you with providers, and work is booked only after you agree scope, access and price. The provider carries out the work and issues the certificate or report. See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "Who carries out the inspection, and who issues the certificate?",
        answer: "The provider carries out the inspection and issues the certificate or report, not London Fire Safety Group. We connect you with suitably qualified providers, such as Gas Safe registered engineers for gas work, and say clearly who does what. See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "Will I speak to a person or an AI agent?",
        answer: "Your enquiry is followed up by our team, which may use an automated assistant for the first call, and you can ask for a person at any time. [Confirm this wording matches how the callback works at launch.] See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "Which London boroughs do you cover, and how is availability confirmed?",
        answer: "We arrange checks across all 32 London boroughs and the City. Enter your postcode when you enquire, and we confirm availability for your area before agreeing scope and price. Coverage can depend on the check and the provider. See our coverage list.",
        links: [{"label": "London coverage", "href": "/#coverage-heading"}],
      },
      {
        question: "How quickly can the checks be arranged?",
        answer: "It depends on the check, your area and provider availability, so we confirm timing when we confirm scope and price. Standard checks such as gas safety records are often arranged within days, while surveys and reports take longer. [Confirm typical timings with providers.] See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "Do I or my tenant need to be at the property?",
        answer: "Someone usually needs to give access, and the provider confirms the arrangements. For gas safety checks and EICRs, tenants normally need notice and access to every room and the consumer unit. Landlords can attend or arrange access through the agent. See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "What should I prepare or share before the visit?",
        answer: "Share the postcode, how the building is used and any earlier certificates or reports, such as a gas safety record, EICR or fire risk assessment. Make sure the provider can reach the boiler, consumer unit, doors and any plant areas, and tell tenants the date. See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
      {
        question: "Can one company arrange all my certificates, for one property or several?",
        answer: "Yes. We help you arrange fire, gas, electrical and survey checks through one enquiry, for a single property or a portfolio, with suitable providers for each check. Each check is still carried out and certified by its own provider. See our property safety management page.",
        links: [{"label": "Property safety management", "href": "/property-surveys/property-safety-management"}],
      },
      {
        question: "Do I need all the landlord certificates at once?",
        answer: "No. Each certificate has its own due date, and some checks apply only to certain properties, such as HMOs. You can arrange them together to save time, or as each falls due. See our landlord overview.",
        links: [{"label": "Landlord certificates and legal duties", "href": "#landlord-law"}],
      },
      {
        question: "How do I check a provider’s registration before I book?",
        answer: "Ask for the provider’s registration number and check it with the scheme. Gas Safe engineers appear on the Gas Safe Register, and electricians on the NICEIC or NAPIT registers. We tell you who does the work so you can check first. See how it works.",
        links: [{"label": "How it works", "href": "/#how-it-works"}],
      },
    ],
  },
];
