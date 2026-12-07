---
name: Static three-file constraint
description: Hard architecture rule for this site — plain static files only, no backend/build/deps; how contact, i18n and legal are handled within it.
---

Keep the site as plain `index.html` + `style.css` + `script.js`, served by `npx serve . -p 5000 -s`. No React/Vite/Node backend/database/build step/package dependencies, no contact form. Approved extras: `robots.txt`, `sitemap.xml` and local concept photos. Concept booking forms may demonstrate interactions but must not send or claim real reservations.

**Why:** the user said the site previously only worked with exactly these three files; runtime compatibility beats new features.

**How to apply:**
- Contact is email + WhatsApp links only, configured in the `CONTACT` block at the top of `script.js`; buttons stay hidden until valid values exist. Never invent contact details.
- Spanish (Spain) is the primary language, written in the HTML; English lives in the `EN` dictionary in `script.js`.
- CSP is set by a meta tag with `style-src 'self'` — never add inline `style="..."` attributes or injected `<style>` tags; set styles via `element.style` or CSS classes.
- Never fabricate clients, metrics, testimonials or legal data. Portfolio items are labelled as concept projects. Legal panels keep `[Pendiente]` markers until the user supplies real data.
- Concept businesses are fictional and location-unspecified; do not invent addresses or geographic locations.
- Studio name is "Studio." (user-confirmed). Visual direction: "Mediterranean editorial" (limestone/ink/terracotta, no gradients/glows/glass).

**Why:** the user explicitly said not to assume concept businesses are based in Spain, Alicante or any particular geography.

**How to apply:** only add a business location if the user provides one; otherwise label it as unspecified in concept copy and demonstrations.

Studio. offers remote services without geographic restrictions. Present it as a one-person design and development practice, with clients working directly with the person doing both.

**Why:** the user explicitly removed all city- and region-based service limits and asked to distinguish the business from a large agency or intermediaries.

**How to apply:** keep both languages, metadata and legal drafts free of assumed service regions or jurisdictions. Preserve the existing visual identity and interactive concepts.

Concept websites must open as interactive overlays on the portfolio, preserving the underlying scroll position and state, with independent scrolling, a visible top-right close button and Escape dismissal.

**Why:** the user explicitly requested exploration without navigating away from the portfolio.

**How to apply:** retain the static-page architecture; desktop overlays should leave comfortable margins with the portfolio visible behind a subtly darkened, blurred backdrop.
