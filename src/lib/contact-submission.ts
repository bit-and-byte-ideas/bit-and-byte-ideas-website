import { contactForm, serviceOptions, type ContactFieldName } from '../content/contact';
import { site } from '../content/site';

export type ContactValues = Record<ContactFieldName, string>;
export type ContactErrors = Partial<Record<ContactFieldName, string>>;

export const emptyContactValues: ContactValues = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};

/** Field order, used to focus the first invalid field. */
export const contactFieldOrder: ContactFieldName[] = ['name', 'email', 'phone', 'service', 'message'];

/**
 * Longest value each text field accepts, applied as `maxLength` on the inputs. Generous for
 * real enquiries; keeps oversized spam out of HubSpot.
 */
export const contactFieldMaxLength = {
  name: 100,
  email: 254,
  phone: 30,
  message: 5000,
} as const satisfies Partial<Record<ContactFieldName, number>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const minPhoneDigits = 10;

export function validateContact(values: ContactValues): ContactErrors {
  const { errors: copy } = contactForm;
  const errors: ContactErrors = {};
  const email = values.email.trim();
  const phoneDigits = values.phone.replace(/\D/g, '');

  if (!values.name.trim()) errors.name = copy.nameRequired;
  if (!email) errors.email = copy.emailRequired;
  else if (!emailPattern.test(email)) errors.email = copy.emailInvalid;
  if (values.phone.trim() && phoneDigits.length < minPhoneDigits) errors.phone = copy.phoneInvalid;
  if (!serviceOptions.some((option) => option.value === values.service)) {
    errors.service = copy.serviceRequired;
  }
  if (!values.message.trim()) errors.message = copy.messageRequired;
  return errors;
}

/** HubSpot's contact object type id, required on every field in a v3 submission. */
const contactObjectTypeId = '0-1';

interface HubSpotField {
  objectTypeId: string;
  name: string;
  value: string;
}

export interface HubSpotSubmission {
  fields: HubSpotField[];
  context: { pageUri: string; pageName: string };
}

/**
 * Maps the form onto HubSpot contact properties. The single name field is split at the first
 * space into firstname and lastname. `service_interest` is a custom dropdown property.
 */
export function buildHubSpotSubmission(
  values: ContactValues,
  page: { uri: string; name: string },
): HubSpotSubmission {
  const [firstname, ...rest] = values.name.trim().split(/\s+/);
  const lastname = rest.join(' ');
  const entries: [string, string][] = [
    ['firstname', firstname],
    ['lastname', lastname],
    ['email', values.email.trim()],
    ['phone', values.phone.trim()],
    ['service_interest', values.service],
    ['message', values.message.trim()],
  ];
  return {
    fields: entries
      .filter(([, value]) => value !== '')
      .map(([name, value]) => ({ objectTypeId: contactObjectTypeId, name, value })),
    context: { pageUri: page.uri, pageName: page.name },
  };
}

export const hubSpotSubmitUrl = `https://api.hsforms.com/submissions/v3/integration/submit/${site.hubspot.portalId}/${site.hubspot.formId}`;

const submitTimeoutMs = 15_000;

/** Posts the submission to HubSpot. Resolves true on success; never throws. */
export async function submitToHubSpot(
  submission: HubSpotSubmission,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  try {
    const response = await fetchImpl(hubSpotSubmitUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(submission),
      signal: AbortSignal.timeout(submitTimeoutMs),
    });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Whether this build sends submissions to HubSpot. Only production builds do
 * (`VITE_SITE_ENV=production`, set in deploy-app-prod.yaml), so the public dev site, CI builds
 * and local runs never create real contacts. The Playwright dev server sets
 * `VITE_HUBSPOT_SUBMISSIONS=on` and intercepts the request before it leaves the browser.
 */
export const hubSpotSubmissionsEnabled =
  import.meta.env.VITE_SITE_ENV === 'production' ||
  import.meta.env.VITE_HUBSPOT_SUBMISSIONS === 'on';

/** Stands in for HubSpot outside production: logs what would be sent and reports success. */
export async function previewSubmission(submission: HubSpotSubmission): Promise<boolean> {
  console.info('[contact-form] Not sent: HubSpot submissions run only in production builds.', submission);
  return true;
}

export type SubmitContact = (submission: HubSpotSubmission) => Promise<boolean>;

/** The submit used by the contact form: HubSpot in production, a logged preview elsewhere. */
export const submitContact: SubmitContact = hubSpotSubmissionsEnabled
  ? (submission) => submitToHubSpot(submission)
  : previewSubmission;
