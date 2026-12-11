import type { MetaDescriptor } from 'react-router';
import { LegalPage } from '../components/legal-page';
import { accessibilityStatement } from '../content/legal';
import { pageMeta } from '../content/seo';

export function meta(): MetaDescriptor[] {
  return pageMeta(accessibilityStatement.meta);
}

export default function Accessibility() {
  return <LegalPage doc={accessibilityStatement} />;
}
