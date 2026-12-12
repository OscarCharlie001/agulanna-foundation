# Agulanna Impact Foundation — website (integrated draft)

Static one-page site for **https://agulannafoundation.org/**. No build step and no dependencies: open `index.html` or host the folder anywhere (Vercel, Netlify, GitHub Pages).

## What it is built from
- **Base design (primary):** Obinna's Claude Code site (`agulanna2.html`). That means the purple / amber / cream palette, Playfair Display + Inter, the Logo 6 "A" monogram, a warm personal tone, the 5-language switcher (EN · IG · YO · HA · PCM), and every original section.
- **Added from the Grok Build site:** `info@agulannafoundation.org` used everywhere, forms that open a pre-filled email, the five-geopolitical-zones line, the NAFC founder intro, and canonical / Open Graph tags.
- **Images:** four editorial photos generated with ChatGPT/Codex (`assets/images/*.jpg`, 1400×933).

## Files
```
index.html          page markup (all translations live in data-en / data-ig / data-yo / data-ha / data-pcm)
css/styles.css      Claude Code styles + integrated polish (timeline, cards, donate card, motion)
js/main.js          language switcher, mailto forms, copy fallback, counters, reveals (no libraries)
favicon.svg         Logo 6 — stylised A monogram
assets/images/      hero-scholars, program-vocational, program-community, impact-graduation (.jpg)
```

## Common edits
- **Email:** search for `info@agulannafoundation.org` in `index.html`, and change `EMAIL` in `js/main.js`.
- **Bank transfer:** the donate card does not publish an account number. "Request Bank Details" opens a pre-filled email to `info@agulannafoundation.org`, and the selected amount is written into that email. Add official account details on the card only when the Foundation has an account to publish.
- **Paystack (when ready):** replace the Paystack note in the bank card with a payment button.
- **Text:** each translated element carries all five languages, so update each `data-*` attribute when you change wording.

## Notes
- The forms do not store anything. They open the visitor's email app with the message filled in, and show a copy option if no mail app opens.
- Motion respects `prefers-reduced-motion`.
