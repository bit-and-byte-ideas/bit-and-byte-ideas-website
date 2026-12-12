import { render, screen } from '@testing-library/react';
import { Hero } from './hero';
import { site } from '../content/site';

describe('Hero', () => {
  it('renders the headline as the page h1', () => {
    render(<Hero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/we build/i);
  });

  it('renders Book a Call as the primary CTA linking to the booking page', () => {
    render(<Hero />);
    const primary = screen.getByRole('link', { name: /book a call/i });
    expect(primary).toHaveAttribute('href', site.bookingUrl);
    expect(primary).toHaveAttribute('target', '_blank');
    expect(primary).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('draws the decorative bulb as inline SVG so it can never become the LCP element', () => {
    const { container } = render(<Hero />);
    // An image element here would be the largest one on screen and win LCP.
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('[aria-hidden="true"] > svg')).not.toBeNull();
  });

  it('renders the secondary CTA anchored to services', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: 'Explore Services' })).toHaveAttribute('href', '#services');
  });
});
