import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { Header, Footer } from '@/components/landing-sections';
import { LeadForm } from '@/components/lead-form';
import { landlordRulesPost as post } from '@/content/blog';
import { ResourceContents } from '../../resources/resource-contents';
import styles from '../../resources/blog/blog.module.css';

export const metadata: Metadata = {
  title: 'New Rules for Landlords 2026 (UK): Safety Certificate Changes',
  description: 'New rules for landlords 2026: what the Renters’ Rights Act changed, what hasn’t, EPC C by 2030, penalties and a landlord compliance checklist for England.',
  alternates: { canonical: post.href },
};

const guidance = {
  landlords: 'https://www.gov.uk/guidance/renters-rights-act-an-overview-for-landlords',
  roadmap: 'https://www.gov.uk/government/publications/renters-rights-act-2025-implementation-roadmap/implementing-the-renters-rights-act-2025-our-roadmap-for-reforming-the-private-rented-sector',
  database: 'https://www.gov.uk/guidance/register-your-rental-property-service-guidance-for-landlords',
  terms: 'https://www.gov.uk/assured-tenancy-agreements-a-guide-for-landlords/written-information-you-need-to-give-to-your-tenant',
  sheet: 'https://www.gov.uk/government/publications/the-renters-rights-act-information-sheet-2026',
  epc: 'https://www.gov.uk/guidance/domestic-private-rented-property-minimum-energy-efficiency-standard-landlord-guidance',
  epcFuture: 'https://www.gov.uk/government/consultations/improving-the-energy-performance-of-privately-rented-homes-2025-update/outcome/improving-the-energy-performance-of-privately-rented-homes-government-response-html',
  electrical: 'https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance',
  penalties: 'https://www.gov.uk/government/publications/civil-penalties-under-the-renters-rights-act-2025-and-other-housing-legislation/civil-penalties-under-the-renters-rights-act-2025-and-other-housing-legislation',
  gas: 'https://www.hse.gov.uk/gas/domestic/faqlandlord.htm',
  alarms: 'https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants',
};

const contents = [
  ['Key dates', 'key-dates'], ['What changed', 'new-rules'], ['Who is affected', 'who-is-affected'],
  ['Safety certificates', 'safety-certificates'], ['EPC rules', 'epc'], ['Penalties', 'penalties'],
  ['Landlord checklist', 'landlord-checklist'], ['London costs', 'london-costs'], ['Common mistakes', 'common-mistakes'],
  ['FAQs', 'article-faqs'], ['Sources', 'sources'],
] as const;

const dates = [
  ['27 October 2025', 'The Renters’ Rights Act 2025 received Royal Assent.'],
  ['1 May 2026', 'The main tenancy reforms began in England, including the end of section 21 for new notices and the move to assured periodic tenancies for most affected lets.'],
  ['31 May 2026', 'Deadline to give eligible existing tenants the government’s information sheet.'],
  ['15 December 2026', 'The rental property register starts its regional rollout in the West Midlands.'],
  ['15 July to 14 October 2027', 'Published registration window for eligible occupied rental properties in London.'],
  ['2028 and later phases', 'The roadmap expects mandatory Landlord Ombudsman membership in 2028. Check the timetable for the Decent Homes Standard and Awaab’s Law.'],
  ['1 October 2030', 'Planned deadline for the higher energy-efficiency standard in England and Wales.'],
];

const penalties = [
  ['Gas safety checks and records', 'Breaches can lead to criminal prosecution.'],
  ['Electrical safety standards', 'Up to £40,000 for specified breaches under current enforcement guidance. Earlier breaches may be subject to the previous rules.'],
  ['Smoke and carbon monoxide alarms', 'Up to £5,000 for failing to comply with a remedial notice.'],
  ['Renters’ Rights Act duties', 'Up to £7,000 for a breach and up to £40,000 for specified offences, including certain repeated breaches.'],
  ['Illegal eviction', 'Prosecution or a civil penalty of up to £40,000 for the offence.'],
  ['Current minimum EPC standard', 'Up to £5,000 in combined financial penalties per property under the current domestic rules.'],
  ['Planned higher energy standard', 'The policy proposes a maximum of £30,000 per property per breach.'],
];

