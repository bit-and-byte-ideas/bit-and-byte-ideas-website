import { render } from '@testing-library/react';
import { AnalyticsBeacon } from './analytics-beacon';
import { site } from '../content/site';

const BEACON = 'script[src*="cloudflareinsights"]';

describe('AnalyticsBeacon', () => {
  it('renders the Cloudflare beacon with the site token when enabled', () => {
    const { container } = render(<AnalyticsBeacon enabled />);
    const script = container.querySelector(BEACON);
    expect(script).not.toBeNull();
    expect(script?.getAttribute('src')).toBe(site.analytics.cloudflareBeaconSrc);
    expect(JSON.parse(script?.getAttribute('data-cf-beacon') ?? '{}')).toEqual({
      token: site.analytics.cloudflareBeaconToken,
    });
  });

  it('renders nothing when disabled', () => {
    const { container } = render(<AnalyticsBeacon enabled={false} />);
    expect(container.querySelector(BEACON)).toBeNull();
  });

  it('is off by default outside production builds', () => {
    const { container } = render(<AnalyticsBeacon />);
    expect(container.querySelector(BEACON)).toBeNull();
  });
});
