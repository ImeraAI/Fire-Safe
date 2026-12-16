'use client';

import { useEffect, useState } from 'react';
import { serviceGroups } from '@/content/services';
import { audiences } from '@/content/audiences';
import { Icon } from './icon';
import styles from './lead-form.module.css';

export function LeadForm({ initialService = '', quote = false, detailsFor, serviceQuote }: {
  initialService?: string;
  quote?: boolean;
  detailsFor?: 'contact' | 'home';
  serviceQuote?: { heading: string; button: string };
} = {}) {
  const [ready, setReady] = useState(false);
  const [previewed, setPreviewed] = useState(false);
  const [selectedService, setSelectedService] = useState(initialService);
  const [selectedAudience, setSelectedAudience] = useState('');
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service = params.get('service');
    const audience = params.get('audience');
    if (!initialService && service && (service === 'multiple-safety-services' || serviceGroups.some(group => group.services.some(item => item.slug === service)))) setSelectedService(service);
    if (audience && audiences.some(item => item.id === audience)) setSelectedAudience(audience);
    const selectService = (event: Event) => {
      const slug = (event as CustomEvent<string>).detail;
      if (slug !== 'multiple-safety-services' && !serviceGroups.some(group => group.services.some(service => service.slug === slug))) return;
      setSelectedService(slug);
      setPreviewed(false);
    };
    window.addEventListener('mango:enquiry-service', selectService);
    const selectAudience = (event: Event) => {
      const detail = (event as CustomEvent<{ audience: string; service: string }>).detail;
      if (!audiences.some(audience => audience.id === detail.audience)) return;
      setSelectedAudience(detail.audience);
      setSelectedService(detail.service);
      setPreviewed(false);
    };
    window.addEventListener('mango:audience-enquiry', selectAudience);
    setReady(true);
    return () => {
      window.removeEventListener('mango:enquiry-service', selectService);
      window.removeEventListener('mango:audience-enquiry', selectAudience);
    };
  }, [initialService]);

  const detailed = detailsFor !== undefined || serviceQuote !== undefined;
  const serviceField = <>
    <label htmlFor="service">{detailed ? 'Service' : 'I need help with'}</label>
    <select id="service" name="service" required value={selectedService} onChange={event => { setSelectedService(event.target.value); setPreviewed(false); }}>
      <option value="" disabled>Choose a service</option>
      {serviceGroups.map(group => <optgroup label={group.name} key={group.id}>{group.services.map(service => <option key={service.slug} value={service.slug}>{service.name}</option>)}</optgroup>)}
      <option value="multiple-safety-services">Multiple safety services</option>
    </select>
  </>;
  const postcodeField = <div><label htmlFor="postcode">London postcode</label><input id="postcode" name="postcode" autoComplete="postal-code" placeholder="e.g. SW4 7AA" required maxLength={8} pattern="[A-Za-z]{1,2}[0-9][A-Za-z0-9]? ?[0-9][A-Za-z]{2}" title="Enter a full UK postcode, for example SW4 7AA" /></div>;
  const phoneField = <div><label htmlFor="phone">Phone number</label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Your callback number" required pattern={'[+0-9 \\(\\)\\-]{10,20}'} /></div>;

  return <form className={`lead-form${detailed ? ` ${styles.detailed}` : ''}`} method={detailed ? 'post' : undefined} onChange={detailed ? () => setPreviewed(false) : undefined} onSubmit={(event) => { event.preventDefault(); setPreviewed(true); }}>
    <div className="form-heading">
      {serviceQuote ? <h3>{serviceQuote.heading}</h3> : detailsFor === 'home' ? <h3>Tell Us What Your Property Needs</h3> : detailsFor === 'contact' || quote ? <h2>Request a quote</h2> : <><span className="eyebrow">LET’S START WITH YOU</span><h3>What does your property need?</h3></>}
      {detailsFor === 'contact' && <p>Tell us about your property and what you need.</p>}
      <p>{detailed ? 'This form is a preview and does not send or store your details.' : quote ? 'Preview the callback form. Your details stay on this page.' : 'Try the callback journey. This preview does not send or save your details.'}</p>
    </div>
    {detailed ? <>
      <div className={styles.fields}>
        <div>{serviceField}</div>
        <div>
          <label htmlFor="property-type">Property type</label>
          <select id="property-type" name="propertyType" required defaultValue="">
            <option value="" disabled>Choose a property type</option>
            <option value="rented-home">Rented house or flat</option>
            <option value="hmo">House in multiple occupation (HMO)</option>
            <option value="shared-areas">Block of flats or shared areas</option>
            <option value="commercial">Commercial premises</option>
            <option value="owner-occupied">Owner-occupied house or flat</option>
            <option value="portfolio">Multiple properties</option>
            <option value="other">Other</option>
          </select>
        </div>
        {postcodeField}
        <div><label htmlFor="contact-name">Full name</label><input id="contact-name" name="name" autoComplete="name" required /></div>
        {phoneField}
        <div><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" required /></div>
        {detailsFor === 'contact' && <div className={styles.message}><label htmlFor="contact-message">Message <span>(optional)</span></label><textarea id="contact-message" name="message" rows={3} placeholder="Mention any previous checks or reports" /></div>}
      </div>
      <input type="hidden" name="audience" value={selectedAudience} />
      <div className={styles.consent}>
        <input id="contact-consent" name="providerConsent" type="checkbox" value="yes" required />
        <label htmlFor="contact-consent">I have read the <a href="/privacy-policy">privacy notice</a> and agree that my details may be shared with the provider being considered for my enquiry.</label>
      </div>
    </> : <>
      {serviceField}
      <div className="audience-field"><label htmlFor="audience">I’m enquiring as <span>(optional)</span></label><select id="audience" name="audience" value={selectedAudience} onChange={event => { setSelectedAudience(event.target.value); setPreviewed(false); }}><option value="">Choose your property type</option>{audiences.map(audience => <option key={audience.id} value={audience.id}>{audience.name}</option>)}</select></div>
      <div className="form-row">{postcodeField}{phoneField}</div>
      {!quote && <p className="form-note">At launch, our AI agent will call to discuss your request. A callback request will not confirm a booking.</p>}
    </>}
    <button className="button button-dark" type="submit" disabled={(quote || detailed) && !ready}>{serviceQuote?.button ?? (detailsFor === 'home' ? 'Get a Quote' : detailed ? 'Request a Quote' : 'Preview my callback request')} <Icon name="arrow" /></button>
    {detailed && <p className={styles.paymentNote}>No payment now. We confirm the price before any booking.</p>}
    <p role="status" className="form-status">{previewed ? 'Preview complete. No request was sent, no details were stored and no call will be made.' : 'Demo only · No payment or booking'}</p>
  </form>;
}
