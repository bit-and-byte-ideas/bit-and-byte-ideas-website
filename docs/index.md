# Bit and Byte Ideas Website

This repository contains the public website for Bit and Byte Ideas, a software studio based
in San Diego, CA focused on website and application development, business automation and
integrations, and maintenance plus hosting support for small and medium businesses across
the United States.

The site is a Vite + React 19 application using React Router 8 framework mode with static
prerendering: every route ships as real HTML at build time and is served from Azure Static
Web Apps. It is a marketing and lead-generation site with four routes: the home page,
`/about`, `/connect` (a QR business card), and a branded 404.

## What the Site Does

- Introduces Bit and Byte Ideas as a software studio.
- Explains three service lines: website and application development, business automation and
  integrations, and maintenance plus hosting.
- Answers common buyer questions in an FAQ (with FAQPage structured data).
- Presents the founder's background on `/about` for credibility (E-E-A-T).
- Drives three conversion paths: booking a free 30-minute call through Proton Calendar (primary),
  the contact form on the home page (sent to HubSpot), and direct email.

## Repository Purpose

Use this repository to maintain the source code, assets, tests, and
contributor documentation for the Bit and Byte Ideas website. Contributors should keep the
website fast, accessible, clear for prospective clients, and aligned with the established
"Engineered Dark" design direction.

## Documentation Map

- [Architecture](architecture.md): application structure, routing, prerendering, content
  ownership, and design tokens.
- [Development](development.md): setup, common commands, and implementation conventions.
- [UX and Content](ux-content.md): page sections, user journey, calls to action, and
  accessibility expectations.
- [Quality and Operations](quality-operations.md): testing, CI, deployment, SEO
  operations, and rollback.
- Redesign decision record: why the site was rebuilt from Angular to React in 2026. It was
  removed from the tree in `a804ef4`; recover it with
  `git show a804ef4^:docs/redesign/00-overview.md` (files `00` to `05`).

## Current Scope

The application does not include authentication, a backend API, or persisted user data.
The Proton Calendar booking integration is an external link, not an embed. The contact form
posts from the browser straight to HubSpot's form submission endpoint (`api.hsforms.com`);
the site stores nothing. Only production builds submit; other builds log the payload to the
console. Static Web Apps' built-in sign-in providers are turned off in
`public/staticwebapp.config.json`. If those capabilities are
added, update this documentation in the same pull request as the code change.
