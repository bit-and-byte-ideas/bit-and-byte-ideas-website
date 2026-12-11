import { createRoutesStub } from 'react-router';
import { render, screen, within } from '@testing-library/react';
import { LegalPage } from './legal-page';
import { accessibilityStatement, privacyPolicy } from '../content/legal';
import { businessInfo } from '../content/business-info';

const documents = [
  ['privacy policy', privacyPolicy],
  ['accessibility statement', accessibilityStatement],
] as const;

function renderDoc(doc: typeof privacyPolicy) {
  const Stub = createRoutesStub([{ path: '/', Component: () => <LegalPage doc={doc} /> }]);
  return render(<Stub initialEntries={['/']} />);
}

describe.each(documents)('LegalPage: %s', (_name, doc) => {
  it('gives every section a unique fragment id', () => {
    const ids = doc.sections.map((section) => section.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('renders the title as the only h1 and shows the dated revision', () => {
    renderDoc(doc);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(doc.title);
    expect(screen.getByText(doc.dateDisplay)).toHaveAttribute('datetime', doc.date);
  });

  it('links every index entry to its section heading', () => {
    renderDoc(doc);
    const index = screen.getByRole('navigation', { name: doc.indexLabel });
    const links = within(index).getAllByRole('link');
    expect(links).toHaveLength(doc.sections.length);
    doc.sections.forEach((section, i) => {
      expect(links[i]).toHaveAttribute('href', `#${section.id}`);
      expect(screen.getByRole('heading', { level: 2, name: section.heading })).toBeInTheDocument();
    });
  });

  it('ends with a way to reach us by email and phone', () => {
    renderDoc(doc);
    expect(screen.getByRole('link', { name: businessInfo.email })).toHaveAttribute(
      'href',
      `mailto:${businessInfo.email}`,
    );
    expect(screen.getByRole('link', { name: businessInfo.phoneDisplay })).toHaveAttribute(
      'href',
      `tel:${businessInfo.phoneE164}`,
    );
  });
});

describe('Privacy policy content', () => {
  it('states how the site responds to Do Not Track (CalOPPA)', () => {
    const text = JSON.stringify(privacyPolicy.sections);
    expect(text).toMatch(/Do Not Track/);
  });

  it('opens third-party policy links in a new tab safely', () => {
    renderDoc(privacyPolicy);
    const calendly = screen.getByRole('link', { name: /calendly privacy notice/i });
    expect(calendly).toHaveAttribute('target', '_blank');
    expect(calendly).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
