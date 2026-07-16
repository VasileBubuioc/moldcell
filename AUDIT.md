# Website Audit

---

## 1. Responsive Design

**Observation**  
Lack of responsiveness on small devices.

**Why it matters**

- Mobile phones are now the primary source of web traffic — the chance of the site being opened on a small screen is high.
- Poor mobile layout leads to a bad user experience and drives potential customers away.
- SEO suffers too: Google uses **mobile-first indexing**, meaning the mobile version of a site is the primary basis for indexing.

**Suggested fix**  
Implement responsive design for the main page. Based on the amount of content, this should not take long.

> **Example:** The _Services_ block can be fixed with flexbox so items stack in a column.

---

## 2. UX

**Observation**  
Small text and buttons, too much content squeezed onto the X axis, and no placeholder or skeleton for slow-loading images.

**Why it matters**

- Users with poor eyesight struggle to read service descriptions.
- Small buttons cause misclicks that send users to the wrong page or section.
- Large images occupy a lot of space and appear as blank white areas on slow connections.

**Suggested fix**  
Addressed by the same responsive design work described above.

---

## 3. Accessibility

**Observation**  
Lack of HTML5 semantic elements — the markup relies mostly on `<div>`.

**Why it matters**

- Screen readers and assistive technologies depend on semantic tags to interpret page structure, letting users with disabilities navigate effectively.
- Improves SEO, since crawlers use semantic markup to determine content hierarchy and importance.

**Suggested fix**  
Replace generic `<div>` elements with proper semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).

---

## 4. Performance

**Observation**  
Lighthouse performance scores: **~50 on mobile**, **~75 on desktop**.

**Why it matters**  
Not every customer has a fast network or capable hardware — this results in long page load times.

**Suggested fix**  
Images are one of the most common causes of poor performance:

1. Convert images from `.jpg` to `.webp` (more web-friendly format).
2. Implement resolution switching (`srcset` / `<picture>`) to serve appropriately sized images per device.

---

## 5. Security

**Observation**  
Console logs on `/rom/private` reveal insecure HTTP usage, an exposed API key, and outdated dependencies.

**Why it matters**

- **Mixed content** — the page requests `http://rogde.adocean.pl/.../gemius.js` over plain HTTP. The browser blocks it, but any network attacker could substitute arbitrary JS with full DOM access on an authenticated page.
- **Exposed Google Maps API key** (`AIzaSyD4D1...`) — only safe if referrer restrictions and API scoping are set; otherwise anyone can use it against your billing.
- **Outdated jQuery** (below v1.9.1) — carries known XSS vectors in `.html()` / `.append()` sinks.
- **Outdated Klaro consent config** (`apps` → `services`) — stale consent logic can fail open and load trackers before consent.

**Suggested fix**  
Serve all third-party scripts over HTTPS or remove them, restrict the Maps key in Google Cloud Console, upgrade jQuery to `>= 3.5.0`, and migrate the Klaro config to the current schema.
