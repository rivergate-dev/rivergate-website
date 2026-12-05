# Rivergate public website

This repository contains the public Rivergate home website at [rivergate.dev](https://rivergate.dev). It is a standalone static site, separate from the authenticated product dashboard in the [core application](https://github.com/rivergate-dev/rivergate/tree/main/dashboard).

## Pages

- `index.html`: one-page overview of ANUBIS (secrets and key management) and THOTH (observability), integrations, and the Helm/Operator workflow.
- `docs/`: searchable guides: quickstart, concepts, security, API/SDK/CLI, Kubernetes, deployment, observability.
- `404.html`: branded not-found page.

## Preview

Serve this directory with any static HTTP server (pages use root-absolute paths such as `/styles.css`, so opening `index.html` via `file://` will not load styles). For example, run `python3 -m http.server 8000` from this directory and visit `http://127.0.0.1:8000`. There is no JavaScript build step or dependency installation.

## Source files

- `theme.css` and `theme.js`: shared light/dark design tokens and the theme toggle (light by default, remembers the choice; `?theme=light|dark` forces one for testing).
- `styles.css` (home and 404) and `docs/docs.css`: page styles.
- `rivergate-icon.svg`, `rivergate-lockup.svg` (for dark theme) and `rivergate-lockup-light.svg` (for light theme): icon and full logo.
- `docs/search.js`: local documentation search; it sends no queries to a remote service.
- `robots.txt` and `sitemap.xml`: crawler hints and public page index.
