type FaqLink = { label: string; href: string };
type Faq = { question: string; answer: string; links?: FaqLink[] };
type FaqSection = { id: string; title: string; intro?: string; link?: FaqLink; questions: Faq[] };

export const propertyFaqSections: FaqSection[] = [
  {
    id: "landlord-law",
    title: "Landlord Certificates and Legal Duties FAQs",
    intro: "These answers cover private rented homes in England. Duties depend on the property, so check current GOV.UK guidance for yours.",
    questions: [
      {
        question: "What safety certificates does a landlord need in London?",
        answer: "Where applicable, landlords in England need a gas safety record every 12 months, an electrical inspection report at least every five years and an Energy Performance Certificate (EPC). For most privately rented homes covered by minimum energy efficiency rules, the EPC must be rated E or above unless an exemption applies. Smoke and carbon monoxide alarms are also required where the rules apply. HMOs and shared areas can have additional fire safety duties.",
        links: [
          { label: "GOV.UK landlord safety responsibilities", href: "https://www.gov.uk/private-renting/your-landlords-safety-responsibilities" },
          { label: "GOV.UK minimum energy efficiency standards", href: "https://www.gov.uk/guidance/domestic-private-rented-property-minimum-energy-efficiency-standard-landlord-guidance" },
        ],
      },
      {
        question: "What is a landlord certificate?",
        answer: "“Landlord certificate” is an everyday term for the safety documents a landlord must hold: mainly the gas safety record, the EICR, the EPC and, where required, a fire risk assessment. Each comes from a different professional and renews on its own schedule.",
        links: [
          { label: "Property safety management", href: "/property-surveys/property-safety-management" },
        ],
      },
      {
        question: "How often do landlord certificates need renewing?",
        answer: "Arrange a gas safety check every 12 months where required. Have the fixed electrical installation checked at least every five years, or sooner if the report specifies. An EPC is usually valid for ten years. Check required alarms at the start of each tenancy, and review a fire risk assessment regularly and after significant changes.",
        links: [
          { label: "Property safety management", href: "/property-surveys/property-safety-management" },
          { label: "GOV.UK electrical safety standards", href: "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance" },
        ],
      },
      {
        question: "What is the difference between an EICR and a gas safety certificate?",
        answer: "A gas safety certificate (the landlord gas safety record) checks gas appliances, pipework and flues. A Gas Safe registered engineer must do it every 12 months. An EICR tests the fixed electrical wiring, is done by a qualified electrician, and is needed at least every five years. A rented home with gas needs both.",
        links: [
          { label: "Gas safety checks", href: "/gas-safety/gas-safety-checks" },
        ],
      },
      {
        question: "What does a landlord need to do to be compliant in England?",
        answer: "Being compliant means holding in-date certificates and acting on any faults they find: a gas safety record, an EICR, an EPC, working smoke and carbon monoxide alarms, and fire safety measures for HMOs and shared areas. Give tenants the documents, keep records and diarise renewals. Property safety management keeps these dates in one schedule.",
      },
      {
        question: "What are the new safety rules for landlords in 2026?",
        answer: "The first phase of the Renters’ Rights Act took effect from 1 May 2026, ending section 21 evictions for most private tenancies and moving assured tenancies to a periodic system. Gas, electrical and alarm duties continue to apply. Separately, the government has set out plans for a higher EPC standard from 1 October 2030, with a proposed £10,000 cost cap, subject to implementation.",
        links: [
          { label: "Renters’ Rights Act commencement regulations", href: "https://www.legislation.gov.uk/uksi/2026/421/made" },
          { label: "GOV.UK response on future EPC standards", href: "https://www.gov.uk/government/consultations/improving-the-energy-performance-of-privately-rented-homes-2025-update/outcome/improving-the-energy-performance-of-privately-rented-homes-government-response-html" },
        ],
      },
      {
        question: "Can a landlord be fined for not having an EICR?",
        answer: "Yes. For specified breaches from 1 May 2026, councils in England can impose a financial penalty of up to £40,000. Breaches can include failing to arrange the required inspection or complete required work. The applicable enforcement rules depend on when the breach occurred.",
        links: [
          { label: "GOV.UK electrical safety standards", href: "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance" },
          { label: "Residential EICR", href: "/electrical-safety/residential-eicr" },
        ],
      },
      {
        question: "When must a landlord give tenants each certificate?",
        answer: "Give new tenants the current gas safety record and electrical report before they occupy the property. Existing tenants should receive the gas record within 28 days of the check and the electrical report within 28 days of the inspection and test. Give prospective tenants the EPC as required and keep proof of supply.",
        links: [
          { label: "HSE landlord gas safety guidance", href: "https://www.hse.gov.uk/gas/domestic/faqlandlord.htm" },
          { label: "GOV.UK electrical safety standards", href: "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance" },
        ],
      },
      {
        question: "Do I need a new EICR when the tenant changes?",
        answer: "A change of tenant does not in itself require a new EICR if the existing report is valid and the installation remains safe. Give the new tenant a copy before they occupy the home. Arrange an earlier inspection if the report requires it or there are concerns about the installation.",
        links: [
          { label: "GOV.UK electrical safety standards", href: "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance" },
          { label: "Residential EICR", href: "/electrical-safety/residential-eicr" },
        ],
      },
      {
        question: "Do landlords need an EPC?",
        answer: "Most private rented homes in England need an EPC. Where minimum energy efficiency rules apply, the property generally needs a rating of E or above unless a valid exemption is registered. EPCs usually last ten years and are arranged separately from the safety checks we coordinate.",
        links: [
          { label: "GOV.UK minimum energy efficiency standards", href: "https://www.gov.uk/guidance/domestic-private-rented-property-minimum-energy-efficiency-standard-landlord-guidance" },
        ],
      },
      {
        question: "Can a landlord charge a tenant for a safety certificate?",
        answer: "In England, landlords and agents can only require payments permitted by the rules on tenancy fees. A separate charge to the tenant for routine landlord safety certificates is generally not a permitted payment.",
        links: [
          { label: "GOV.UK guidance on permitted tenancy fees", href: "https://www.gov.uk/guidance/fees-you-can-charge-as-part-of-a-tenancy" },
        ],
      },
      {
        question: "Who is responsible for safety checks, the landlord or the agent?",
        answer: "The landlord stays legally responsible, even when a letting or managing agent arranges the checks. An agent can organise and record them if the contract says so, but the duty can’t be passed to a tenant. Agents who control shared areas also carry duties as the responsible person. Property safety management helps track them.",
      },
      {
        question: "Do holiday lets need the same safety certificates?",
        answer: "Holiday lets have their own rules. Gas safety duties can apply, and paying guest accommodation generally needs a fire risk assessment. Check which electrical and alarm rules apply to your accommodation, and check local requirements and your insurance policy.",
        links: [
          { label: "GOV.UK rules for holiday lets in England", href: "https://www.gov.uk/guidance/letting-out-a-self-catering-holiday-home-in-england-rules-and-regulations" },
          { label: "Fire risk assessments", href: "/fire-safety/fire-risk-assessment" },
        ],
      },
      {
        question: "What extra certificates does an HMO need?",
        answer: "An HMO needs the usual gas, electrical and alarm checks plus a fire risk assessment. Many also need fire door inspections, emergency lighting and alarm testing, and council licence conditions can add more.",
        links: [
          { label: "Fire risk assessments", href: "/fire-safety/fire-risk-assessment" },
        ],
      },
    ],
  },
  {
    id: "gas",
    title: "Gas Safety Check FAQs",
    link: { label: "Gas safety guide", href: "/gas-safety" },
    questions: [
      {
        question: "What is a landlord gas safety certificate (CP12)?",
        answer: "A CP12 is the common name for the Landlord Gas Safety Record. A Gas Safe registered engineer issues it after checking gas appliances, pipework and flues, and it lists what was tested and any faults found.",
        links: [
          { label: "Gas safety checks", href: "/gas-safety/gas-safety-checks" },
        ],
      },
      {
        question: "How much does a landlord gas safety certificate cost in London?",
        answer: "Most London landlords pay about £80 to £120 for a check covering a boiler and one other appliance. Each extra appliance usually adds £10 to £20, and prices rise with hard access.",
        links: [
          { label: "Gas safety checks", href: "/gas-safety/gas-safety-checks" },
          { label: "Gas safety cost breakdown", href: "/resources/cost-guides#gas" },
        ],
      },
      {
        question: "Which appliances does a landlord’s gas check cover?",
        answer: "The check covers every gas appliance the landlord supplies, such as boilers, hobs, fires and cookers, plus their flues and the connected pipework. Appliances owned by the tenant aren’t part of the landlord’s duty, though an engineer will flag any that look unsafe.",
        links: [
          { label: "Gas safety checks", href: "/gas-safety/gas-safety-checks" },
        ],
      },
      {
        question: "Can my agent or tenant arrange the gas check for me?",
        answer: "An agent can arrange it if your agreement says so, but you remain legally responsible. You can’t hand the duty to a tenant. If a tenant books it, make sure a Gas Safe registered engineer does the work and you receive the record.",
        links: [
          { label: "Gas safety checks", href: "/gas-safety/gas-safety-checks" },
        ],
      },
      {
        question: "What if my tenant won’t give access for the gas check?",
        answer: "Keep trying and keep proof. Write to the tenant, explain the safety reason, offer several dates and give proper notice. Keep copies of letters and notes of each visit attempt, because they show you took reasonable steps. Don’t force entry, and take advice if it continues.",
        links: [
          { label: "Gas safety checks", href: "/gas-safety/gas-safety-checks" },
          { label: "HSE landlord gas safety guidance", href: "https://www.hse.gov.uk/gas/domestic/faqlandlord.htm" },
        ],
      },
      {
        question: "What happens if the gas check finds a defect?",
        answer: "The engineer records it on the gas safety record and may make the appliance safe or switch it off. The landlord must arrange repairs before the appliance is used again and keep proof of the fix. Unsafe appliances should stay off.",
        links: [
          { label: "Gas safety checks", href: "/gas-safety/gas-safety-checks" },
        ],
      },
      {
        question: "Do I need a gas check between tenancies?",
        answer: "Not by law, if the 12-month record is still valid. The new tenant must receive a copy of the current record before moving in. Many landlords still book a check at changeover, especially after work or a long void.",
        links: [
          { label: "Gas safety checks", href: "/gas-safety/gas-safety-checks" },
        ],
      },
      {
        question: "Can I keep the gas safety record electronically?",
        answer: "Yes, if it stays complete, readable and available on request. Keep each record for at least two years, and give tenants their copy within 28 days of the check.",
        links: [
          { label: "Gas safety checks", href: "/gas-safety/gas-safety-checks" },
        ],
      },
      {
        question: "What if my property is sublet?",
        answer: "Gas safety responsibility depends on the letting arrangements and can be shared. The landlord and any person subletting should check who is responsible for each duty, make sure the checks are completed, and take advice if the lease is unclear.",
        links: [
          { label: "HSE landlord gas safety guidance", href: "https://www.hse.gov.uk/gas/domestic/faqlandlord.htm" },
        ],
      },
      {
        question: "Does a landlord need to check an LPG appliance?",
        answer: "Yes. The landlord duty covers LPG appliances you supply, such as a bottled-gas fire, as well as mains gas. Ask for an engineer who is registered for LPG when you book.",
        links: [
          { label: "Gas safety checks", href: "/gas-safety/gas-safety-checks" },
        ],
      },
      {
        question: "Who is eligible for a free gas safety check?",
        answer: "Some suppliers and charities offer free checks to older, disabled or vulnerable households, usually for appliances they own. A landlord must still arrange the annual check for a rented home. Ask your gas supplier about the Priority Services Register.",
        links: [
          { label: "Gas safety guide", href: "/gas-safety" },
        ],
      },
      {
        question: "What should I do if I smell gas?",
        answer: "Avoid flames and electrical switches. If it is safe, open doors and windows on your way out. Call the National Gas Emergency Service on 0800 111 999 from outside, and wait for the all-clear before going back in.",
        links: [
          { label: "Call 0800 111 999", href: "tel:0800111999" },
          { label: "Cadent emergency guidance", href: "https://cadentgas.com/smell-gas" },
        ],
      },
    ],
  },
  {
    id: "carbon-monoxide",
    title: "Carbon Monoxide Alarm FAQs",
    questions: [
      {
        question: "Do landlords have to provide carbon monoxide alarms in England?",
        answer: "Relevant landlords must fit a CO alarm in any room used as living accommodation that contains a fixed combustion appliance, excluding gas cookers. Check that required alarms work at the start of a new tenancy and repair or replace faulty alarms once notified and the fault is confirmed.",
        links: [
          { label: "GOV.UK smoke and carbon monoxide alarm guidance", href: "https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants" },
          { label: "Carbon monoxide alarms", href: "/gas-safety/carbon-monoxide-alarms" },
        ],
      },
      {
        question: "Is a carbon monoxide alarm a legal requirement in my own home?",
        answer: "Check the building regulations when installing or replacing a fixed combustion appliance. In England, Approved Document J gives guidance on providing CO alarms for fixed appliances that burn solid fuel, oil or gas, with an exception for gas appliances used only for cooking. An alarm is also sensible around existing appliances.",
        links: [
          { label: "Approved Document J", href: "https://www.gov.uk/government/publications/combustion-appliances-and-fuel-storage-systems-approved-document-j" },
          { label: "Carbon monoxide alarms", href: "/gas-safety/carbon-monoxide-alarms" },
        ],
      },
      {
        question: "Do I need a carbon monoxide alarm if I only have a gas cooker?",
        answer: "Under the landlord alarm rules, a gas cooker on its own doesn’t require one. A boiler, gas fire or other fixed combustion appliance in a living space does. An alarm is still sensible wherever gas is used, and some licences ask for one.",
        links: [
          { label: "Carbon monoxide alarms", href: "/gas-safety/carbon-monoxide-alarms" },
        ],
      },
      {
        question: "Is a landlord responsible for replacing a carbon monoxide alarm?",
        answer: "Yes. The landlord must supply working alarms and check them at the start of each tenancy, so replacing a faulty or expired one is the landlord’s job once told. Tenants should test monthly and report problems.",
        links: [
          { label: "Carbon monoxide alarms", href: "/gas-safety/carbon-monoxide-alarms" },
        ],
      },
      {
        question: "How long does a carbon monoxide alarm last?",
        answer: "Most last five to ten years, and the end-of-life date is printed on the unit. Replace it when it signals end of life, even if it still tests normally. Sealed ten-year models don’t need new batteries.",
        links: [
          { label: "Carbon monoxide alarms", href: "/gas-safety/carbon-monoxide-alarms" },
        ],
      },
    ],
  },
  {
    id: "electrical",
    title: "Residential EICR FAQs",
    questions: [
      {
        question: "Is an EICR a legal requirement for landlords in England?",
        answer: "Landlords covered by the electrical safety rules in England must arrange for the fixed installation to be inspected and tested at least every five years by a qualified person, or sooner if specified, and supply the required report to tenants.",
        links: [
          { label: "GOV.UK electrical safety standards", href: "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance" },
          { label: "Residential EICR", href: "/electrical-safety/residential-eicr" },
        ],
      },
      {
        question: "Is an EICR needed every five years?",
        answer: "Yes, at least every five years for a rented home, or sooner if the report sets a shorter interval. The next inspection date is on the report.",
        links: [
          { label: "Residential EICR", href: "/electrical-safety/residential-eicr" },
        ],
      },
      {
        question: "How much does an EICR cost for a flat or house in London?",
        answer: "Budget about £130 to £350 for a typical London flat or house. Size and circuit count affect the price. Larger houses and HMOs may cost more, and remedial work is quoted separately.",
        links: [
          { label: "London property safety cost guide", href: "/resources/cost-guides#residential-eicr" },
          { label: "Residential EICR", href: "/electrical-safety/residential-eicr" },
        ],
      },
      {
        question: "What do C1, C2 and C3 mean on an EICR, and what if it fails?",
        answer: "C1 means danger is present and needs immediate action. C2 indicates potential danger. Either makes the report unsatisfactory. C3 recommends an improvement. Under the current reporting standard, FI advises further investigation and does not on its own make the report unsatisfactory. For an older report, follow the requirements recorded by the inspector. For a rented home covered by the rules, complete required work within 28 days or the shorter period stated in the report.",
        links: [
          { label: "GOV.UK electrical safety standards", href: "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance" },
          { label: "Residential EICR", href: "/electrical-safety/residential-eicr" },
        ],
      },
      {
        question: "Does an EICR include repairs?",
        answer: "No. An EICR is an inspection and test that produces a report, so repairs are separate. Some electricians quote for fixes after the report, which you can accept or take elsewhere. Keep written proof once repairs are done.",
        links: [
          { label: "Residential EICR", href: "/electrical-safety/residential-eicr" },
        ],
      },
      {
        question: "Who pays for remedial work after an EICR?",
        answer: "The landlord is responsible for arranging required remedial work or further investigation in a rented home covered by the rules. Complete it within 28 days or sooner if the report says so. Send the required evidence to the tenant and local council within 28 days of completion.",
        links: [
          { label: "GOV.UK electrical safety standards", href: "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance" },
          { label: "Residential EICR", href: "/electrical-safety/residential-eicr" },
        ],
      },
      {
        question: "How long does an EICR take, and will the power go off?",
        answer: "A flat usually takes one to two hours and a typical house two to four, with larger homes taking longer. Power is switched off to each circuit for short periods, so plan around it. The electrician needs access to the consumer unit and every room.",
        links: [
          { label: "Residential EICR", href: "/electrical-safety/residential-eicr" },
        ],
      },
      {
        question: "Do I need an EICR if the property has an EIC?",
        answer: "A suitable Electrical Installation Certificate (EIC) can satisfy the inspection requirement for a new build or full rewire for up to five years from issue if the other duties are met. An EIC for minor or partial work does not cover the whole installation. Ask your electrician which documentation applies.",
        links: [
          { label: "GOV.UK electrical safety standards", href: "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance" },
          { label: "Residential EICR", href: "/electrical-safety/residential-eicr" },
        ],
      },
      {
        question: "How often should a homeowner have an electrical inspection?",
        answer: "There is no legal duty for owner-occupiers. As a guide, have the wiring inspected about every ten years, when you buy a home, after major work, or if you notice tripping, burning smells or scorch marks.",
        links: [
          { label: "Residential EICR", href: "/electrical-safety/residential-eicr" },
        ],
      },
      {
        question: "Can I sell a house without an electrical certificate?",
        answer: "Yes. No law requires an EICR to sell a home, although buyers or lenders sometimes ask for one and a clean report can speed up a sale. Landlords selling with tenants in place should still hold in-date certificates.",
        links: [
          { label: "Residential EICR", href: "/electrical-safety/residential-eicr" },
        ],
      },
    ],
  },
  {
    id: "commercial-eicr",
    title: "Commercial EICR FAQs",
    questions: [
      {
        question: "How often does a commercial property need an EICR?",
        answer: "There is no fixed legal interval. A common guide is about every five years for offices and shops and about every three years for industrial premises, or as your insurer or lease requires.",
        links: [
          { label: "Commercial EICR", href: "/electrical-safety/commercial-eicr" },
        ],
      },
      {
        question: "How much does a commercial EICR cost in London?",
        answer: "Budget about £250 to £450 for a small office or shop and £400 to £900 for medium premises. The price depends on circuits and distribution boards. Larger or more complex premises are quoted individually.",
        links: [
          { label: "London property safety cost guide", href: "/resources/cost-guides#commercial-eicr" },
          { label: "Commercial EICR", href: "/electrical-safety/commercial-eicr" },
        ],
      },
      {
        question: "Who pays for an EICR on a commercial property, landlord or tenant?",
        answer: "The lease usually decides. Tenants often pay for their own unit, and landlords for shared areas and the supply. Check your lease or take professional advice.",
        links: [
          { label: "Commercial EICR", href: "/electrical-safety/commercial-eicr" },
        ],
      },
      {
        question: "What would fail a commercial EICR?",
        answer: "C1 or C2 observations make a report unsatisfactory. Examples can include exposed live parts, missing earthing or damaged cables, depending on what the inspector finds. Under the current standard, C3 recommends improvements and FI advises further investigation. Neither automatically makes the report unsatisfactory.",
        links: [
          { label: "IET guidance on further investigation codes", href: "https://electrical.theiet.org/wiring-matters/years/2026/110-july-2026/further-investigation/" },
          { label: "Commercial EICR", href: "/electrical-safety/commercial-eicr" },
        ],
      },
      {
        question: "Can a domestic electrician carry out a commercial EICR?",
        answer: "Only if they are competent for commercial installations. These often have three-phase supplies, several distribution boards and different protection devices, so check their qualifications, scheme registration, insurance and experience with similar premises.",
        links: [
          { label: "Commercial EICR", href: "/electrical-safety/commercial-eicr" },
        ],
      },
      {
        question: "Do I need an EICR for a new commercial lease or for insurance?",
        answer: "Not by that name in law, but insurers, landlords and lenders often ask for a recent EICR. The Electricity at Work Regulations require installations to be kept safe, and an EICR is the usual evidence. Check your lease and policy wording.",
        links: [
          { label: "Commercial EICR", href: "/electrical-safety/commercial-eicr" },
        ],
      },
    ],
  },
  {
    id: "pat-testing",
    title: "PAT Testing FAQs",
    questions: [
      {
        question: "Are landlords legally required to PAT test appliances they supply?",
        answer: "Landlords must keep appliances they supply safe. PAT is one way to check portable equipment. There is no blanket annual PAT rule for private rented homes or offices. Check any applicable licence conditions and the separate rules for equipment supplied in social rented homes.",
        links: [
          { label: "HSE portable appliance testing guidance", href: "https://www.hse.gov.uk/electricity/faq-portable-appliance-testing.htm" },
          { label: "GOV.UK electrical safety standards", href: "https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance" },
          { label: "PAT testing", href: "/electrical-safety/pat-testing" },
        ],
      },
      {
        question: "How often is PAT testing needed for rented homes and offices?",
        answer: "Set the frequency according to the equipment, how it is used and the risk of damage. Hand tools used on busy sites typically need more frequent checks than low-risk office equipment. Check any applicable licence, insurance or sector requirements.",
        links: [
          { label: "HSE portable appliance testing guidance", href: "https://www.hse.gov.uk/electricity/faq-portable-appliance-testing.htm" },
          { label: "PAT testing", href: "/electrical-safety/pat-testing" },
        ],
      },
      {
        question: "How much does PAT testing cost in London?",
        answer: "PAT testing usually costs about £1 to £3 per item, but most London providers apply a minimum visit charge of about £70 to £140. A small flat or office is often priced at that minimum.",
        links: [
          { label: "PAT testing", href: "/electrical-safety/pat-testing" },
        ],
      },
      {
        question: "Are an EICR and a PAT test the same?",
        answer: "No. An EICR tests the fixed wiring of a building, such as circuits, sockets and the consumer unit. A PAT test checks the portable appliances that plug into those sockets, such as kettles, lamps and microwaves. Many landlords and businesses need both.",
        links: [
          { label: "PAT testing", href: "/electrical-safety/pat-testing" },
        ],
      },
      {
        question: "Can PAT testing and an EICR be done in one visit?",
        answer: "Often yes, if the electrician is qualified for both and you book them together. Combining them can save a call-out charge and keep your electrical paperwork in one place. Tell the provider roughly how many appliances you have when you enquire.",
        links: [
          { label: "PAT testing", href: "/electrical-safety/pat-testing" },
        ],
      },
      {
        question: "Which items don’t need PAT testing?",
        answer: "Items that don’t plug into a mains socket, such as battery-only devices, usually don’t need PAT testing. Fixed appliances like a built-in oven are checked as part of the EICR instead. New items should get a visual check before first use.",
        links: [
          { label: "PAT testing", href: "/electrical-safety/pat-testing" },
        ],
      },
      {
        question: "What will fail a PAT test?",
        answer: "An appliance fails if it has damaged cables or plugs, loose connections, signs of overheating, a faulty earth connection or poor insulation. It is labelled, taken out of use, repaired if the fault is simple, and retested. Items that can’t be made safe should be replaced.",
        links: [
          { label: "PAT testing", href: "/electrical-safety/pat-testing" },
        ],
      },
      {
        question: "Do I need to test appliances a tenant brings?",
        answer: "No. The landlord’s duty covers appliances the landlord supplies, and tenants are responsible for their own items. Some landlords add a visual plug and cable check at move-in, but tenant-owned equipment isn’t part of the landlord’s PAT test.",
        links: [
          { label: "PAT testing", href: "/electrical-safety/pat-testing" },
        ],
      },
    ],
  },
  {
    id: "consumer-units",
    title: "Consumer Unit Replacement FAQs",
    questions: [
      {
        question: "How much does a consumer unit replacement cost in London?",
        answer: "Most London homes pay about £600 to £1,200 for a new consumer unit, fitted and tested, depending on circuits, RCBOs, surge protection and access. Outside London, £450 to £850 is typical.",
        links: [
          { label: "Consumer unit replacement", href: "/electrical-safety/consumer-unit-replacement" },
        ],
      },
      {
        question: "How long does it take to change a consumer unit?",
        answer: "Usually about a day for a typical home, with the power off for several hours. Larger properties or extra repairs take longer, and your electrician confirms timings in advance.",
        links: [
          { label: "Consumer unit replacement", href: "/electrical-safety/consumer-unit-replacement" },
        ],
      },
      {
        question: "Do landlords have to replace an old fuse box?",
        answer: "Not automatically. Landlords must keep the electrical installation safe, and the EICR decides what is needed. An old unit with rewirable fuses or no RCD protection often attracts a C2 or C3 code, which can lead to replacement.",
        links: [
          { label: "Consumer unit replacement", href: "/electrical-safety/consumer-unit-replacement" },
        ],
      },
      {
        question: "Does a failed EICR mean I need a new consumer unit?",
        answer: "Not always. A failed EICR lists specific faults, and some can be fixed without replacing the unit. If the unit is damaged, unsafe or lacks RCD protection, the electrician may advise replacing it. Ask them to explain each code.",
        links: [
          { label: "Consumer unit replacement", href: "/electrical-safety/consumer-unit-replacement" },
        ],
      },
      {
        question: "Do consumer units have to be metal?",
        answer: "In England, new domestic consumer units generally need a non-combustible enclosure, such as metal, under the current wiring regulations. Existing plastic units aren’t automatically unlawful, but a replacement should meet current rules. Ask your electrician.",
        links: [
          { label: "Consumer unit replacement", href: "/electrical-safety/consumer-unit-replacement" },
        ],
      },
      {
        question: "Can I sell a house with an old fuse box?",
        answer: "Yes. An old fuse box doesn’t stop a sale, but a buyer’s survey or EICR may flag it and affect negotiations. Replacing it first can reassure buyers, and the work must be done to current rules and notified.",
        links: [
          { label: "Consumer unit replacement", href: "/electrical-safety/consumer-unit-replacement" },
        ],
      },
      {
        question: "Can a consumer unit be moved?",
        answer: "Yes, but moving one is notifiable electrical work and may need wiring changes, so it costs more than a like-for-like swap. The electrician checks the new position against current rules for access and safety.",
        links: [
          { label: "Consumer unit replacement", href: "/electrical-safety/consumer-unit-replacement" },
        ],
      },
    ],
  },
  {
    id: "fire",
    title: "Fire Risk Assessment FAQs",
    questions: [
      {
        question: "Is a fire risk assessment mandatory in the UK?",
        answer: "Yes, for most non-domestic premises and the shared areas of multi-occupied residential buildings in England and Wales, under the Fire Safety Order. A private home used by one household isn’t covered.",
        links: [
          { label: "Fire risk assessments", href: "/fire-safety/fire-risk-assessment" },
          { label: "GOV.UK fire safety duties", href: "https://www.gov.uk/workplace-fire-safety-your-responsibilities/fire-risk-assessments" },
        ],
      },
      {
        question: "Who is the responsible person for fire safety?",
        answer: "The responsible person is the employer in a workplace, or the owner, landlord or managing agent who controls the premises. They must carry out and maintain the fire risk assessment.",
        links: [
          { label: "Fire safety guide", href: "/fire-safety" },
        ],
      },
      {
        question: "How much does a fire risk assessment cost in London?",
        answer: "As a planning estimate, budget about £300 to £450 plus VAT for a small HMO or £400 to £750 plus VAT for a small shop or office. Larger or specialist premises cost more. Compare the scope and VAT before choosing a quote.",
        links: [
          { label: "London property safety cost guide", href: "/resources/cost-guides#fire-risk-assessment" },
          { label: "Fire risk assessments", href: "/fire-safety/fire-risk-assessment" },
        ],
      },
      {
        question: "Can I do my own fire risk assessment?",
        answer: "Yes, if you are the responsible person, you are competent and the building is simple and low risk. For HMOs, blocks of flats and anywhere people sleep, use a competent assessor.",
        links: [
          { label: "Fire risk assessments", href: "/fire-safety/fire-risk-assessment" },
        ],
      },
      {
        question: "Who can carry out a fire risk assessment?",
        answer: "A competent person with the training and experience for your type of building. Look for a recognised qualification or third-party certification, professional indemnity insurance and examples of similar work. Competence matters most for HMOs, blocks and sleeping accommodation.",
        links: [
          { label: "Fire risk assessments", href: "/fire-safety/fire-risk-assessment" },
        ],
      },
      {
        question: "What happens after a fire risk assessment?",
        answer: "You receive a written report with prioritised findings and an action plan. The responsible person must act on the findings, record what is done, and review the assessment regularly and after changes. Repairs and equipment are usually carried out by separate providers.",
        links: [
          { label: "Fire risk assessments", href: "/fire-safety/fire-risk-assessment" },
        ],
      },
      {
        question: "Does an HMO need a fire risk assessment every year?",
        answer: "There is no fixed legal interval, but an HMO’s assessment should be reviewed regularly and after any change, and reviewing it at least yearly is common practice. Council licence conditions can set a shorter interval.",
        links: [
          { label: "Fire risk assessments", href: "/fire-safety/fire-risk-assessment" },
        ],
      },
      {
        question: "Do I need a fire risk assessment for a shop or small business?",
        answer: "Yes, if you are the responsible person for the premises. Carry out and regularly review a fire risk assessment. In England, record the full assessment and your fire safety arrangements regardless of how many people you employ.",
        links: [
          { label: "GOV.UK fire risk assessment recording duties", href: "https://www.gov.uk/government/publications/check-your-fire-safety-responsibilities-under-section-156-of-the-building-safety-act-2022/fire-safety-responsibilities-under-section-156-of-the-building-safety-act-2022" },
          { label: "Fire risk assessments", href: "/fire-safety/fire-risk-assessment" },
        ],
      },
      {
        question: "What are an employer’s fire safety duties?",
        answer: "Employers must carry out and review a fire risk assessment, keep escape routes clear, provide working alarms, emergency lighting and extinguishers where needed, train staff and keep records. The duties apply as soon as you have staff or control premises.",
        links: [
          { label: "Fire safety guide", href: "/fire-safety" },
        ],
      },
      {
        question: "What replaced fire safety certificates for businesses?",
        answer: "Fire certificates were replaced in 2006 by the fire risk assessment under the Fire Safety Order. There is no certificate to apply for. You carry out or commission an assessment and keep it up to date.",
        links: [
          { label: "Fire risk assessments", href: "/fire-safety/fire-risk-assessment" },
        ],
      },
    ],
  },
  {
    id: "fire-doors",
    title: "Fire Door Inspection FAQs",
    questions: [
      {
        question: "Do fire doors legally have to be inspected?",
        answer: "For relevant blocks of flats in England with a top storey more than 11 metres above ground, the responsible person must check communal fire doors at least every three months and use best endeavours to check flat entrance doors at least annually. In other buildings, inspection arrangements depend on the applicable duties and fire risk assessment.",
        links: [
          { label: "GOV.UK fire door guidance", href: "https://www.gov.uk/government/publications/fire-safety-england-regulations-2022-fire-door-guidance/fire-safety-england-regulations-2022-fire-door-guidance" },
          { label: "Fire door inspections", href: "/fire-safety/fire-door-inspection" },
        ],
      },
      {
        question: "How much does a fire door inspection cost?",
        answer: "Fire door inspections are usually priced per door, commonly about £10 to £65 each, often with a minimum charge. Detailed reports with photos and defect grading cost more.",
        links: [
          { label: "Fire door inspections", href: "/fire-safety/fire-door-inspection" },
        ],
      },
      {
        question: "What is the 11 metre rule for fire doors in flats?",
        answer: "In relevant blocks of flats in England where the top storey is more than 11 metres above ground, communal fire doors require quarterly checks. The responsible person must use best endeavours to check flat entrance fire doors annually.",
        links: [
          { label: "GOV.UK fire door guidance", href: "https://www.gov.uk/government/publications/fire-safety-england-regulations-2022-fire-door-guidance/fire-safety-england-regulations-2022-fire-door-guidance" },
          { label: "Fire door inspections", href: "/fire-safety/fire-door-inspection" },
        ],
      },
      {
        question: "Do flat entrance doors have to be fire doors?",
        answer: "In most flats, yes. A flat entrance door should be a fire door that closes properly and holds back fire and smoke. Since the Fire Safety Act 2021, the responsible person’s duties cover these doors in multi-occupied residential buildings. Older flats may need door upgrades.",
        links: [
          { label: "Fire door inspections", href: "/fire-safety/fire-door-inspection" },
        ],
      },
      {
        question: "What counts as a failed fire door inspection?",
        answer: "Common failures include gaps around the door, damaged or missing seals, faulty self-closers, wrong hinges, damaged frames or glazing, and doors wedged open. The report records each defect and how urgent it is.",
        links: [
          { label: "Fire door inspections", href: "/fire-safety/fire-door-inspection" },
        ],
      },
      {
        question: "What does a fire door inspection report look like?",
        answer: "A good report lists each door by location with a pass or fail, the defects found, photos where included and the repair needed. It should name the inspector and date, and it supports your fire risk assessment records.",
        links: [
          { label: "Fire door inspections", href: "/fire-safety/fire-door-inspection" },
        ],
      },
      {
        question: "Can I paint or modify a fire door?",
        answer: "You can paint a fire door if you don’t clog the seals or hinges, but cutting holes, adding locks or letterboxes, or changing the hardware can break its fire rating. Use certified parts and a competent fitter.",
        links: [
          { label: "Fire door inspections", href: "/fire-safety/fire-door-inspection" },
        ],
      },
      {
        question: "What are the fire door requirements for an HMO?",
        answer: "Fire doors in an HMO usually protect escape routes and bedrooms, and they must be self-closing, undamaged and rated for the risk. The exact standard depends on the layout and the council’s licence conditions, so check your fire risk assessment.",
        links: [
          { label: "Fire door inspections", href: "/fire-safety/fire-door-inspection" },
        ],
      },
      {
        question: "Who pays for fire doors in a block of flats, the freeholder or the leaseholder?",
        answer: "The responsible person is legally liable for fire doors in shared areas and for flat entrance doors. Who bears the cost depends on the lease and service charge terms, which often treat flat entrance doors differently. Check your lease and take advice.",
        links: [
          { label: "Fire door inspections", href: "/fire-safety/fire-door-inspection" },
        ],
      },
      {
        question: "How much does it cost to replace a fire door?",
        answer: "An installed internal FD30 fire door usually costs about £300 to £600, while flat entrance or higher-specification doors often cost £600 to £1,200 or more, depending on size, hardware and frame work. Quotes should include certification.",
        links: [
          { label: "Fire door inspections", href: "/fire-safety/fire-door-inspection" },
        ],
      },
    ],
  },
  {
    id: "fire-alarms",
    title: "Fire Alarm, Smoke and Heat Alarm FAQs",
    questions: [
      {
        question: "What are the smoke alarm rules for landlords?",
        answer: "Relevant landlords in England must provide at least one smoke alarm on every storey used as living accommodation, provide CO alarms where required and check required alarms work at the start of a new tenancy. Landlords must repair or replace a faulty alarm after it is reported and confirmed. Failure to comply with a remedial notice can lead to a penalty of up to £5,000.",
        links: [
          { label: "GOV.UK smoke and carbon monoxide alarm guidance", href: "https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants" },
          { label: "Smoke and heat alarms", href: "/fire-safety/smoke-heat-alarms" },
        ],
      },
      {
        question: "Will the fire brigade fit smoke alarms for free?",
        answer: "Some fire services fit alarms free for households they judge higher risk, such as older or disabled people. The London Fire Brigade offers free home fire safety visits. Landlords remain responsible for alarms in their lets.",
        links: [
          { label: "Smoke and heat alarms", href: "/fire-safety/smoke-heat-alarms" },
        ],
      },
      {
        question: "How much does smoke alarm installation cost?",
        answer: "A typical 3-bed home pays about £300 to £600 for an interlinked system, supplied and fitted. Mains-wired alarms usually cost about £55 to £125 each fitted, and battery alarms cost less.",
        links: [
          { label: "Smoke and heat alarms", href: "/fire-safety/smoke-heat-alarms" },
        ],
      },
      {
        question: "How often should a fire alarm be tested?",
        answer: "Test a manual call point weekly, using a different one each time, and have the system serviced by an engineer at least every six months. Test again after building work.",
        links: [
          { label: "Fire alarm installation and testing", href: "/fire-safety/fire-alarm-installation-testing" },
        ],
      },
      {
        question: "How many smoke alarms do I need in a 3-bedroom house?",
        answer: "For a rented home covered by the rules in England, provide at least one smoke alarm on each storey used as living accommodation. The number depends on the layout rather than bedroom count. A heat alarm in the kitchen may be appropriate or required by the building or licensing specification.",
        links: [
          { label: "GOV.UK smoke and carbon monoxide alarm guidance", href: "https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants" },
          { label: "Smoke and heat alarms", href: "/fire-safety/smoke-heat-alarms" },
        ],
      },
      {
        question: "Do smoke alarms have to be interlinked?",
        answer: "Not in existing private rentals in England, but interlinked mains alarms are required in new builds and are recommended, because one alarm triggers all. Council licences for HMOs often require them.",
        links: [
          { label: "Smoke and heat alarms", href: "/fire-safety/smoke-heat-alarms" },
        ],
      },
      {
        question: "Do I need an electrician to install smoke alarms?",
        answer: "Battery and sealed-battery alarms can be fitted by anyone competent. Mains-wired alarms should be installed by a qualified electrician.",
        links: [
          { label: "Smoke and heat alarms", href: "/fire-safety/smoke-heat-alarms" },
        ],
      },
      {
        question: "How often should smoke alarms be replaced?",
        answer: "Most smoke alarms should be replaced after about ten years, and the date is printed on the unit. Test them monthly and replace batteries as needed. Replace any that is damaged, discoloured or fails testing.",
        links: [
          { label: "Smoke and heat alarms", href: "/fire-safety/smoke-heat-alarms" },
        ],
      },
      {
        question: "Who is responsible for smoke alarm batteries, the landlord or the tenant?",
        answer: "Landlords must supply working alarms and check them at the start of each new tenancy. Tenants should test them regularly, replace batteries where they can and report faults. Once notified and the fault is confirmed, the landlord must repair or replace the alarm.",
        links: [
          { label: "GOV.UK smoke and carbon monoxide alarm guidance", href: "https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants" },
          { label: "Smoke and heat alarms", href: "/fire-safety/smoke-heat-alarms" },
        ],
      },
      {
        question: "Does an HMO need a fire alarm panel?",
        answer: "Not always. Small HMOs often use interlinked mains alarms, while larger or higher-risk HMOs may need a panel-based system. The type and grade depend on layout, occupancy and council licence conditions, and the fire risk assessment sets them.",
        links: [
          { label: "Fire alarm installation and testing", href: "/fire-safety/fire-alarm-installation-testing" },
        ],
      },
      {
        question: "How much does a commercial fire alarm system cost?",
        answer: "For small commercial premises, budget roughly £800 to £3,500 depending on the layout and specification. A small HMO system may cost around £2,000 to £6,000. Ask whether the quote includes programming, commissioning and certificates.",
        links: [
          { label: "London property safety cost guide", href: "/resources/cost-guides#fire-alarms" },
          { label: "Fire alarm installation and testing", href: "/fire-safety/fire-alarm-installation-testing" },
        ],
      },
    ],
  },
  {
    id: "extinguishers-and-lighting",
    title: "Fire Extinguisher and Emergency Lighting FAQs",
    questions: [
      {
        question: "How often do fire extinguishers need servicing?",
        answer: "Once a year for the basic service. Water, foam and powder units need an extended service about every five years and CO2 units about every ten, with monthly visual checks.",
        links: [
          { label: "Fire extinguisher servicing", href: "/fire-safety/fire-extinguisher-servicing" },
        ],
      },
      {
        question: "How much does fire extinguisher servicing cost?",
        answer: "Servicing usually costs about £5 to £15 per extinguisher plus a minimum visit charge of about £40 to £120. Extended services cost more.",
        links: [
          { label: "Fire extinguisher servicing", href: "/fire-safety/fire-extinguisher-servicing" },
        ],
      },
      {
        question: "How often must emergency lighting be tested?",
        answer: "Do a short function test monthly and a full-duration test, usually three hours, once a year. Record every result in the log book.",
        links: [
          { label: "Emergency lighting", href: "/fire-safety/emergency-lighting" },
        ],
      },
      {
        question: "How much does emergency lighting installation cost in London?",
        answer: "Installation is typically about £100 to £300 per fitting, with annual testing and certification around £100 to £200 for a small system. Wiring and access change the price.",
        links: [
          { label: "Emergency lighting", href: "/fire-safety/emergency-lighting" },
        ],
      },
      {
        question: "Do landlords or homeowners have to provide a fire extinguisher?",
        answer: "Not inside a single let home, where there is no general legal duty to provide one, although they can be useful. In shared areas, HMOs and workplaces, the fire risk assessment decides.",
        links: [
          { label: "Fire extinguisher servicing", href: "/fire-safety/fire-extinguisher-servicing" },
        ],
      },
      {
        question: "Are fire extinguishers required in an HMO?",
        answer: "Often yes for shared areas, but it depends on the HMO’s size, layout and the council’s licence conditions. The fire risk assessment sets the type and number, and any that are provided should be serviced yearly.",
        links: [
          { label: "Fire extinguisher servicing", href: "/fire-safety/fire-extinguisher-servicing" },
        ],
      },
      {
        question: "Is it cheaper to recharge an extinguisher or buy a new one?",
        answer: "For small water or powder units, replacement can cost about the same as an extended service, so many providers offer exchange. For larger units and CO2, servicing is usually cheaper. Ask for both prices.",
        links: [
          { label: "Fire extinguisher servicing", href: "/fire-safety/fire-extinguisher-servicing" },
        ],
      },
      {
        question: "Which buildings need emergency lighting?",
        answer: "Most non-domestic premises and the shared escape routes of flats and HMOs need it, because the lights must work if mains power fails. The fire risk assessment decides where. Single private homes usually don’t.",
        links: [
          { label: "Emergency lighting", href: "/fire-safety/emergency-lighting" },
        ],
      },
      {
        question: "What is an emergency lighting log book?",
        answer: "It is the record of every monthly function test and annual full-duration test, with dates, results and faults fixed. Inspectors and insurers often ask to see it. Keep it with your fire risk assessment records.",
        links: [
          { label: "Emergency lighting", href: "/fire-safety/emergency-lighting" },
        ],
      },
    ],
  },
  {
    id: "fire-strategy",
    title: "Fire Strategy Report FAQs",
    questions: [
      {
        question: "What is a fire strategy report?",
        answer: "A fire strategy report is a written plan showing how a building keeps people safe in a fire: how they escape, how fire is detected and held back, and how the fire service gets in. Designers and building control use it at design stage.",
        links: [
          { label: "Fire strategy reports", href: "/fire-safety/fire-strategy-report" },
        ],
      },
      {
        question: "Is a fire strategy report a legal requirement?",
        answer: "Not always by that name, but Building Regulations require fire safety to be designed in, and a fire strategy is the usual way to show it. For some London developments and higher-risk buildings it is effectively required.",
        links: [
          { label: "Fire strategy reports", href: "/fire-safety/fire-strategy-report" },
        ],
      },
      {
        question: "Is a fire strategy the same as a fire risk assessment?",
        answer: "No. A fire strategy is written at the design stage for a building being built or altered. A fire risk assessment covers a building already in use, under the Fire Safety Order.",
        links: [
          { label: "Fire strategy reports", href: "/fire-safety/fire-strategy-report" },
        ],
      },
      {
        question: "How much does a fire strategy report cost?",
        answer: "Small projects typically start from about £2,500 plus VAT, and larger, taller or more complex buildings cost more. The price depends on size, project stage and the number of revisions.",
        links: [
          { label: "Fire strategy reports", href: "/fire-safety/fire-strategy-report" },
        ],
      },
      {
        question: "What does a fire strategy report include?",
        answer: "It usually covers means of escape, fire detection and alarm, emergency lighting, compartmentation and fire doors, smoke control, structural fire resistance, fire service access and management arrangements. The content depends on the building type and design stage.",
        links: [
          { label: "Fire strategy reports", href: "/fire-safety/fire-strategy-report" },
        ],
      },
      {
        question: "At what stage of a project is a fire strategy needed?",
        answer: "Early. Fire strategy input works best at concept and design stage, before layouts are fixed, because later changes cost more. Building control normally expects it with the application, and it is updated as the design develops.",
        links: [
          { label: "Fire strategy reports", href: "/fire-safety/fire-strategy-report" },
        ],
      },
      {
        question: "Does an existing building need a fire strategy?",
        answer: "Not routinely. Buildings in use rely on a fire risk assessment. A retrospective fire strategy may be needed after a change of use or major works, when records are missing, or if building control or an insurer asks for one.",
        links: [
          { label: "Fire strategy reports", href: "/fire-safety/fire-strategy-report" },
        ],
      },
    ],
  },
  {
    id: "surveys",
    title: "Asbestos Survey FAQs",
    questions: [
      {
        question: "Is an asbestos survey a legal requirement in the UK?",
        answer: "The Control of Asbestos Regulations 2012 require the duty holder of non-domestic premises and the shared areas of residential buildings to manage asbestos. A survey is the usual way to start.",
        links: [
          { label: "Asbestos management surveys", href: "/property-surveys/asbestos-management-survey" },
          { label: "HSE duty to manage asbestos", href: "https://www.hse.gov.uk/asbestos/duty/" },
        ],
      },
      {
        question: "Does a landlord have to provide an asbestos survey?",
        answer: "The duty to manage asbestos applies to common parts of multi-occupancy homes and to non-domestic premises. A survey is often needed to identify asbestos, although the duty holder can sometimes use sufficient existing information. The duty does not normally cover private living areas. Check for asbestos before refurbishment work that could disturb suspect materials.",
        links: [
          { label: "HSE duty to manage asbestos", href: "https://www.hse.gov.uk/asbestos/duty/" },
          { label: "Asbestos management surveys", href: "/property-surveys/asbestos-management-survey" },
        ],
      },
      {
        question: "How much does an asbestos survey cost in London?",
        answer: "A residential management survey typically costs about £200 to £400 in London, and commercial surveys about £350 to £2,000 or more depending on size. Laboratory analysis may be extra.",
        links: [
          { label: "Asbestos management surveys", href: "/property-surveys/asbestos-management-survey" },
        ],
      },
      {
        question: "What should I do if a survey finds asbestos?",
        answer: "Follow the surveyor’s advice and record the material in the asbestos register where required. Material in good condition can often remain in place and be monitored. If it is damaged or likely to be disturbed, get specialist advice before work starts. Some work requires a licensed asbestos contractor.",
        links: [
          { label: "HSE duty to manage asbestos", href: "https://www.hse.gov.uk/asbestos/duty/" },
          { label: "Asbestos management surveys", href: "/property-surveys/asbestos-management-survey" },
        ],
      },
      {
        question: "Can I test for asbestos myself?",
        answer: "Not safely. Disturbing a suspect material can release fibres, so don’t scrape or drill it. A competent person should take samples, and a laboratory should analyse them.",
        links: [
          { label: "Asbestos management surveys", href: "/property-surveys/asbestos-management-survey" },
          { label: "HSE guidance on arranging a survey", href: "https://www.hse.gov.uk/asbestos/duty/arrange-asbestos-survey.htm" },
        ],
      },
      {
        question: "Who is responsible for asbestos in a commercial property?",
        answer: "The duty holder, usually the owner, landlord or whoever controls repair and maintenance under the lease. In multi-let buildings, that may be the landlord for shared parts and the tenant for their own unit.",
        links: [
          { label: "Property surveys guide", href: "/property-surveys" },
        ],
      },
      {
        question: "What should an asbestos management survey include?",
        answer: "A management survey identifies suspected asbestos-containing materials and records their location, extent and condition. It may require minor intrusion and samples taken by a competent surveyor. The findings support an asbestos register and management plan.",
        links: [
          { label: "HSE guidance on arranging a survey", href: "https://www.hse.gov.uk/asbestos/duty/arrange-asbestos-survey.htm" },
          { label: "Asbestos management surveys", href: "/property-surveys/asbestos-management-survey" },
        ],
      },
      {
        question: "What does an asbestos surveyor do during the survey?",
        answer: "The surveyor walks the building, inspects accessible areas, samples suspect materials, photographs and records each location, and notes condition and risk. Samples go to a laboratory, and you receive the report afterwards.",
        links: [
          { label: "Asbestos management surveys", href: "/property-surveys/asbestos-management-survey" },
        ],
      },
      {
        question: "When is a refurbishment asbestos survey required?",
        answer: "Before any refurbishment, demolition or major work that could disturb the building’s fabric. A refurbishment survey is intrusive and covers the areas to be worked on, unlike a management survey.",
        links: [
          { label: "Asbestos management surveys", href: "/property-surveys/asbestos-management-survey" },
        ],
      },
      {
        question: "Is asbestos dangerous if it isn’t disturbed?",
        answer: "Asbestos in good condition and left undisturbed poses a low risk. The danger comes when fibres are released by damage, drilling or breakdown, which is why it is surveyed, recorded and monitored rather than always removed.",
        links: [
          { label: "Asbestos management surveys", href: "/property-surveys/asbestos-management-survey" },
        ],
      },
      {
        question: "What is an asbestos register, and do I have to report asbestos?",
        answer: "An asbestos register records where asbestos is, its condition and how it is managed. There is generally no duty to report asbestos to HSE just for finding it, but licensed removal work must be notified. Tell contractors and occupiers before any work.",
        links: [
          { label: "Asbestos management surveys", href: "/property-surveys/asbestos-management-survey" },
        ],
      },
      {
        question: "Do I need an asbestos report to sell a commercial property?",
        answer: "No law requires one to sell, but buyers, lenders and solicitors usually ask whether an asbestos register or survey exists, because the buyer inherits the duty. Having one ready can speed up a sale.",
        links: [
          { label: "Property surveys guide", href: "/property-surveys" },
        ],
      },
    ],
  },
  {
    id: "property-management",
    title: "Property Safety Coordination FAQs",
    questions: [
      {
        question: "What is property safety management?",
        answer: "It means arranging and tracking the safety checks a property needs, such as gas, electrical, fire and asbestos, and keeping certificates and renewal dates in one place. It is different from lettings management.",
        links: [
          { label: "Property safety management", href: "/property-surveys/property-safety-management" },
        ],
      },
      {
        question: "What is the best way to track certificate expiry dates?",
        answer: "Keep one schedule per property listing each certificate, the provider, the date issued and the next due date, and set reminders weeks ahead. Store copies together so they are easy to show tenants, councils and insurers.",
        links: [
          { label: "Property safety management", href: "/property-surveys/property-safety-management" },
        ],
      },
      {
        question: "What records should a landlord keep, and for how long?",
        answer: "Keep each gas safety record for at least two years, plus the current EICR, EPC, alarm test dates, fire risk assessments and proof of repairs. Many landlords keep records longer in case of a dispute.",
        links: [
          { label: "Property safety management", href: "/property-surveys/property-safety-management" },
        ],
      },
      {
        question: "What are a managing agent’s responsibilities for safety checks?",
        answer: "It depends on the management agreement. Agents often arrange and record checks, but the owner stays legally responsible, and an agent who controls shared areas can also be the responsible person. Confirm in writing who holds each duty.",
        links: [
          { label: "Property safety management", href: "/property-surveys/property-safety-management" },
        ],
      },
      {
        question: "Who is responsible for fire safety in a block of flats, the freeholder or the leaseholder?",
        answer: "The responsible person, usually the freeholder, landlord or managing agent who controls the shared areas, must assess fire risk and keep the assessment up to date. Leaseholders look after their own flat. Costs follow the lease.",
        links: [
          { label: "Fire risk assessments", href: "/fire-safety/fire-risk-assessment" },
        ],
      },
    ],
  },
  {
    id: "costs-and-booking",
    title: "Costs and Quotes FAQs",
    link: { label: "London property safety cost guide", href: "/resources/cost-guides" },
    questions: [
      {
        question: "How much do landlord safety certificates cost in London?",
        answer: "Indicative London budgets are £80 to £120 for a gas safety check, £130 to £350 for a landlord EICR and about £300 to £450 plus VAT for a small HMO fire risk assessment. Scope, access and VAT affect the quote.",
        links: [
          { label: "London property safety cost guide", href: "/resources/cost-guides" },
        ],
      },
      {
        question: "Do you charge before the inspection?",
        answer: "No. There is no payment when you enquire, and we confirm the price before any work is booked.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "Why do safety check prices vary?",
        answer: "Prices depend on property size, number of circuits, appliances, doors or alarms, access, location, the level of reporting and the provider’s own rates. A cheap quote may exclude the certificate or repairs, so compare what each includes.",
        links: [
          { label: "How quotes are confirmed", href: "/resources/cost-guides#confirm-price" },
        ],
      },
      {
        question: "What does a quote include, and what is extra?",
        answer: "A good quote states the checks covered, the certificate or report, VAT, any call-out or minimum charge, and travel or access costs. Repairs, parts and re-tests found during a check are usually quoted separately. Ask what is excluded before you agree.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "Are repairs quoted separately?",
        answer: "Yes. Inspections and tests produce a report or certificate, while repairs, replacements and new equipment are quoted after the check, often by a different provider. You can compare quotes and keep records of each fix.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "Is there a call-out fee?",
        answer: "Some providers charge a minimum visit or call-out fee, especially for small jobs such as PAT testing. Others build it into the price. We confirm the full price, including any minimum charge, before any work is booked.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "Does booking several checks together reduce the cost?",
        answer: "It can. Combining checks at one property or across a portfolio can cut travel and call-out costs, and some providers offer a package price. Savings aren’t guaranteed, so ask for a combined quote.",
        links: [
          { label: "How to keep safety check costs down", href: "/resources/cost-guides#save-on-costs" },
        ],
      },
      {
        question: "Can I get a price without a site visit?",
        answer: "Often yes for standard jobs. Gas safety checks, EICRs on typical homes and smoke alarms can be priced from your postcode, property type and number of appliances or circuits. Larger buildings, fire strategy reports and asbestos surveys may need more detail.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "Are safety certificate costs tax-deductible for landlords?",
        answer: "Routine safety checks may qualify as running costs for a letting business. Improvements can be treated differently, and the treatment depends on your circumstances. Check HMRC’s allowable-expense guidance or ask an accountant.",
        links: [
          { label: "HMRC guidance on allowable rental expenses", href: "https://www.gov.uk/renting-out-a-property/paying-tax" },
        ],
      },
    ],
  },
  {
    id: "booking",
    title: "Booking, Process and Who Does the Work FAQs",
    questions: [
      {
        question: "Who can issue a gas safety record or an EICR?",
        answer: "A Gas Safe registered engineer must issue a gas safety record. An EICR must come from a qualified, competent electrician, usually registered with a scheme such as NICEIC or NAPIT. We tell you who does the work before you book.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "How do I arrange landlord safety checks in London?",
        answer: "For a live enquiry, share your postcode, property type and the checks you need. One enquiry can cover several checks. Our current form is a demonstration, and the live process will be confirmed before launch.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "What happens after I submit an enquiry?",
        answer: "The current website form is a demonstration. It does not send or store your details, trigger a callback or create a booking. In the planned service, availability, scope and price will be agreed before any booking.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "Is an enquiry a booking?",
        answer: "No. London Fire Safety Group connects you with providers, and work is booked only after you agree scope, access and price. The provider carries out the work and issues the certificate or report.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "Who carries out the inspection, and who issues the certificate?",
        answer: "The provider carries out the inspection and issues the certificate or report, not London Fire Safety Group. We connect you with suitably qualified providers, such as Gas Safe registered engineers for gas work, and say clearly who does what.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "Will I speak to a person or an AI agent?",
        answer: "The preview does not trigger a callback. An AI-assisted first conversation is planned for the live service, and we will explain how it works before it is available.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "Which London boroughs do you cover, and how is availability confirmed?",
        answer: "We are preparing a London pilot. The coverage list shows the areas we are exploring. In the live service, availability will depend on the postcode, check and provider.",
        links: [
          { label: "London coverage", href: "/#coverage-heading" },
        ],
      },
      {
        question: "How quickly can the checks be arranged?",
        answer: "Timing depends on the check, postcode and provider availability. In the live service, timing will be confirmed along with the scope and price before booking.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "Do I or my tenant need to be at the property?",
        answer: "Someone usually needs to give access, and the provider confirms the arrangements. For gas safety checks and EICRs, tenants normally need notice and access to every room and the consumer unit. Landlords can attend or arrange access through the agent.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "What should I prepare or share before the visit?",
        answer: "Share the postcode, how the building is used and any earlier certificates or reports, such as a gas safety record, EICR or fire risk assessment. Make sure the provider can reach the boiler, consumer unit, doors and any plant areas, and tell tenants the date.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        question: "Can one company arrange all my certificates, for one property or several?",
        answer: "Yes. We help you arrange fire, gas, electrical and survey checks through one enquiry, for a single property or a portfolio, with suitable providers for each check. Each check is still carried out and certified by its own provider.",
        links: [
          { label: "Property safety management", href: "/property-surveys/property-safety-management" },
        ],
      },
      {
        question: "Do I need all the landlord certificates at once?",
        answer: "No. Each certificate has its own due date, and some checks apply only to certain properties, such as HMOs. You can arrange them together to save time, or as each falls due.",
        links: [
          { label: "Landlord certificates and legal duties", href: "#landlord-law" },
        ],
      },
      {
        question: "How do I check a provider’s registration before I book?",
        answer: "Ask for the provider’s registration number and check it with the scheme. Gas Safe engineers appear on the Gas Safe Register, and electricians on the NICEIC or NAPIT registers. We tell you who does the work so you can check first.",
        links: [
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
    ],
  },
];
