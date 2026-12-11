import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

// Automated WCAG 2.2 AA gate over every prerendered page, at desktop and
// phone widths. The /accessibility statement promises these checks run
// before each release; keep the page list in step with react-router.config.ts.
const pages = ['/', '/about', '/connect', '/privacy', '/accessibility', '/404'];
const viewports = [
  { name: 'desktop', width: 1280, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];
const wcagTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

test.describe('WCAG 2.2 AA (axe-core)', () => {
  for (const viewport of viewports) {
    for (const path of pages) {
      test(`${path} at ${viewport.name} has no violations`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(path);
        const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
        const summary = results.violations.map(
          (v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
        );
        expect(summary).toEqual([]);
      });
    }
  }
});
