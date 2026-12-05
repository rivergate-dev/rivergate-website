# Rivergate public website

This repository contains the public Rivergate home website at [rivergate.dev](https://rivergate.dev). It is a standalone static site, separate from the authenticated product dashboard in the [core application](https://github.com/rivergate-dev/rivergate/tree/main/dashboard).

## Pages

- `index.html`: product overview, architecture, integrations, FAQ, roadmap status, and links to the project repositories.
- `docs/`: searchable guide hub and product, API, CLI, Kubernetes, deployment, security, and observability documentation.
- `about.html` and `contributing.html`: project context and contribution paths.
- `404.html`: branded not-found page.

## Preview

Serve this directory with any static HTTP server (pages use root-absolute paths such as `/styles.css`, so opening `index.html` via `file://` will not load styles). For example, run `python3 -m http.server 8000` from this directory and visit `http://127.0.0.1:8000`. There is no JavaScript build step or dependency installation.

## Source files

- `styles.css` and `docs/docs.css`: public home and documentation styles.
- `rivergate-icon.svg` and `rivergate-lockup.svg`: the Rivergate cube-lock icon and full logo.
- `rivergate-logo-template.html`: source brand direction and palette.
- `docs/search.js`: local documentation search; it sends no queries to a remote service.
- `robots.txt` and `sitemap.xml`: crawler hints and public page index.

The site summarizes implemented capabilities and links deeper operational detail to its source repositories. Rivergate is in active development; manual verification, live integration exercises, and independent security review remain open. It does not advertise future-only modules or a customer-facing KMS API as available features.