const checklist = [
  ['Gas safety record', 'Every 12 months where required', 'Use a Gas Safe registered engineer.'],
  ['EICR', 'At least every five years or sooner if specified', 'Complete required work within the stated deadline.'],
  ['EPC', 'Usually valid for ten years', 'Check the rating, expiry and any valid exemption.'],
  ['Smoke and CO alarms', 'Test at the start of each new tenancy', 'Check the requirements for each storey and appliance.'],
  ['Fire risk assessment', 'Review regularly and after significant changes', 'Check duties for HMOs and shared areas.'],
  ['Tenancy paperwork', 'At the start of a new tenancy', 'Give the required written information and record when it was sent.'],
  ['Rental property register', 'London window runs 15 July to 14 October 2027', 'Check eligibility and any rules that apply when advertising or letting a property.'],
];

const relatedResources = [
  { title: 'Safety Guides', description: 'Find the checks your property may need and when to renew them.', href: '/resources/safety-guides#landlord-checklist', icon: 'shield' },
  { title: 'Cost Guides', description: 'Compare indicative London prices and typical annual budgets.', href: '/resources/cost-guides', icon: 'document' },
  { title: 'Property Safety FAQs', description: 'Find answers about landlord duties, inspections and booking.', href: '/resources/faqs#landlord-law', icon: 'building' },
];

