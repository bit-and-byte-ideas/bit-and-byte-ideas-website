// Generates build/client/.well-known/security.txt (RFC 9116), so security researchers know
// where to report a vulnerability. Runs during `pnpm build`, after the sitemap.
//
// RFC 9116 requires an Expires field and recommends it be less than a year out. Generating it
// at build time keeps it fresh on every release: Expires = build date + 364 days. If no
// release ships for a year, the file expires and scanners flag it, which is the reminder.
//
// The contact address and site URL come from the content modules (Node runs their TypeScript
// directly), so security.txt always matches the contact details the site shows.
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { businessInfo } from '../src/content/business-info.ts';
import { site } from '../src/content/site.ts';

const VALID_DAYS = 364;

const OUT_DIR = resolve(import.meta.dirname, '../build/client/.well-known');
const OUT = resolve(OUT_DIR, 'security.txt');

const expires = new Date(Date.now() + VALID_DAYS * 24 * 60 * 60 * 1000);
expires.setUTCHours(0, 0, 0, 0);

const body = `Contact: mailto:${businessInfo.email}
Expires: ${expires.toISOString()}
Preferred-Languages: en
Canonical: ${site.url}/.well-known/security.txt
`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT, body);
console.log(`security.txt written (expires ${expires.toISOString().slice(0, 10)})`);
