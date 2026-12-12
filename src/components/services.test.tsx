import { createRoutesStub } from 'react-router';
import { render, screen } from '@testing-library/react';
import { Services } from './services';
import { services } from '../content/services';

function renderServices() {
  const Stub = createRoutesStub([{ path: '/', Component: Services }]);
  return render(<Stub initialEntries={['/']} />);
}

describe('Services', () => {
  it('renders every service line from the content module', () => {
    renderServices();
    for (const service of services) {
      expect(screen.getByRole('heading', { name: service.title, level: 3 })).toBeInTheDocument();
    }
  });

  it('renders the section heading with its anchor id', () => {
    renderServices();
    const section = screen.getByRole('region', { name: /services built/i });
    expect(section).toHaveAttribute('id', 'services');
  });

  it('sends each Get in Touch link to the contact form with its service preselected', () => {
    renderServices();
    for (const service of services) {
      const link = screen.getByRole('link', { name: `Get in Touch about ${service.title}` });
      expect(link).toHaveAttribute('href', `/?service=${service.slug}#contact`);
    }
  });
});