function ArticleTable({ headings, rows, label }: { headings: string[]; rows: string[][]; label: string }) {
  return (
    <div className={styles.tableFrame}>
      <table aria-label={label}>
        <thead><tr>{headings.map(heading => <th scope="col" key={heading}>{heading}</th>)}</tr></thead>
        <tbody>{rows.map(([label, ...cells]) => (
          <tr key={label}><th scope="row">{label}</th>{cells.map((value, index) => <td key={headings[index + 1]}>{value}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

export default function LandlordRulesArticle() {
  return (
    <>
      <Header />
      <main id="main">
        <header className={styles.hero}>
          <div className={`container ${styles.articleHero}`}>
            <div>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <Link href="/resources">Resources</Link><span aria-hidden="true">/</span>
                <Link href="/resources/blog">Blog</Link><span aria-hidden="true">/</span>
                <span aria-current="page">{post.title}</span>
              </nav>
              <h1>{post.title}</h1>
              <p className={styles.articleMeta}>
                <span>Law and updates</span><time dateTime={post.date}>{post.dateLabel}</time><span>{post.readTime}</span>
              </p>
            </div>
            <div className={styles.articleImage}>
              <Image src={post.image} alt="London skyline across the River Thames" fill preload sizes="(max-width: 700px) 90vw, (max-width: 1400px) 37vw, 480px" />
            </div>
          </div>
        </header>

        <div className={`container ${styles.articleLayout}`}>
          <ResourceContents links={contents} related={{ href: '/resources/blog', label: 'All blog articles' }} />
          <article className={styles.article}>
            <p className={styles.lead}>England’s private tenancy rules changed on 1 May 2026. Landlords still need to meet the gas, electrical, alarm and fire safety duties that apply to their property. The rental property register adds another date to plan for, and a higher energy-efficiency standard is planned for 2030.</p>
            <aside className={styles.takeaways} aria-labelledby="takeaways-heading">
              <h2 id="takeaways-heading">Key takeaways</h2>
              <ul>
                <li>Most affected private tenancies in England became periodic on 1 May 2026, and landlords can no longer serve new section 21 notices.</li>
                <li>Keep annual gas records, five-year electrical reports and alarm checks up to date where the duties apply.</li>
                <li>The published London window for registering eligible occupied rentals is 15 July to 14 October 2027.</li>
                <li>Check your current EPC and plan for the higher standard proposed for 1 October 2030.</li>
              </ul>
            </aside>

            <section id="key-dates" data-resource-topic="key-dates">
              <h2>Key Dates for Landlords in 2026 and Beyond</h2>
              <ArticleTable headings={['Date', 'What happens']} rows={dates} label="Key landlord rules dates" />
              <p>Check the <a href={guidance.roadmap}>government roadmap</a> and the <a href={guidance.database}>published registration timetable</a> before planning around later phases.</p>
            </section>

            <section id="new-rules" data-resource-topic="new-rules">
              <h2>What Are the New Rules for Landlords in 2026?</h2>
              <h3>What started on 1 May</h3>
              <ul>
                <li><strong>Possession.</strong> New section 21 notices ended. Landlords generally need to use an applicable ground for possession. Transitional arrangements can apply to earlier notices.</li>
                <li><strong>Periodic tenancies.</strong> Most affected assured shorthold tenancies became assured periodic tenancies. Tenants generally give two months’ notice to leave.</li>
                <li><strong>Rent and advertising.</strong> Use the prescribed rent-increase process, give at least two months’ notice and generally raise rent no more than once a year. Tenants can challenge above-market increases. Rules also restrict advance rent and prohibit asking for or accepting bids above the advertised rent.</li>
                <li><strong>Pets and fair access.</strong> Consider pet requests under the new rules and follow the protections against discrimination involving children or benefits.</li>
                <li><strong>Tenant paperwork.</strong> Keep a record of how you supplied the information sheet for eligible existing tenancies. Give the required <a href={guidance.terms}>written tenancy information</a> for new ones.</li>
              </ul>
              <p>The <a href={guidance.landlords}>GOV.UK landlord overview</a> explains how these changes apply and when exceptions can matter.</p>
              <h3>What comes next</h3>
              <p>The rental property register rolls out by region. Gather property addresses, tenancy information and safety records now. Check the <a href={guidance.roadmap}>roadmap</a> for the Ombudsman, the Decent Homes Standard and Awaab’s Law as further requirements are introduced.</p>
              <h3>What stays on the safety schedule</h3>
              <p>Keep your gas, electrical, alarm and fire records on their own renewal schedules. Councils and other authorities can enforce safety duties directly, independently of the possession process.</p>
            </section>

            <section id="who-is-affected" data-resource-topic="who-is-affected">
              <h2>Who Do the New Rules Apply To?</h2>
              <p>The tenancy reforms discussed here apply to private renting in England. Wales, Scotland and Northern Ireland have separate tenancy rules. The planned higher energy-efficiency policy covers England and Wales.</p>
              <p>HMO owners and those managing shared areas should check fire safety and licensing duties separately. If an agent arranges inspections or sends records, agree who does what and keep evidence that each duty was met.</p>
            </section>

            <section id="safety-certificates" data-resource-topic="safety-certificates">
              <h2>Landlord Safety Certificate Rules in England</h2>
              <h3>Gas safety record</h3>
              <p>Use a Gas Safe registered engineer to check the landlord-supplied gas appliances and flues covered by the rules every 12 months. Maintain pipework and fittings safely as well. Give existing tenants the record within 28 days and new tenants a copy before they move in. Keep each record for at least two years. See the <a href={guidance.gas}>HSE landlord guidance</a> and our <Link href="/gas-safety/gas-safety-checks">gas safety checks page</Link>.</p>
              <h3>Electrical safety (EICR)</h3>
              <p>Arrange an inspection at least every five years, or earlier if specified. Give existing tenants a copy within 28 days of the inspection and new tenants a copy before occupation. Complete required remedial work within 28 days or the shorter period in the report. Send the required report and confirmation to the tenant and local council within 28 days of completing the work. See <a href={guidance.electrical}>GOV.UK electrical safety standards</a> and <Link href="/electrical-safety/residential-eicr">residential EICR services</Link>.</p>
              <h3>Smoke and carbon monoxide alarms</h3>
              <p>Relevant landlords must fit at least one smoke alarm on each storey used as living accommodation and a CO alarm in rooms used as living accommodation with a fixed combustion appliance, excluding gas cookers. Check required alarms at the start of each new tenancy. See the <a href={guidance.alarms}>alarm regulations guidance</a>, <Link href="/fire-safety/smoke-heat-alarms">smoke and heat alarms</Link> and <Link href="/gas-safety/carbon-monoxide-alarms">carbon monoxide alarms</Link>.</p>
              <h3>Fire risk assessments for HMOs and shared areas</h3>
              <p>Check the <Link href="/fire-safety/fire-risk-assessment">fire risk assessment</Link> duties for shared areas and the conditions on any HMO licence. Qualifying residential blocks with a top storey more than 11 metres above ground also have specific <Link href="/fire-safety/fire-door-inspection">fire door check</Link> duties. Portable equipment should be kept safe, with testing based on the applicable rules and risk.</p>
              <aside className={styles.midCallout} aria-labelledby="mid-checks-heading">
                <h3 id="mid-checks-heading">Organise checks across your properties</h3>
                <p>Keep renewal dates, records and follow-up work in one schedule.</p>
                <div className={styles.links}>
                  <Link className={styles.textLink} href="/property-surveys/property-safety-management">Property safety management <Icon name="arrow" /></Link>
                  <a className={styles.textLink} href="#request">Request a quote <Icon name="arrow" /></a>
                </div>
              </aside>
            </section>

            <section id="epc" data-resource-topic="epc">
              <h2>EPC Rules for Landlords in 2026</h2>
              <h3>The current minimum</h3>
              <p>Private rented homes in England and Wales covered by the current minimum energy-efficiency rules generally need an EPC of E or better, unless there is a valid exemption. An EPC usually lasts ten years. The current improvement cost cap is £3,500 including VAT. Check the <a href={guidance.epc}>current EPC rules and exemptions</a>.</p>
              <h3>The planned standard from 1 October 2030</h3>
              <ul>
                <li><strong>New measures.</strong> The policy sets out a fabric performance standard, plus either a heating or smart readiness standard. A qualifying EPC at C or above lodged before 1 October 2029 can count until it expires.</li>
                <li><strong>Higher cost cap.</strong> The proposed cap is £10,000 per property, or 10% of its value for properties valued below £100,000 where the value adjustment applies. The government estimates average improvement costs of about £5,400.</li>
                <li><strong>Exemptions and enforcement.</strong> The policy sets out a cost-cap exemption of up to ten years and a proposed maximum penalty of £30,000 per property per breach. Check the regulations as they are finalised.</li>
              </ul>
              <h3>What to do now</h3>
              <p>List ratings and expiry dates for every property, read each EPC’s recommendations, and budget for improvements early. Keep invoices and evidence for any exemption you intend to claim. EPCs are arranged separately from the checks we coordinate. See the <a href={guidance.epcFuture}>government response on the planned standard</a>.</p>
            </section>

            <section id="penalties" data-resource-topic="penalties">
              <h2>Penalties for Not Complying</h2>
              <p>The penalty depends on the duty, the date of the breach and the enforcement route. The <a href={guidance.penalties}>civil penalties guidance</a> explains the difference between breaches and offences.</p>
              <ArticleTable headings={['Rule', 'Possible penalty']} rows={penalties} label="Potential landlord penalties" />
              <p>Missing records can also cause problems with insurance and HMO licensing, so keep copies of reports and evidence that you acted on them.</p>
            </section>

            <section id="landlord-checklist" data-resource-topic="landlord-checklist">
              <h2>Landlord Compliance Checklist for 2026</h2>
              <p>Give each item a named owner, a due date and a place to store the evidence.</p>
              <ArticleTable headings={['Item', 'How often', 'What to do']} rows={checklist} label="Landlord compliance checklist" />
              <h3>Documents to give tenants</h3>
              <p>Supply the gas safety record, EICR and EPC at the required times. Give new tenants the applicable written terms. For eligible existing tenancies, keep proof that you sent the <a href={guidance.sheet}>2026 information sheet</a>. Record how and when each document was supplied.</p>
              <h3>Records to keep</h3>
              <p>Keep gas safety records for at least two years, the current EICR and evidence of required repairs, the EPC and its expiry date, alarm tests, fire risk assessments and action logs. Keep tenancy terms, rent notices and correspondence with the property records.</p>
            </section>

            <section id="london-costs" data-resource-topic="london-costs">
              <h2>How Much Does Landlord Compliance Cost in London?</h2>
              <p>For budgeting, allow roughly £80 to £120 for a gas safety check, £130 to £350 for an EICR and from about £300 for a small HMO fire risk assessment. Gas and electrical checks for a two-bedroom flat average about £110 to £170 a year when the EICR is spread over its renewal cycle. A small HMO might budget £600 to £1,000 annually for a wider set of checks.</p>
              <p>These are indicative figures before repairs or new equipment. See the <Link href="/resources/cost-guides#annual-costs">London Cost Guides</Link> for scope, VAT and example budgets.</p>
            </section>

            <section id="common-mistakes" data-resource-topic="common-mistakes">
              <h2>Common Safety Certificate Mistakes Landlords Make</h2>
              <ul>
                <li><strong>Letting the gas record lapse.</strong> Allow time to arrange access before the check is due.</li>
                <li><strong>Skipping the tenant copy.</strong> Keep proof that each required record reached the tenant.</li>
                <li><strong>Leaving EICR repairs open.</strong> Use the statutory deadline or the shorter interval in the report.</li>
                <li><strong>Forgetting alarm tests.</strong> Record the checks at the start of each new tenancy.</li>
                <li><strong>Assuming the agent has the records.</strong> Confirm who arranges each check and ask for copies.</li>
                <li><strong>Missing an EPC expiry.</strong> Record both the rating and renewal date.</li>
              </ul>
            </section>

            <section id="article-faqs" data-resource-topic="article-faqs">
              <h2>New Landlord Rules FAQs</h2>
              <div className={styles.faqs}>
                <details><summary>Do I need to register on the landlord database now?<span className="faq-plus" aria-hidden="true">+</span></summary><p>Regional registration starts on 15 December 2026. For eligible occupied properties in London, the published window runs from 15 July to 14 October 2027. Read the <a href={guidance.database}>registration guidance</a> for early registration and the rules that apply when you advertise or let a property.</p></details>
                <details><summary>Do I need to improve my rental if it is already above an E rating?<span className="faq-plus" aria-hidden="true">+</span></summary><p>Possibly. The planned 2030 standard is higher. A qualifying EPC rated C or above and lodged before 1 October 2029 can count until it expires. Check both the rating and the date it was lodged.</p></details>
                <details><summary>Who enforces the landlord rules?<span className="faq-plus" aria-hidden="true">+</span></summary><p>Councils enforce many tenancy, electrical safety, alarm and EPC duties. HSE enforces landlord gas safety duties. Tenants can raise relevant concerns with the council’s housing team.</p></details>
              </div>
              <p>For other questions, see the <Link href="/resources/faqs#landlord-law">Property Safety FAQs</Link>.</p>
            </section>

            <section id="sources" data-resource-topic="sources" className={styles.sources}>
              <h2>Sources and further reading</h2>
              <p>Official guidance checked <time dateTime={post.date}>{post.dateLabel}</time>.</p>
              <ul>
                <li><a href={guidance.landlords}>GOV.UK Renters’ Rights Act overview for landlords</a></li>
                <li><a href={guidance.roadmap}>Renters’ Rights Act implementation roadmap</a></li>
                <li><a href={guidance.database}>Rental property registration dates and guidance</a></li>
                <li><a href={guidance.electrical}>Current electrical safety guidance for rented homes</a></li>
                <li><a href={guidance.epcFuture}>Government response on future rental energy standards</a></li>
              </ul>
            </section>
          </article>
        </div>

        <section className={`container ${styles.relatedSection}`} aria-labelledby="related-reading">
          <h2 id="related-reading">Related reading</h2>
          <ul className={styles.relatedCards}>{relatedResources.map(resource => (
            <li key={resource.href}><Link href={resource.href}><Icon name={resource.icon} /><div><strong>{resource.title}</strong><p>{resource.description}</p></div><Icon name="arrow" /></Link></li>
          ))}</ul>
        </section>
        <section className={`container ${styles.relatedSection}`} aria-labelledby="related-services">
          <h2 id="related-services">Related services</h2>
          <div className={styles.links}>
            <Link className={styles.textLink} href="/gas-safety/gas-safety-checks">Gas safety checks <Icon name="arrow" /></Link>
            <Link className={styles.textLink} href="/electrical-safety/residential-eicr">Residential EICRs <Icon name="arrow" /></Link>
            <Link className={styles.textLink} href="/fire-safety/fire-risk-assessment">Fire risk assessments <Icon name="arrow" /></Link>
            <Link className={styles.textLink} href="/property-surveys/property-safety-management">Property safety management <Icon name="arrow" /></Link>
          </div>
        </section>
        <section className={`container ${styles.quote}`} id="request" aria-labelledby="landlord-quote-heading">
          <div>
            <h2 id="landlord-quote-heading">Arrange Your Landlord Safety Checks</h2>
            <p>When the service launches, share your postcode, property type and the checks you need. The scope, provider and price will be agreed before any work is booked.</p>
            <Link className={styles.textLink} href="/resources/safety-guides#landlord-checklist">Open the landlord checklist <Icon name="arrow" /></Link>
          </div>
          <LeadForm quote />
        </section>
      </main>
      <Footer />
    </>
  );
}
