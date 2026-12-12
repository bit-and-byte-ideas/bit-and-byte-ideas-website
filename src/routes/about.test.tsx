import { render, screen } from '@testing-library/react';
import About from './about';
import { workItems, workSection } from '../content/work';

describe('About — recent work', () => {
  it('lists each named client with a link to their live site', () => {
    render(<About />);
    expect(screen.getByRole('heading', { level: 2, name: workSection.title })).toBeInTheDocument();
    for (const item of workItems) {
      expect(screen.getByRole('heading', { level: 3, name: item.client })).toBeInTheDocument();
      expect(screen.getByText(item.location)).toBeVisible();
      const link = screen.getByRole('link', { name: workSection.linkLabel(item.urlLabel) });
      expect(link).toHaveAttribute('href', item.url);
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('shows the note for work we maintain but did not design', () => {
    render(<About />);
    for (const item of workItems.filter((work) => work.note)) {
      expect(screen.getByText(item.note!)).toBeVisible();
    }
  });
});
