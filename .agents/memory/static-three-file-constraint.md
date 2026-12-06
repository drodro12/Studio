---
name: Static three-file constraint
description: Hard architecture rule for this site — plain static files only, no backend/build/deps; how contact, i18n and legal are handled within it.
---

Keep the site as plain `index.html` + `style.css` + `script.js`, served by `npx serve . -p 5000 -s`. No React/Vite/Node backend/database/build step/package dependencies, no contact form. Extra files only with the user's approval (approved so far: `robots.txt`, `sitemap.xml`).

**Why:** the user said the site previously only worked with exactly these three files; runtime compatibility beats new features.

**How to apply:**
- Contact is email + WhatsApp links only, configured in the `CONTACT` block at the top of `script.js`; buttons stay hidden until valid values exist. Never invent contact details.
- Spanish (Spain) is the primary language, written in the HTML; English lives in the `EN` dictionary in `script.js`.
- CSP is set by a meta tag with `style-src 'self'` — never add inline `style="..."` attributes or injected `<style>` tags; set styles via `element.style` or CSS classes.
- Never fabricate clients, metrics, testimonials or legal data. Portfolio items are labelled as concept projects. Legal panels keep `[Pendiente]` markers until the user supplies real data.
- Studio name is "Studio." (user-confirmed). Visual direction: "Mediterranean editorial" (limestone/ink/terracotta, no gradients/glows/glass).
