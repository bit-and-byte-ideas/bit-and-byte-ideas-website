import { site } from '../content/site';

/**
 * Cloudflare Web Analytics beacon. Rendered only in production builds
 * (`VITE_SITE_ENV=production`, set in deploy-app-prod.yaml) so local dev, e2e runs,
 * CI builds and the dev deployment never count as visitors. The value is inlined at build
 * time into both the prerender and the client bundle, so hydration always agrees.
 */
export function AnalyticsBeacon({
  enabled = import.meta.env.VITE_SITE_ENV === 'production',
}: {
  enabled?: boolean;
}) {
  if (!enabled) return null;
  return (
    <script
      type="module"
      src={site.analytics.cloudflareBeaconSrc}
      data-cf-beacon={JSON.stringify({ token: site.analytics.cloudflareBeaconToken })}
    />
  );
}
