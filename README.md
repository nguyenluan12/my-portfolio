# Louis — Nguyen Huu Tan Portfolio

Bilingual personal portfolio for **Louis (Nguyen Huu Tan)**, positioned as an **IT / Full-stack Developer** focused on internal systems, RESTful APIs, databases, admin platforms, RBAC, workflow automation, and third-party integration.

## Highlights

- English / Vietnamese language switcher
- Dark / light mode
- Responsive layout
- Company case studies with modal details
- No real company screenshots or sensitive data
- Downloadable CV asset
- GitHub Pages compatible static site

## Main Sections

- Hero
- About
- Experience
- Featured Case Studies
- Technical Skills
- Education & Languages
- Contact

## Case Study Privacy

Company project source code and sensitive business data are private due to confidentiality. Case studies describe responsibilities, technologies, technical contributions, and abstract system flows without exposing internal information.

## Local Preview

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser.

## Smoke Test

```bash
python3 tests/smoke_portfolio.py
```

## Deployment

This repository can be deployed with GitHub Pages. The existing `.github/workflows/deploy.yml` workflow can continue to publish the static files.
