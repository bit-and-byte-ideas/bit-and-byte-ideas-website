import { businessInfo } from './business-info';
import { site } from './site';

/**
 * Copy for the /privacy and /accessibility pages.
 *
 * Both documents make statements about how the business handles data and
 * accessibility. Keep them true: when a vendor, form, cookie or tracking tool
 * is added or removed, update the matching section and the date in the same
 * change, and have counsel review material edits before release.
 */

export interface LegalLink {
  label: string;
  href: string;
}

export type LegalBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; items: string[] }
  /** External references, e.g. a service provider's own privacy policy. */
  | { kind: 'links'; items: LegalLink[] }
  /** The business email and phone, rendered from businessInfo. */
  | { kind: 'contact' };

export interface LegalSection {
  /** Fragment id for the in-page index; must be unique within the document. */
  id: string;
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDocument {
  label: string;
  title: string;
  intro: string;
  dateLabel: string;
  /** ISO date for the <time> element. */
  date: string;
  /** Pre-formatted so the prerendered HTML and the hydrated client always agree. */
  dateDisplay: string;
  summaryTitle: string;
  summary: string[];
  indexLabel: string;
  sections: LegalSection[];
  meta: { title: string; description: string; path: string };
}

/** Shared labels used by the LegalPage component on every legal document. */
export const legalUi = {
  emailLabel: 'Email',
  phoneLabel: 'Phone',
  /** Screen-reader suffix for links that open a new tab. */
  newTabNotice: '(opens in new tab)',
} as const;

/** Footer links to the legal pages. */
export const legalLinks = {
  navLabel: 'Legal',
  items: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Accessibility', href: '/accessibility' },
  ],
} as const;

