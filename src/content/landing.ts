// Preview configuration. Contact details and live fulfilment remain to be confirmed.
export const pilot = {
  location: 'London', phone: '', phoneLabel: 'Phone number coming soon', email: process.env.NEXT_PUBLIC_ENQUIRY_EMAIL?.trim() || '',
  backBeamPrivacyUrl: 'https://www.backbeamstudio.co.uk/privacy',
  services: [
    { name: 'Fire safety', id: 'fire-safety', detail: 'Assessments, doors, alarms and protective equipment.', icon: 'shield' },
    { name: 'Electrical safety', id: 'electrical-safety', detail: 'Fixed wiring inspections and appliance testing.', icon: 'shield' },
    { name: 'Gas safety', id: 'gas-safety', detail: 'Gas checks and carbon monoxide alarms.', icon: 'shield' },
    { name: 'Property surveys', id: 'property-surveys', detail: 'Specialist surveys and safety coordination.', icon: 'building' },
  ],
  steps: [
    { title: 'Tell us about your property.', body: 'Choose a safety service and share the postcode, building use and any existing reports.' },
    { title: 'Discuss the right scope.', body: 'At launch, our AI assistant will gather the practical details so the work can be reviewed by a suitable provider.' },
    { title: 'Confirm your next step.', body: 'Agree provider suitability, scope, price and access before arranging an inspection or visit.' },
  ],
  faqs: [
    { question: 'What is London Fire Safety Group?', answer: 'We are developing a London service enquiry platform focused on fire safety and property safety. Explore assessments, inspections, testing and surveys for homes, rental properties and commercial premises.' },
    { question: 'Which fire safety services can I enquire about?', answer: 'Our planned catalogue includes fire risk assessments, fire door inspections, extinguisher servicing, fire alarms, emergency lighting, smoke and heat alarms, and specialist fire strategy reports. Provider availability and the scope of each service must be confirmed.' },
    { question: 'Do you also cover electrical and gas safety?', answer: 'You can enquire about residential and commercial EICRs, portable appliance testing, consumer unit replacement, gas safety checks and carbon monoxide alarms. Tell us if you need several checks for the same property.' },
    { question: 'Can you help with HMOs, blocks and commercial premises?', answer: 'Yes, you can discuss requirements for shared accommodation, communal areas, offices, shops and other premises. Share the building use, layout, existing reports and access restrictions so the appropriate scope can be considered.' },
    { question: 'Does an enquiry confirm a booking or compliance?', answer: 'No. A request begins a conversation. The provider, scope, price and date must be agreed before booking. Reports may identify defects or actions, and further work may be needed; making an enquiry does not confirm that a property is compliant.' },
    { question: 'Is the callback form live?', answer: 'The current website is a preview. The form does not send or store your details, arrange a callback or create a booking. Live contact and service arrangements will be confirmed before launch.' },
  ],
};
