import { test, expect, type Route } from '@playwright/test';

// HubSpot is mocked: CI must never create real contacts.
const hubSpotSubmit = 'https://api.hsforms.com/submissions/v3/integration/submit/**';

test.describe('Contact form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#contact');
    // The button is enabled once React has hydrated the form.
    await expect(page.getByRole('button', { name: 'Send message' })).toBeEnabled();
  });

  async function fillForm(page: import('@playwright/test').Page) {
    const form = page.getByRole('form', { name: 'Send us a message' });
    await form.getByLabel('Name').fill('Ana López');
    await form.getByLabel('Email').fill('ana@example.com');
    await form.getByLabel('What do you need?').selectOption('maintenance-hosting');
    await form.getByLabel(/^Message/).fill('Our site needs a home.');
    return form;
  }

  test('blocks an empty submission and focuses the first problem', async ({ page }) => {
    let requests = 0;
    await page.route(hubSpotSubmit, (route) => {
      requests += 1;
      return route.fulfill({ status: 200, body: '{}' });
    });
    const form = page.getByRole('form', { name: 'Send us a message' });
    await form.getByRole('button', { name: 'Send message' }).click();
    await expect(form.getByLabel('Name')).toBeFocused();
    await expect(form.getByText('Enter your name.')).toBeVisible();
    expect(requests).toBe(0);
  });

  test('sends the submission to HubSpot and confirms', async ({ page }) => {
    let body: unknown;
    await page.route(hubSpotSubmit, (route: Route) => {
      body = route.request().postDataJSON();
      return route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
    });
    const form = await fillForm(page);
    await form.getByRole('button', { name: 'Send message' }).click();

    await expect(page.getByRole('heading', { name: 'Message received' })).toBeFocused();
    expect(body).toMatchObject({
      fields: expect.arrayContaining([
        { objectTypeId: '0-1', name: 'firstname', value: 'Ana' },
        { objectTypeId: '0-1', name: 'lastname', value: 'López' },
        { objectTypeId: '0-1', name: 'service_interest', value: 'maintenance-hosting' },
      ]),
      context: { pageUri: expect.stringContaining('/#contact') },
    });
  });

  test('keeps the message and offers email when HubSpot fails', async ({ page }) => {
    await page.route(hubSpotSubmit, (route) => route.fulfill({ status: 500, body: '{}' }));
    const form = await fillForm(page);
    await form.getByRole('button', { name: 'Send message' }).click();

    await expect(page.getByRole('alert')).toContainText("We couldn't send your message.");
    await expect(page.getByRole('alert').getByRole('link')).toHaveAttribute(
      'href',
      'mailto:info@bitandbyteideas.com',
    );
    await expect(form.getByLabel(/^Message/)).toHaveValue('Our site needs a home.');
  });
});
