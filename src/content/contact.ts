import { services } from './services';

/** Copy for the home page's closing contact section. */
export const contactSection = {
  label: 'Start a Project',
  sub: "Tell us what you're building, what's blocking you, or just a rough idea. You'll hear back within one business day with honest thoughts and a clear path forward.",
  directLabel: 'Prefer to talk?',
  directSub: 'Book a free 30-minute call, or reach us directly.',
  detailsLabel: 'Contact details',
  emailLabel: 'Email',
  phoneLabel: 'Call or text',
  callAction: 'Call',
  textAction: 'Text',
  responseTimeLabel: 'Response time',
  availabilityLabel: 'Availability',
  workingWithLabel: 'Working with',
} as const;

/** The value sent when a visitor isn't sure which service fits. */
export const unsureServiceValue = 'not-sure';

export interface ServiceOption {
  value: string;
  label: string;
}

/**
 * Options for the "What do you need?" dropdown. The values must match the internal values of
 * the `service_interest` dropdown property in HubSpot.
 */
export const serviceOptions: ServiceOption[] = [
  ...services.map((service) => ({ value: service.slug, label: service.title })),
  { value: unsureServiceValue, label: 'Not sure yet' },
];

/** Copy for the contact form: labels, validation messages, and submission states. */
export const contactForm = {
  formLabel: 'Send us a message',
  fields: {
    name: { label: 'Name', autoComplete: 'name' },
    email: { label: 'Email', autoComplete: 'email' },
    phone: { label: 'Phone', autoComplete: 'tel', hint: 'optional' },
    service: { label: 'What do you need?', placeholder: 'Choose one' },
    message: {
      label: 'Message',
      hint: 'What are you building, and what is in the way?',
    },
  },
  /** Bots fill every field; people never see this one. */
  honeypotLabel: 'Leave this field empty',
  errors: {
    nameRequired: 'Enter your name.',
    emailRequired: 'Enter your email address.',
    emailInvalid: 'Enter an email address like name@example.com.',
    phoneInvalid: 'Enter a phone number with at least 10 digits, or leave it blank.',
    serviceRequired: 'Choose what you need, or pick "Not sure yet."',
    messageRequired: 'Tell us a little about your project.',
  },
  submit: 'Send message',
  submitting: 'Sending…',
  privacyNote: 'We use this only to reply to you.',
  privacyLink: 'Privacy policy',
  success: {
    heading: 'Message received',
    body: "Thanks — we'll reply within one business day.",
  },
  failure: {
    lead: "We couldn't send your message.",
    emailPrefix: 'Please try again, or email us at',
  },
} as const;

export type ContactFieldName = 'name' | 'email' | 'phone' | 'service' | 'message';
