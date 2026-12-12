import { businessInfo, mailtoHref, smsHref, telHref } from '../content/business-info';
import { contactSection } from '../content/contact';
import { site } from '../content/site';
import { ContactForm } from './contact-form';
import './contact.css';

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-main">
            <div className="contact-label">
              <span className="label-line" aria-hidden="true" />
              {contactSection.label}
            </div>
            <h2 id="contact-heading" className="contact-headline">
              Ready to build
              <br />
              something <em>great?</em>
            </h2>
            <p className="contact-sub">{contactSection.sub}</p>
            <ContactForm />
          </div>
          <aside className="contact-details" aria-label={contactSection.detailsLabel}>
            <div className="contact-direct">
              <h3 className="contact-direct-title">{contactSection.directLabel}</h3>
              <p className="contact-direct-sub">{contactSection.directSub}</p>
              <a
                href={site.bookingUrl}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a Call
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>
            <div className="detail-item">
              <span className="detail-label">{contactSection.emailLabel}</span>
              <a href={mailtoHref} className="detail-value detail-link">
                {businessInfo.email}
              </a>
            </div>
            <div className="detail-item">
              <span className="detail-label">{contactSection.phoneLabel}</span>
              <span className="detail-value detail-phone">
                <a
                  href={telHref}
                  className="detail-link"
                  aria-label={`${contactSection.callAction} ${businessInfo.phoneDisplay}`}
                >
                  {businessInfo.phoneDisplay}
                </a>
                <a
                  href={smsHref}
                  className="detail-chip"
                  aria-label={`${contactSection.textAction} ${businessInfo.phoneDisplay}`}
                >
                  {contactSection.textAction}
                </a>
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{contactSection.responseTimeLabel}</span>
              <span className="detail-value">{businessInfo.responseTime}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{contactSection.availabilityLabel}</span>
              <span className="detail-value">{businessInfo.availability}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{contactSection.workingWithLabel}</span>
              <span className="detail-value">{businessInfo.workingWith}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
