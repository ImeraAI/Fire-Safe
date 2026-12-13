import Image from 'next/image';

import { pilot } from '@/content/landing';
import { Icon } from './icon';
import { LeadForm } from './lead-form';
import { SiteHeader } from './site-header';

export function PoweredByBackBeam() {
  return <div className="powered-by">
    <span>Powered by</span>
    <Image src="/images/backbeam-logo.png" width={384} height={104} alt="BackBeam. Support that matters." unoptimized />
  </div>;
}
export function BrandLogo({ dark = false }: { dark?: boolean } = {}) {
  return <span className={'brand-logo' + (dark ? ' brand-logo-on-dark' : '')}><Image src={dark ? '/images/lfsg-footer-shield.svg' : '/images/london-fire-safety-logo-navy-red-final.png'} width={dark ? 1254 : 1920} height={dark ? 1254 : 819} alt="London Fire Safety Group" unoptimized /></span>;
}
export function Header({ quoteHref }: { quoteHref?: string } = {}) { return <SiteHeader quoteHref={quoteHref} />; }
export function FinalCta() {
  return <section className="request-section" id="request"><div className="section container final-grid"><div><span className="eyebrow">LET’S TALK PROPERTY SAFETY</span><h2>Your property.<br />Your safety priorities.<br /><span>Start with a conversation.</span></h2><p>Share your postcode, building type and the safety checks you need. At launch, our AI assistant will gather the details to help arrange the next step.</p><div className="phone-panel"><Icon name="phone" /><div><span>Prefer to speak to us?</span>{pilot.phone ? <a href={`tel:${pilot.phone}`}>{pilot.phoneLabel}</a> : <strong>London number coming soon</strong>}</div></div><PoweredByBackBeam /></div><LeadForm /></div></section>;
}
export function Footer() {
  return <footer className="footer"><div className="container footer-grid"><div><a href="/" aria-label="London Fire Safety Group home"><BrandLogo dark /></a><PoweredByBackBeam /><p>Fire and property safety enquiries for homes, rental buildings and commercial premises across London.</p></div><nav aria-label="Footer services"><h3>Our services</h3><a href="/fire-safety">Fire safety</a><a href="/electrical-safety">Electrical safety</a><a href="/gas-safety">Gas & carbon monoxide safety</a><a href="/property-surveys">Property surveys & management</a></nav><nav aria-label="Footer company"><h3>Company & support</h3><a href="/about">About us</a><a href="/#how-it-works">How it works</a><a href="/resources/faqs">Frequently asked questions</a><a href="/contact">Contact & enquiries</a>{pilot.email && <a href={`mailto:${pilot.email}`}>{pilot.email}</a>}</nav><nav aria-label="Footer legal"><h3>Legal & privacy</h3><a href="/privacy-policy">Privacy policy</a><a href="/cookie-policy">Cookie policy</a><a href="/terms-and-conditions">Website terms</a><a href={pilot.backBeamPrivacyUrl}>BackBeam privacy policy</a><p>London pilot preview. The callback form is a demonstration.</p></nav></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} London Fire Safety Group. All rights reserved.</span><nav className="footer-legal-links" aria-label="Legal quick links"><a href="/privacy-policy">Privacy</a><a href="/cookie-policy">Cookies</a><a href="/terms-and-conditions">Terms</a></nav></div></footer>;
}
