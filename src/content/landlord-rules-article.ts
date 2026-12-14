type ArticleBlock =
  | { kind: 'paragraph' | 'heading'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; headings: string[]; rows: string[][] };

type ArticleSection = { id: string; title: string; blocks: ArticleBlock[] };

export const articleIntro = ["The new rules for landlords in 2026 changed tenancy law in England on 1 May 2026, but they did not change the core safety certificate rules. You still need a gas safety record every 12 months, an EICR at least every five years, working smoke and carbon monoxide alarms, and a valid EPC. What has changed is the paperwork around those checks: Section 21 has ended, tenancies now roll on, a landlord database is arriving from late 2026, and a higher EPC standard is planned for 1 October 2030.", "This guide separates what has already happened from what is coming, shows which safety rules are unchanged, and ends with a checklist you can work through property by property. It covers private rented homes in England and points out where Wales, Scotland and Northern Ireland differ. It is general information, not legal advice, so check GOV.UK for your own situation."];
export const articleByline = "By [author name and credentials] · Reviewed by [name and qualification] · Last updated [date]";
export const articleQuote = {
  "title": "Arrange Your Landlord Safety Checks",
  "body": "The new rules for landlords in 2026 add paperwork, but the safety checks themselves stay the same. Tell us your postcode, property type and the checks you need, and we connect you with suitable providers, with scope and price agreed before any work is booked. There is no payment when you enquire. Get a quote and keep your renewal dates together with our landlord compliance checklist in the Safety Guides."
};
export const articleSources = {
  "title": "Sources and further reading:",
  "labels": [
    "Renters’ Rights Act: overview for landlords (GOV.UK)",
    "Renters’ Rights Act implementation roadmap (GOV.UK)",
    "Improving the energy performance of privately rented homes: government response (GOV.UK)"
  ]
};