export const privacyPolicy: LegalDocument = {
  label: 'Legal — Privacy',
  title: 'Privacy Policy',
  intro: `This policy explains what information ${site.name} collects when you visit ${site.url.replace('https://', '')} or get in touch with us, how we use it, and the choices you have. We keep it short because we collect very little.`,
  dateLabel: 'Effective',
  date: '2026-12-11',
  dateDisplay: 'December 11, 2026',
  summaryTitle: 'At a glance',
  summary: [
    'No cookies, advertising pixels, or cross-site tracking.',
    'We never sell or share your personal information.',
    'We collect what you choose to send us, plus aggregate traffic statistics.',
    'Email us any time to see, correct, or delete what we hold about you.',
  ],
  indexLabel: 'On this page',
  sections: [
    {
      id: 'who-we-are',
      heading: 'Who we are',
      blocks: [
        {
          kind: 'paragraph',
          text: `${site.name} is a software studio based in ${site.location.display}, United States. In this policy, "we", "us", and "our" mean ${site.name}. This policy covers this website and the conversations that start from it. Work we do for clients is covered by the agreement we sign with each client.`,
        },
      ],
    },
    {
      id: 'what-we-collect',
      heading: 'Information we collect',
      blocks: [
        {
          kind: 'paragraph',
          text: 'This site has no accounts or sign-ups. We receive personal information only in these ways:',
        },
        {
          kind: 'list',
          items: [
            'When you email, call, or text us: your name, email address or phone number, and whatever you choose to include in your message.',
            'When you send the contact form: your name, email address, phone number if you give one, the service you pick, and your message go to HubSpot, our customer relationship manager, so we can reply and keep track of the conversation.',
            'When you book a call: Proton Calendar, our scheduling provider, collects your name, email address, the time you pick, and anything else you add to the booking, and shares them with us so we can hold the meeting.',
            'When you browse the site: Cloudflare Web Analytics records aggregate statistics such as the pages viewed, the referring site, browser and device type, and approximate country. It does not use cookies or similar storage on your device.',
            'When your browser loads any page: like every web host, our hosting provider receives standard technical details, such as your IP address, browser type, and the page requested, so it can deliver the site and protect it from abuse.',
          ],
        },
        {
          kind: 'paragraph',
          text: 'Downloading our contact card (vCard) sends nothing to us. It just saves our details to your device.',
        },
      ],
    },
    {
      id: 'how-we-use-it',
      heading: 'How we use it',
      blocks: [
        {
          kind: 'list',
          items: [
            'To reply to you, schedule and hold calls, and prepare proposals you ask for.',
            'To deliver and support services if you become a client.',
            'To understand, in aggregate, which pages are useful so we can improve the site.',
            'To keep the site secure and to meet our legal, tax, and accounting obligations.',
          ],
        },
        {
          kind: 'paragraph',
          text: 'If we ever send you marketing email, every message will include a simple way to unsubscribe.',
        },
      ],
    },
    {
      id: 'sharing',
      heading: 'Who we share it with',
      blocks: [
        {
          kind: 'paragraph',
          text: 'We do not sell your personal information, share it for cross-context behavioral advertising, or give it to third parties for their own marketing. We share it only with service providers that help us run the business, and only so they can do that work for us:',
        },
        {
          kind: 'list',
          items: [
            'Microsoft Azure, which hosts this website.',
            'Cloudflare, which provides our website analytics.',
            'HubSpot, which receives contact form messages and keeps our client records.',
            'Proton, which handles call scheduling through Proton Calendar.',
            'The email, calendar, and phone services we use to talk with you.',
          ],
        },
        {
          kind: 'paragraph',
          text: 'Each provider handles information under its own privacy policy:',
        },
        {
          kind: 'links',
          items: [
            { label: 'Microsoft privacy statement', href: 'https://privacy.microsoft.com/privacystatement' },
            { label: 'Cloudflare privacy policy', href: 'https://www.cloudflare.com/privacypolicy/' },
            { label: 'HubSpot privacy policy', href: 'https://legal.hubspot.com/privacy-policy' },
            { label: 'Proton privacy policy', href: 'https://proton.me/legal/privacy' },
          ],
        },
        {
          kind: 'paragraph',
          text: 'We may also disclose information when the law requires it, to protect our rights or the safety of others, or as part of a sale or reorganization of the business, in which case this policy would continue to apply.',
        },
      ],
    },
    {
      id: 'cookies-and-tracking',
      heading: 'Cookies, analytics, and Do Not Track',
      blocks: [
        {
          kind: 'paragraph',
          text: 'This site does not set cookies and does not use advertising pixels, session recording, or tools that follow you across other websites. Our analytics measure traffic in aggregate, not individual visitors.',
        },
        {
          kind: 'paragraph',
          text: 'Because we do not track you across sites, every visit is handled the same way whether or not your browser sends a Do Not Track or Global Privacy Control signal.',
        },
        {
          kind: 'paragraph',
          text: 'Links to other sites, such as Proton Calendar, GitHub, or a client’s website, take you to services with their own privacy practices, which this policy does not cover.',
        },
      ],
    },
    {
      id: 'retention',
      heading: 'How long we keep it',
      blocks: [
        {
          kind: 'paragraph',
          text: 'We keep messages and booking details only as long as we need them to respond to you. If we work together, we keep project records for the length of the engagement and afterward for as long as tax, accounting, and legal record-keeping rules require. Analytics are kept by Cloudflare in aggregate form under its own retention schedule.',
        },
      ],
    },
    {
      id: 'security',
      heading: 'How we protect it',
      blocks: [
        {
          kind: 'paragraph',
          text: 'The site is served only over encrypted HTTPS connections with strict security headers, and we limit access to the accounts that hold your messages. No method of sending or storing information is completely secure, so we cannot guarantee absolute security, but we will tell you promptly if a breach affects your information, as the law requires.',
        },
      ],
    },
    {
      id: 'your-choices',
      heading: 'Your choices and rights',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Wherever you live, you can ask us to tell you what personal information we hold about you, correct it, or delete it. Email us and we will respond within 30 days. We may need to confirm your identity first, and we may keep information the law requires us to keep. We will not treat you differently for making a request.',
        },
        {
          kind: 'paragraph',
          text: 'California residents: we do not share personal information with third parties for their own direct marketing purposes.',
        },
      ],
    },
    {
      id: 'children',
      heading: 'Children’s privacy',
      blocks: [
        {
          kind: 'paragraph',
          text: 'This site is meant for businesses and is not directed to children under 13. We do not knowingly collect information from children. If you believe a child has sent us personal information, contact us and we will delete it.',
        },
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to this policy',
      blocks: [
        {
          kind: 'paragraph',
          text: 'We will update this page when our practices change and revise the effective date at the top. The version posted here is always the current one.',
        },
      ],
    },
    {
      id: 'contact',
      heading: 'Contact us',
      blocks: [
        {
          kind: 'paragraph',
          text: `Questions or requests about your privacy go to ${site.name}, ${site.location.display}:`,
        },
        { kind: 'contact' },
      ],
    },
  ],
  meta: {
    title: 'Privacy Policy — Bit & Byte Ideas',
    description:
      'How Bit & Byte Ideas handles information from website visitors and prospective clients: no cookies, no ad tracking, and no sale of personal information.',
    path: '/privacy',
  },
};

