// Generates build/client/.well-known/security.txt (RFC 9116), so security researchers know
// where to report a vulnerability. Runs during `pnpm build`, after the sitemap.
//
// RFC 9116 requires an Expires field and recommends it be less than a year out. Generating it
// at build time keeps it fresh on every release: Expires = build date + 364 days. If no
// release ships for a year, the file expires and scanners flag it, which is the reminder.
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE_URL = 'https://www.bitandbyteideas.com';
// The public business address, the same one the site's contact details show.
const CONTACT_EMAIL = 'info@bitandbyteideas.com';
const VALID_DAYS = 364;

const OUT_DIR = resolve(import.meta.dirname, '../build/client/.well-known');
const OUT = resolve(OUT_DIR, 'security.txt');

const expires = new Date(Date.now() + VALID_DAYS * 24 * 60 * 60 * 1000);
expires.setUTCHours(0, 0, 0, 0);

const body = `Contact: mailto:${CONTACT_EMAIL}
Expires: ${expires.toISOString()}
Preferred-Languages: en
Canonical: ${BASE_URL}/.well-known/security.txt
`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT, body);
console.log(`security.txt written (expires ${expires.toISOString().slice(0, 10)})`);