export const articleSections: ArticleSection[] = [
  {
    id: "key-dates",
    title: "Key Dates for Landlords in 2026 and Beyond",
    blocks: [
      {
        kind: "table",
        headings: ["Date", "What happens"],
        rows: [
          ["27 October 2025", "The Renters’ Rights Act 2025 became law"],
          ["1 May 2026", "Phase 1 starts: Section 21 ends, tenancies become rolling, new rent, pet and fairness rules apply"],
          ["31 May 2026", "Deadline to give existing tenants the government’s Renters’ Rights Act information sheet"],
          ["From late 2026", "Phase 2: the private rented sector database rolls out, followed by the Landlord Ombudsman once the database is fully running"],
          ["Dates to be confirmed", "Phase 3: the Decent Homes Standard and Awaab’s Law extend to private rentals, after consultation"],
          ["1 October 2030", "Planned EPC C-equivalent minimum for all tenancies in England and Wales"],
        ],
      },
      { kind: "paragraph", text: "Phase 2 and 3 timings can shift, so check the GOV.UK roadmap before you plan around them." },
    ],
  },
  {
    id: "new-rules",
    title: "What Are the New Rules for Landlords in 2026?",
    blocks: [
      { kind: "paragraph", text: "The main change is the Renters’ Rights Act 2025, which reforms private renting in England. It is mostly about tenancies, rent and tenant protections. It is not a safety law, but it raises the stakes for getting your records right, because councils can now issue bigger penalties." },
      { kind: "heading", text: "The Renters’ Rights Act: What Started on 1 May 2026" },
      { kind: "list", items: ["Section 21 ended. Landlords can no longer evict without a reason and must use a legal ground for possession.", "Rolling tenancies. Assured shorthold tenancies became assured periodic tenancies with no fixed end date, and tenants can leave with two months’ notice.", "Rent rules. Rent can rise once a year, with at least two months’ notice on the official form, and tenants can challenge above-market increases at a tribunal. Rent in advance is capped at one month, and bidding wars are banned.", "Pets. Tenants can ask to keep a pet, and landlords must consider the request fairly.", "Fairness. Blanket bans on tenants who receive benefits or have children are not allowed.", "Information sheet. Landlords had to give existing tenants the government’s information sheet by 31 May 2026 and must give new tenants a written statement of terms.", "Bigger penalties. Councils can fine landlords up to £7,000 for many breaches, and up to £40,000 for serious or repeated ones."] },
      { kind: "paragraph", text: "The GOV.UK overview for landlords lists each change in full." },
      { kind: "heading", text: "Other Changes Landlords Should Know" },
      { kind: "paragraph", text: "Two larger changes are still to come. A national private rented sector database will require landlords to register themselves and their properties, with a regional rollout from late 2026. A Landlord Ombudsman will then handle tenant complaints, and landlords will have to join it. Later, the Decent Homes Standard and Awaab’s Law will set minimum condition standards for private rentals, with dates to be set after consultation." },
      { kind: "paragraph", text: "You don’t need to act on these yet, but start gathering the basics now: property addresses, tenancy details and a clean set of certificates." },
      { kind: "heading", text: "What Has Not Changed for Safety Certificates" },
      { kind: "paragraph", text: "The Act did not change your gas, electrical, alarm or fire safety duties. They come from separate laws and still apply in full. Before May 2026, missing paperwork such as a gas safety record or EPC could stop a Section 21 notice. That route has gone, but councils still enforce the safety rules directly, and fines and prosecutions don’t depend on eviction at all." },
    ],
  },
  {
    id: "who-is-affected",
    title: "Who Do the New Rules Apply To?",
    blocks: [
      { kind: "paragraph", text: "The Renters’ Rights Act applies to private landlords in England, including HMO owners and letting agents acting for them. Housing law is devolved, so if you searched for new rules for landlords 2026 UK, note that Wales, Scotland and Northern Ireland have their own tenancy rules. The planned EPC change is different: it covers England and Wales." },
      { kind: "paragraph", text: "HMOs carry extra duties, including a fire risk assessment and any licence conditions set by the council. Agents must follow the same rules as the landlord they act for, but the landlord stays legally responsible." },
    ],
  },
  {
    id: "safety-certificates",
    title: "Landlord Safety Certificate Rules in England",
    blocks: [
      { kind: "paragraph", text: "These rules were not changed by the 2026 reforms, and they carry some of the heaviest penalties." },
      { kind: "heading", text: "Gas Safety Record" },
      { kind: "paragraph", text: "Every gas appliance, flue and pipe you supply must be checked every 12 months by a Gas Safe registered engineer, who issues a Landlord Gas Safety Record. Give existing tenants a copy within 28 days of the check and new tenants a copy before they move in. Keep each record for at least two years. Failing to meet these duties is a criminal offence. See how the check works on our gas safety check page." },
      { kind: "heading", text: "Electrical Safety (EICR)" },
      { kind: "paragraph", text: "A qualified person must inspect and test the electrical installation at least every five years, or sooner if the report says so. Give tenants the report within 28 days, or before a new tenant moves in, and complete any required repairs within 28 days or the shorter time stated. Councils can fine landlords up to £30,000. Read more on our residential EICR page." },
      { kind: "heading", text: "Smoke and Carbon Monoxide Alarms" },
      { kind: "paragraph", text: "Fit at least one smoke alarm on every storey used as living space, and a carbon monoxide alarm in any room used as living space with a fixed combustion appliance, apart from a gas cooker. Test them at the start of each tenancy. Fines can reach £5,000. See our smoke and heat alarms page and carbon monoxide alarms page." },
      { kind: "heading", text: "Fire Risk Assessments for HMOs and Shared Areas" },
      { kind: "paragraph", text: "The Fire Safety Order requires a fire risk assessment for HMOs and the shared areas of multi-occupied buildings. In residential buildings over 11 metres, the 2022 regulations also require regular fire door checks. A single let home is not covered inside the flat. See our fire risk assessment page, or the plain-English summary in our Safety Guides." },
      { kind: "paragraph", text: "PAT testing is not a legal requirement for landlords, though it is the usual way to show supplied appliances are safe." },
    ],
  },
  {
    id: "epc",
    title: "EPC Rules for Landlords in 2026",
    blocks: [
      { kind: "heading", text: "Current Minimum EPC Rating" },
      { kind: "paragraph", text: "A rented home in England and Wales needs a valid EPC rated E or above, and an EPC lasts ten years. Homes rated F or G can’t normally be let unless an exemption is registered. Under today’s rules, landlords aren’t required to spend more than £3,500 on improvements to reach the minimum." },
      { kind: "heading", text: "New EPC Rules for Landlords: The Planned Move to C by 2030" },
      { kind: "paragraph", text: "The government has confirmed that privately rented homes in England and Wales must meet an EPC C-equivalent standard from 1 October 2030, for all tenancies. The main points:" },
      { kind: "list", items: ["Higher spending cap. Landlords must spend up to £10,000 per property on improvements, or less where that figure is 10% or more of the property’s value. The government estimates the average spend at about £5,400.", "Exemptions. If the cap is reached and the home still falls short, an exemption lasting up to ten years can be registered.", "Tougher enforcement. The maximum fine rises to £30,000 per breach.", "New EPC measures. EPCs are being reformed, with a fabric performance standard plus either a heating or a smart readiness standard. A home with an existing EPC rated C or above before 1 October 2029 is treated as compliant until that EPC expires."] },
      { kind: "paragraph", text: "The regulations still have to be finalised, so details may change. The government response sets out the confirmed policy." },
      { kind: "heading", text: "What Landlords Should Do Now" },
      { kind: "list", items: ["Check the rating and expiry date on every property’s EPC.", "Read the recommendations on each EPC and note the likely cost.", "Plan upgrades over several years instead of in 2030.", "Keep invoices and evidence of work, because they support exemptions."] },
      { kind: "paragraph", text: "EPCs are arranged separately from the safety checks we coordinate, but the renewal date belongs on the same schedule." },
    ],
  },
  {
    id: "penalties",
    title: "Penalties for Not Complying",
    blocks: [
      {
        kind: "table",
        headings: ["Rule", "Possible penalty"],
        rows: [
          ["Gas safety checks and records", "Criminal offence, with prosecution"],
          ["Electrical safety (EICR)", "Civil penalty of up to £30,000"],
          ["Smoke and carbon monoxide alarms", "Civil penalty of up to £5,000"],
          ["Renters’ Rights Act breaches", "Up to £7,000, rising to £40,000 for serious or repeated breaches"],
          ["Illegal eviction", "Up to £40,000"],
          ["EPC minimum (current rules)", "Up to £5,000"],
          ["EPC minimum (planned 2030 rules)", "Up to £30,000 per breach"],
        ],
      },
      { kind: "paragraph", text: "Missing certificates can also cause problems with insurers and HMO licensing teams." },
    ],
  },
  {
    id: "landlord-checklist",
    title: "Landlord Compliance Checklist for 2026",
    blocks: [
      { kind: "paragraph", text: "Use this landlord compliance checklist for each property, and check that every date is in the diary. A landlords compliance checklist only works if each item has an owner, a due date and a copy of the evidence." },
      { kind: "heading", text: "Certificates and Renewal Dates" },
      {
        kind: "table",
        headings: ["Item", "How often", "Notes"],
        rows: [
          ["Gas safety record", "Every 12 months", "Gas Safe registered engineer"],
          ["EICR", "At least every 5 years", "Complete repairs within 28 days"],
          ["EPC", "Every 10 years", "E or above now, C planned for 2030"],
          ["Smoke and CO alarms", "Test at the start of each tenancy", "Fit by storey and appliance rules"],
          ["Fire risk assessment", "Review regularly", "HMOs and shared areas"],
          ["Renters’ Rights Act paperwork", "At each new tenancy", "Written statement of terms"],
          ["Landlord database registration", "When it opens", "Watch GOV.UK for the date"],
        ],
      },
      { kind: "heading", text: "Documents to Give Tenants" },
      { kind: "list", items: ["The gas safety record, within 28 days of each check or before move-in", "The EICR, within 28 days or before move-in", "The EPC", "The written statement of terms for new tenancies, and the information sheet for older ones"] },
      { kind: "paragraph", text: "Keep proof of when and how you supplied each one." },
      { kind: "heading", text: "Records to Keep" },
      { kind: "list", items: ["Gas safety records for at least two years", "The current EICR and proof that repairs were completed", "The EPC and its expiry date", "Alarm test dates and who carried them out", "Fire risk assessments and action logs", "Rent increase notices and tenant correspondence"] },
      { kind: "paragraph", text: "A single schedule keeps all of this in one place. Our property safety management page explains how that works across one property or a portfolio." },
    ],
  },
  {
    id: "london-costs",
    title: "How Much Does Landlord Compliance Cost in London?",
    blocks: [
      { kind: "paragraph", text: "Typical London prices are about £80 to £120 for a gas safety check, £130 to £350 for an EICR, and from about £300 for an HMO fire risk assessment. For a 2-bed rented flat, the yearly cost of gas and electrical checks averages roughly £110 to £170. A small HMO often spends about £600 to £1,000 a year across gas, electrical, fire risk assessment, extinguisher and emergency lighting checks." },
      { kind: "paragraph", text: "These are indicative figures before repairs and new equipment. Our Cost Guides break down each price, and what affects it." },
    ],
  },
  {
    id: "common-mistakes",
    title: "Common Safety Certificate Mistakes Landlords Make",
    blocks: [
      { kind: "list", items: ["Letting the gas record lapse. Book the check early enough that the 12-month date never passes.", "Skipping the tenant copy. A valid certificate doesn’t help if you can’t show tenants received it.", "Leaving EICR repairs open. The 28-day deadline applies even when the report is otherwise fine.", "Forgetting alarm tests. Alarms must be checked at the start of every tenancy.", "Assuming the agent has it covered. The landlord stays responsible, so ask for copies.", "Ignoring the EPC expiry date. An expired EPC is easy to miss until the next letting."] },
    ],
  },
];

export const articleFaq = {
  "title": "New Landlord Rules FAQs",
  "questions": [
    {
      "question": "Do I need to register on the landlord database now?",
      "answer": "Not yet. The database rolls out regionally from late 2026, and registration will be required once it opens in your area. Watch GOV.UK and your council for the date, and keep your property and tenancy details ready."
    },
    {
      "question": "Do I need to improve my rental if it is already above an E rating?",
      "answer": "Possibly. From 1 October 2030 the minimum moves to the C-equivalent standard. A property already rated C or above on an existing EPC before 1 October 2029 is treated as compliant until that EPC expires, so check both the rating and the expiry date."
    },
    {
      "question": "Who enforces the landlord rules?",
      "answer": "Local councils enforce most of them, by issuing civil penalties and, for serious cases, prosecuting. Gas safety is also enforced through the criminal courts. Tenants can report concerns to the council’s housing team."
    }
  ],
  "referral": "For more answers on certificates, costs and who does the work, see our FAQs page."
};
