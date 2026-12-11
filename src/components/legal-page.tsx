import { businessInfo, mailtoHref, telHref } from '../content/business-info';
import { legalUi, type LegalBlock, type LegalDocument } from '../content/legal';
import './legal-page.css';

function Block({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case 'paragraph':
      return <p>{block.text}</p>;
    case 'list':
      return (
        <ul className="legal-list">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case 'links':
      return (
        <ul className="legal-links">
          {block.items.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
                <span aria-hidden="true"> ↗</span>
                <span className="sr-only"> {legalUi.newTabNotice}</span>
              </a>
            </li>
          ))}
        </ul>
      );
    case 'contact':
      return (
        <ul className="legal-contact" role="list">
          <li>
            <span className="legal-contact-label">{legalUi.emailLabel}</span>
            <a href={mailtoHref}>{businessInfo.email}</a>
          </li>
          <li>
            <span className="legal-contact-label">{legalUi.phoneLabel}</span>
            <a href={telHref}>{businessInfo.phoneDisplay}</a>
          </li>
        </ul>
      );
  }
}

/**
 * Long-form legal document: header, summary panel, in-page index, numbered sections.
 * DOM order is summary → index → body so the phone layout reads top to bottom;
 * on wide screens the index moves into a sticky left rail.
 */
export function LegalPage({ doc }: { doc: LegalDocument }) {
  const number = (index: number) => String(index + 1).padStart(2, '0');

  return (
    <article className="legal" aria-labelledby="legal-heading">
      <header className="legal-hero">
        <div className="atmosphere" aria-hidden="true" />
        <div className="container legal-hero-inner">
          <p className="legal-label">{doc.label}</p>
          <h1 id="legal-heading" className="legal-title">
            {doc.title}
          </h1>
          <p className="legal-intro">{doc.intro}</p>
          <p className="legal-date">
            <span className="legal-date-label">{doc.dateLabel}</span>{' '}
            <time dateTime={doc.date}>{doc.dateDisplay}</time>
          </p>
        </div>
      </header>

      <div className="container legal-layout">
        <section className="legal-summary" aria-labelledby="legal-summary-heading">
          <h2 id="legal-summary-heading" className="legal-summary-title">
            {doc.summaryTitle}
          </h2>
          <ul role="list">
            {doc.summary.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        <nav className="legal-index" aria-label={doc.indexLabel}>
          <p className="legal-index-title" aria-hidden="true">
            {doc.indexLabel}
          </p>
          <ol role="list">
            {doc.sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span className="legal-index-number" aria-hidden="true">
                    {number(index)}
                  </span>
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="legal-body">
          {doc.sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              className="legal-section"
              aria-labelledby={`${section.id}-heading`}
            >
              <h2 id={`${section.id}-heading`} className="legal-section-title">
                <span className="legal-section-number" aria-hidden="true">
                  {number(index)}
                </span>
                {section.heading}
              </h2>
              {section.blocks.map((block, blockIndex) => (
                <Block key={blockIndex} block={block} />
              ))}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
