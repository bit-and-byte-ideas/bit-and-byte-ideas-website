import { createRoutesStub } from 'react-router';
import { render, screen, within } from '@testing-library/react';
import { Footer } from './footer';
import { businessInfo } from '../content/business-info';

function renderFooter() {
  const Stub = createRoutesStub([{ path: '/', Component: Footer }]);
  return render(<Stub initialEntries={['/']} />);
}

describe('Footer', () => {
  it('defers its below-the-fold logo', () => {
    renderFooter();
    const logo = screen.getByRole('presentation', { hidden: true });
    expect(logo).toHaveAttribute('loading', 'lazy');
    expect(logo).toHaveAttribute('decoding', 'async');
  });

  it('renders the current copyright year', () => {
    renderFooter();
    const year = String(new Date().getFullYear());
    expect(screen.getByText((text) => text.includes(year))).toBeInTheDocument();
  });

  it('renders the GitHub link with an accessible label', () => {
    renderFooter();
    const github = screen.getByRole('link', { name: /github — bit-and-byte-ideas/i });
    expect(github).toHaveAttribute('target', '_blank');
    expect(github).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders footer navigation and the text-based brand wordmark', () => {
    renderFooter();
    expect(screen.getByRole('navigation', { name: 'Footer navigation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Bit & Byte Ideas — back to top' })).toBeInTheDocument();
  });

  it('links to the privacy policy and accessibility statement', () => {
    renderFooter();
    const legal = screen.getByRole('navigation', { name: 'Legal' });
    expect(within(legal).getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy');
    expect(within(legal).getByRole('link', { name: 'Accessibility' })).toHaveAttribute(
      'href',
      '/accessibility',
    );
  });

  it('places the GitHub link in the bottom bar beside the copyright', () => {
    renderFooter();
    const github = screen.getByRole('link', { name: /github — bit-and-byte-ideas/i });
    expect(github.parentElement).toHaveClass('footer-bottom-inner');
  });

  it('offers call and text links to the business phone', () => {
    renderFooter();
    expect(screen.getByRole('link', { name: `Call ${businessInfo.phoneDisplay}` })).toHaveAttribute(
      'href',
      `tel:${businessInfo.phoneE164}`,
    );
    expect(screen.getByRole('link', { name: `Text ${businessInfo.phoneDisplay}` })).toHaveAttribute(
      'href',
      `sms:${businessInfo.phoneE164}`,
    );
  });
});
