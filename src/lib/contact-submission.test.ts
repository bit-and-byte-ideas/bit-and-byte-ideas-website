import { contactForm, serviceOptions } from '../content/contact';
import { site } from '../content/site';
import {
  buildHubSpotSubmission,
  emptyContactValues,
  hubSpotSubmissionsEnabled,
  hubSpotSubmitUrl,
  previewSubmission,
  submitContact,
  submitToHubSpot,
  validateContact,
  type ContactValues,
} from './contact-submission';

const valid: ContactValues = {
  name: 'Ana María López',
  email: 'ana@example.com',
  phone: '',
  service: serviceOptions[0].value,
  message: 'We need a new site.',
};

const page = { uri: 'https://www.bitandbyteideas.com/', name: 'Home' };

describe('validateContact', () => {
  it('accepts a complete form with no phone', () => {
    expect(validateContact(valid)).toEqual({});
  });

  it('requires name, email, service and message', () => {
    expect(validateContact(emptyContactValues)).toEqual({
      name: contactForm.errors.nameRequired,
      email: contactForm.errors.emailRequired,
      service: contactForm.errors.serviceRequired,
      message: contactForm.errors.messageRequired,
    });
  });

  it('treats whitespace as empty', () => {
    expect(validateContact({ ...valid, name: '   ', message: '\n' })).toMatchObject({
      name: contactForm.errors.nameRequired,
      message: contactForm.errors.messageRequired,
    });
  });

  it('rejects a malformed email', () => {
    expect(validateContact({ ...valid, email: 'ana@example' }).email).toBe(
      contactForm.errors.emailInvalid,
    );
  });

  it('checks a phone number only when one is given', () => {
    expect(validateContact({ ...valid, phone: '555-1234' }).phone).toBe(contactForm.errors.phoneInvalid);
    expect(validateContact({ ...valid, phone: '(619) 555-1234' })).toEqual({});
  });

  it('rejects a service that is not one of the options', () => {
    expect(validateContact({ ...valid, service: 'crypto-mining' }).service).toBe(
      contactForm.errors.serviceRequired,
    );
  });
});

describe('buildHubSpotSubmission', () => {
  it('maps the form onto HubSpot contact properties', () => {
    const submission = buildHubSpotSubmission(
      { ...valid, phone: ' (619) 555-1234 ', message: '  We need a new site.  ' },
      page,
    );
    expect(submission).toEqual({
      fields: [
        { objectTypeId: '0-1', name: 'firstname', value: 'Ana' },
        { objectTypeId: '0-1', name: 'lastname', value: 'María López' },
        { objectTypeId: '0-1', name: 'email', value: 'ana@example.com' },
        { objectTypeId: '0-1', name: 'phone', value: '(619) 555-1234' },
        { objectTypeId: '0-1', name: 'service_interest', value: serviceOptions[0].value },
        { objectTypeId: '0-1', name: 'message', value: 'We need a new site.' },
      ],
      context: { pageUri: page.uri, pageName: page.name },
    });
  });

  it('leaves out empty fields, including lastname for a single name', () => {
    const names = buildHubSpotSubmission({ ...valid, name: 'Ana' }, page).fields.map((f) => f.name);
    expect(names).toEqual(['firstname', 'email', 'service_interest', 'message']);
  });
});

describe('submitToHubSpot', () => {
  const submission = buildHubSpotSubmission(valid, page);

  it('posts JSON to the configured HubSpot form', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    await expect(submitToHubSpot(submission, fetchMock)).resolves.toBe(true);
    expect(hubSpotSubmitUrl).toBe(
      `https://api.hsforms.com/submissions/v3/integration/submit/${site.hubspot.portalId}/${site.hubspot.formId}`,
    );
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(hubSpotSubmitUrl);
    expect(init.method).toBe('POST');
    expect(init.headers).toEqual({ 'Content-Type': 'application/json' });
    expect(JSON.parse(init.body as string)).toEqual(submission);
  });

  it('reports failure on an error response', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('{}', { status: 400 }));
    await expect(submitToHubSpot(submission, fetchMock)).resolves.toBe(false);
  });

  it('reports failure instead of throwing when the network fails', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(submitToHubSpot(submission, fetchMock)).resolves.toBe(false);
  });
});

describe('submitContact outside production', () => {
  const submission = buildHubSpotSubmission(valid, { uri: 'https://example.test/', name: 'Test' });

  afterEach(() => vi.restoreAllMocks());

  it('is off in test and other non-production builds', () => {
    expect(hubSpotSubmissionsEnabled).toBe(false);
    expect(submitContact).toBe(previewSubmission);
  });

  it('logs the submission and reports success without calling the network', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});
    await expect(submitContact(submission)).resolves.toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(info).toHaveBeenCalledWith(expect.stringContaining('Not sent'), submission);
  });
});
