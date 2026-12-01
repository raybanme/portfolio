# Subrat Ojha — portfolio

**Status: D3 — Soft Systems selected and built.** The site is ready for review.

## The site

Open **[`index.html`](index.html)** in a browser.

```bash
python3 -m http.server 4173
# then open http://localhost:4173/index.html
```

D3 **Soft Systems** is the selected direction: cool white paper, Outfit display type, rose accent, pastel cards. Pages:

- `index.html` — home
- `work.html` — case-study index and archive
- `danni.html`, `shipcommerce.html`, `resumexpert.html` — case studies
- `about.html` — story, experience, skills, community
- `resume.html` — print-friendly résumé + PDF download
- `404.html` — on-brand not-found page

The three mockups remain at [`minimal-3.html`](minimal-3.html) for reference. The rejected A/B/C set remains at `mockups.html`.

## Research

[`DESIGN.md`](DESIGN.md) contains:

- Screenshots and analysis of 10 real developer portfolios — layout, type, colour, spacing, what works, and what to avoid.
- The current three directions and the trade-offs.
- Verified content inventory and open questions for the final build.

Reference captures live in [`research/screenshots/`](research/screenshots/). Mockup captures live in [`research/minimal-3/`](research/minimal-3/).

## Files

```
index.html + pages              the built D3 site
DESIGN.md                       research + selected direction + final tokens
assets/css/site.css             final site styles
assets/js/site.js               clock, year, print action
minimal-3.html                  the three-mockup review page (archive)
assets/css/minimal-options.css  mockup styles
assets/js/minimal-options.js    mockup interactions
assets/fonts/                   self-hosted Fraunces, Instrument Serif, Outfit, Inter, JetBrains Mono
assets/Subrat_Ojha_Resume.pdf
research/                       reference and mockup screenshots
```

## Next step

Review the built pages and send copy or visual notes. Deployment target is still open (GitHub Pages, Netlify, or Vercel).
