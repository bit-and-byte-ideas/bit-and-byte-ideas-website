import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router';
import { businessInfo, mailtoHref } from '../content/business-info';
import { contactForm, serviceOptions, type ContactFieldName } from '../content/contact';
import {
  buildHubSpotSubmission,
  contactFieldMaxLength,
  contactFieldOrder,
  emptyContactValues,
  submitContact,
  validateContact,
  type ContactErrors,
  type ContactValues,
  type SubmitContact,
} from '../lib/contact-submission';
import './contact-form.css';

type Status = 'idle' | 'submitting' | 'success' | 'error';
type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

interface ContactFormProps {
  /** Injected in tests; defaults to HubSpot in production builds and a logged preview elsewhere. */
  submit?: SubmitContact;
}

/** Reads a valid `?service=` value from the URL, so a service card can preselect its service. */
function serviceFromSearch(search: string): string | null {
  const value = new URLSearchParams(search).get('service');
  return serviceOptions.some((option) => option.value === value) ? value : null;
}

export function ContactForm({ submit = submitContact }: ContactFormProps) {
  const { search } = useLocation();
  const baseId = useId();
  const [values, setValues] = useState<ContactValues>(emptyContactValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [trap, setTrap] = useState('');
  // False in the prerendered HTML. Until React takes over, a native submit would reload the
  // page with the visitor's details, so the button stays disabled.
  const [interactive, setInteractive] = useState(false);
  const fieldRefs = useRef<Partial<Record<ContactFieldName, FieldElement | null>>>({});
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => setInteractive(true), []);

  // Applied after hydration so the prerendered HTML (no query string) always matches.
  useEffect(() => {
    const service = serviceFromSearch(search);
    if (service) setValues((current) => ({ ...current, service }));
  }, [search]);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  const id = (field: string) => `${baseId}-${field}`;

  function handleChange(event: ChangeEvent<FieldElement>) {
    const field = event.target.name as ContactFieldName;
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    if (attempted) setErrors(validateContact(next));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'submitting') return;
    setAttempted(true);
    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = contactFieldOrder.find((field) => found[field]);
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }
    // A filled trap field means a bot: look successful, send nothing.
    if (trap) {
      setStatus('success');
      return;
    }
    setStatus('submitting');
    const sent = await submit(
      buildHubSpotSubmission(values, { uri: window.location.href, name: document.title }),
    );
    setStatus(sent ? 'success' : 'error');
  }

  if (status === 'success') {
    return (
      <div className="contact-form-success" role="status">
        <h3 ref={successRef} tabIndex={-1} className="contact-form-success-heading">
          <span className="contact-form-prompt" aria-hidden="true">
            &gt;
          </span>{' '}
          {contactForm.success.heading}
        </h3>
        <p>{contactForm.success.body}</p>
      </div>
    );
  }

  function describedBy(field: ContactFieldName, hasHint: boolean) {
    const ids = [hasHint && id(`${field}-hint`), errors[field] && id(`${field}-error`)];
    return ids.filter(Boolean).join(' ') || undefined;
  }

  function fieldProps(field: ContactFieldName, hasHint = false) {
    return {
      id: id(field),
      name: field,
      value: values[field],
      onChange: handleChange,
      'aria-invalid': errors[field] ? true : undefined,
      'aria-describedby': describedBy(field, hasHint),
      ref: (element: FieldElement | null) => {
        fieldRefs.current[field] = element;
      },
    };
  }

  function label(field: ContactFieldName, hint?: string) {
    return (
      <label htmlFor={id(field)} className="contact-form-label">
        {contactForm.fields[field].label}
        {hint && (
          <span id={id(`${field}-hint`)} className="contact-form-hint">
            {hint}
          </span>
        )}
      </label>
    );
  }

  function error(field: ContactFieldName) {
    return errors[field] ? (
      <p id={id(`${field}-error`)} className="contact-form-error">
        {errors[field]}
      </p>
    ) : null;
  }

  const { fields } = contactForm;
  const submitting = status === 'submitting';

  return (
    <form
      className="contact-form"
      aria-label={contactForm.formLabel}
      method="post"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="contact-form-row">
        <div className="contact-form-field">
          {label('name')}
          <input
            type="text"
            autoComplete={fields.name.autoComplete}
            maxLength={contactFieldMaxLength.name}
            required
            {...fieldProps('name')}
          />
          {error('name')}
        </div>
        <div className="contact-form-field">
          {label('email')}
          <input
            type="email"
            autoComplete={fields.email.autoComplete}
            maxLength={contactFieldMaxLength.email}
            required
            {...fieldProps('email')}
          />
          {error('email')}
        </div>
      </div>

      <div className="contact-form-row contact-form-row-wide-end">
        <div className="contact-form-field">
          {label('phone', fields.phone.hint)}
          <input
            type="tel"
            autoComplete={fields.phone.autoComplete}
            maxLength={contactFieldMaxLength.phone}
            {...fieldProps('phone', true)}
          />
          {error('phone')}
        </div>
        <div className="contact-form-field">
          {label('service')}
          <select required {...fieldProps('service')}>
            <option value="" disabled>
              {fields.service.placeholder}
            </option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {error('service')}
        </div>
      </div>

      <div className="contact-form-field">
        {label('message', fields.message.hint)}
        <textarea
          rows={5}
          maxLength={contactFieldMaxLength.message}
          required
          {...fieldProps('message', true)}
        />
        {error('message')}
      </div>

      <div className="contact-form-trap" aria-hidden="true">
        <label htmlFor={id('company-website')}>{contactForm.honeypotLabel}</label>
        <input
          id={id('company-website')}
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(event) => setTrap(event.target.value)}
        />
      </div>

      {status === 'error' && (
        <div className="contact-form-alert" role="alert">
          <p>
            {contactForm.failure.lead} {contactForm.failure.emailPrefix}{' '}
            <a href={mailtoHref}>{businessInfo.email}</a>.
          </p>
        </div>
      )}

      <div className="contact-form-footer">
        <button
          type="submit"
          className="btn contact-form-submit"
          disabled={!interactive}
          aria-disabled={submitting || undefined}
        >
          {submitting ? contactForm.submitting : contactForm.submit}
          <span className="btn-arrow" aria-hidden="true">
            →
          </span>
        </button>
        <p className="contact-form-privacy">
          {contactForm.privacyNote} <Link to="/privacy">{contactForm.privacyLink}</Link>
        </p>
      </div>
    </form>
  );
}
