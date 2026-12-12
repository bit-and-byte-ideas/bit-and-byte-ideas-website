import { createRoutesStub } from 'react-router';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactForm } from './contact-form';
import { businessInfo } from '../content/business-info';
import { contactForm, serviceOptions } from '../content/contact';
import { contactFieldMaxLength } from '../lib/contact-submission';

function renderForm(submit = vi.fn().mockResolvedValue(true), entry = '/') {
  const Stub = createRoutesStub([{ path: '/', Component: () => <ContactForm submit={submit} /> }]);
  render(<Stub initialEntries={[entry]} />);
  return { submit, user: userEvent.setup() };
}

const { fields } = contactForm;

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(fields.name.label), 'Ana López');
  await user.type(screen.getByLabelText(fields.email.label), 'ana@example.com');
  await user.selectOptions(screen.getByLabelText(fields.service.label), serviceOptions[1].value);
  await user.type(screen.getByLabelText(/^Message/), 'Connect our CRM.');
}

describe('ContactForm', () => {
  it('labels every field and marks phone as optional', () => {
    renderForm();
    expect(screen.getByRole('form', { name: contactForm.formLabel })).toBeInTheDocument();
    for (const field of ['name', 'email', 'service'] as const) {
      expect(screen.getByLabelText(fields[field].label)).toBeRequired();
    }
    const phone = screen.getByLabelText(fields.phone.label, { exact: false });
    expect(phone).not.toBeRequired();
    expect(phone).toHaveAccessibleDescription(fields.phone.hint);
  });

  it('caps the length of every text field', () => {
    renderForm();
    expect(screen.getByLabelText(fields.name.label)).toHaveAttribute(
      'maxlength',
      String(contactFieldMaxLength.name),
    );
    expect(screen.getByLabelText(fields.email.label)).toHaveAttribute(
      'maxlength',
      String(contactFieldMaxLength.email),
    );
    expect(screen.getByLabelText(fields.phone.label, { exact: false })).toHaveAttribute(
      'maxlength',
      String(contactFieldMaxLength.phone),
    );
    expect(screen.getByLabelText(/^Message/)).toHaveAttribute(
      'maxlength',
      String(contactFieldMaxLength.message),
    );
  });

  it('offers every service plus "Not sure yet"', () => {
    renderForm();
    for (const option of serviceOptions) {
      expect(screen.getByRole('option', { name: option.label })).toBeInTheDocument();
    }
  });

  it('shows errors, focuses the first invalid field, and sends nothing', async () => {
    const { submit, user } = renderForm();
    await user.click(screen.getByRole('button', { name: contactForm.submit }));

    const name = screen.getByLabelText(fields.name.label);
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription(contactForm.errors.nameRequired);
    expect(screen.getByText(contactForm.errors.messageRequired)).toBeInTheDocument();
    expect(submit).not.toHaveBeenCalled();
  });

  it('clears an error as soon as the field is fixed', async () => {
    const { user } = renderForm();
    await user.click(screen.getByRole('button', { name: contactForm.submit }));
    await user.type(screen.getByLabelText(fields.name.label), 'Ana');
    expect(screen.queryByText(contactForm.errors.nameRequired)).not.toBeInTheDocument();
  });

  it('submits valid input and shows the confirmation', async () => {
    const { submit, user } = renderForm();
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: contactForm.submit }));

    expect(submit).toHaveBeenCalledTimes(1);
    const sent = submit.mock.calls[0][0] as { fields: { name: string; value: string }[] };
    expect(sent.fields).toContainEqual({
      objectTypeId: '0-1',
      name: 'service_interest',
      value: serviceOptions[1].value,
    });
    const heading = await screen.findByRole('heading', { name: contactForm.success.heading });
    expect(heading).toHaveFocus();
    expect(screen.queryByRole('form')).not.toBeInTheDocument();
  });

  it('keeps the input and offers email when sending fails', async () => {
    const { user } = renderForm(vi.fn().mockResolvedValue(false));
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: contactForm.submit }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(contactForm.failure.lead);
    expect(screen.getByRole('link', { name: businessInfo.email })).toHaveAttribute(
      'href',
      `mailto:${businessInfo.email}`,
    );
    expect(screen.getByLabelText(fields.name.label)).toHaveValue('Ana López');
  });

  it('pretends to succeed without sending when the trap field is filled', async () => {
    const { submit, user } = renderForm();
    await fillValidForm(user);
    const trap = document.querySelector<HTMLInputElement>('input[name="company_website"]');
    expect(trap).not.toBeNull();
    await user.type(trap!, 'https://spam.example');
    await user.click(screen.getByRole('button', { name: contactForm.submit }));

    expect(await screen.findByRole('heading', { name: contactForm.success.heading })).toBeInTheDocument();
    expect(submit).not.toHaveBeenCalled();
  });

  it('preselects the service named in the URL', async () => {
    renderForm(undefined, `/?service=${serviceOptions[2].value}`);
    expect(await screen.findByLabelText(fields.service.label)).toHaveValue(serviceOptions[2].value);
  });

  it('ignores an unknown service in the URL', () => {
    renderForm(undefined, '/?service=unknown');
    expect(screen.getByLabelText(fields.service.label)).toHaveValue('');
  });
});