export const accessibilityStatement: LegalDocument = {
  label: 'Legal — Accessibility',
  title: 'Accessibility Statement',
  intro: `${site.name} wants everyone to be able to use this website, including people who use screen readers, keyboard navigation, magnification, voice control, or other assistive technology.`,
  dateLabel: 'Last reviewed',
  date: '2026-12-11',
  dateDisplay: 'December 11, 2026',
  summaryTitle: 'At a glance',
  summary: [
    'Our target is WCAG 2.2 Level AA.',
    'Automated accessibility checks run against every page before changes ship.',
    'Hit a barrier? Email or call and we will help within one business day.',
  ],
  indexLabel: 'On this page',
  sections: [
    {
      id: 'commitment',
      heading: 'Our commitment',
      blocks: [
        {
          kind: 'paragraph',
          text: 'We design and build this site to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA, the standard published by the World Wide Web Consortium (W3C). Accessibility is part of how we review every change, not a one-time project.',
        },
      ],
    },
    {
      id: 'what-we-do',
      heading: 'What we do',
      blocks: [
        {
          kind: 'list',
          items: [
            'Semantic HTML with labeled landmarks and headings in order, so assistive technology can describe each page.',
            'A “Skip to main content” link, full keyboard navigation, and visible focus outlines.',
            'Text contrast of at least 4.5:1 against its background.',
            'Touch targets at least 44 by 44 pixels.',
            'Animation that stops when your device is set to reduce motion, and content that never depends on animation to appear.',
            'Links that say where they go, including when they open in a new tab.',
            'Automated WCAG 2.2 AA checks (axe-core) on every page, at desktop and mobile sizes, before each release.',
          ],
        },
      ],
    },
    {
      id: 'status',
      heading: 'Conformance status',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Our latest automated checks found no WCAG 2.2 Level AA failures. Automated tools cannot catch every issue, and the site has not yet had an independent audit, so we treat this statement as a commitment we keep working on rather than a guarantee.',
        },
      ],
    },
    {
      id: 'known-limitations',
      heading: 'Known limitations',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Booking a call opens Proton Calendar, a third-party scheduling service whose accessibility we do not control. If it gives you any trouble, email or call us and we will schedule the time for you.',
        },
      ],
    },
    {
      id: 'feedback',
      heading: 'Feedback and help',
      blocks: [
        {
          kind: 'paragraph',
          text: `If any part of this site is hard to use, or you need information in another format, tell us. Include the page and what happened if you can. We respond ${businessInfo.responseTime.toLowerCase()}.`,
        },
        { kind: 'contact' },
      ],
    },
  ],
  meta: {
    title: 'Accessibility Statement — Bit & Byte Ideas',
    description:
      'Bit & Byte Ideas builds this site to WCAG 2.2 Level AA. How we test, known limitations, and how to reach us if you hit a barrier.',
    path: '/accessibility',
  },
};
