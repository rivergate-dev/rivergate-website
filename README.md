# Rivergate public website

This repository contains the public Rivergate home website at [rivergate.dev](https://rivergate.dev). It is a standalone static site, separate from the authenticated product dashboard in the [core application](https://github.com/rivergate-dev/rivergate/tree/main/dashboard).

## Pages

- `index.html`: one-page overview of ANUBIS (secrets and KMS), HORUS (PKI and certificates), and OSIRIS (platform observability and recovery), integrations, and the Helm/Operator workflow.
- `docs/`: searchable documentation with 16 guides: quickstart, core concepts, authentication, secrets and access, keys and encryption, rotation, audit, REST API, CLI, Go SDK, Kubernetes Operator, deployment, observability, backup and recovery, and the security model. `docs.js` adds the on-page table of contents, heading anchors and copy buttons.
- `404.html`: branded not-found page.

## Preview

Serve this directory with any static HTTP server (pages use root-absolute paths such as `/styles.css`, so opening `index.html` via `file://` will not load styles). For example, run `python3 -m http.server 8000` from this directory and visit `http://127.0.0.1:8000`. There is no JavaScript build step or dependency installation.

## Source files

- `theme.css` and `theme.js`: shared light/dark design tokens and the theme toggle (light by default, remembers the choice; `?theme=light|dark` forces one for testing).
- `styles.css` (home and 404) and `docs/docs.css`: page styles.
- `rivergate-icon.svg`, `rivergate-lockup.svg` (for dark theme) and `rivergate-lockup-light.svg` (for light theme): icon and full logo.
- `docs/search.js`: local documentation search; it sends no queries to a remote service. Add a page to its `docs` list when you add a guide.
- `robots.txt` and `sitemap.xml`: crawler hints and public page index.

## Deployment

One repo, two sites:

| Site | Domain | Site root |
| --- | --- | --- |
| Home | `rivergate.dev` | repo root, **excluding** `docs/` |
| Docs | `docs.rivergate.dev` | `docs/` |

- `docs/` is self-contained. `theme.css`, `theme.js` and the `rivergate-*.svg` files exist in both the root and `docs/`; keep the copies in sync when you change one.
- Cross-site links use absolute production URLs, so they will not navigate between the two sites in a local preview.
- Each site has its own `sitemap.xml`, `robots.txt` and `404.html`.
- The theme choice is shared across both subdomains through a `rg-theme` cookie on `.rivergate.dev`.
- If the home host publishes the whole repo, `docs/` will also appear at `rivergate.dev/docs/`. Exclude it from the home deploy or redirect it to `docs.rivergate.dev`.

## Local preview

```sh
python3 -m http.server 8000            # home:  http://localhost:8000
python3 -m http.server 8001 -d docs    # docs:  http://localhost:8001
```
