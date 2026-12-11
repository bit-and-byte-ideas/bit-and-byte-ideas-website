import type { MetaDescriptor } from 'react-router';
import { LegalPage } from '../components/legal-page';
import { privacyPolicy } from '../content/legal';
import { pageMeta } from '../content/seo';

export function meta(): MetaDescriptor[] {
  return pageMeta(privacyPolicy.meta);
}

export default function Privacy() {
  return <LegalPage doc={privacyPolicy} />;
}
