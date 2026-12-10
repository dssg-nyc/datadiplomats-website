# Maintaining Impact Stories

Add article metadata and content blocks to `src/data/impactnarratives.json`. Each story needs a stable lowercase slug. The index, article template, related links, and the build-generated sitemap use the same list. Paragraphs, headings, quotes, lists, and local figures are supported. Store images under `public/images/impact/` and give meaningful images alt text. Avoid private links, personal client details, and undocumented results. Keep prototype observations distinct from outcomes in a pilot or in production.

Run `npm run build && node --test`. The build emits one HTML file per article with the full text, its own title and canonical URL, Article and BreadcrumbList markup, and entries in `dist/sitemap.xml`. Use the existing GitHub Pages deployment through `main`; a draft PR does not deploy the site.

## Measurement

Every article links to the existing nonprofit inquiry form and appointment schedule. With analytics consent, `impact_story_cta_click` goes to the configured GA4 property with `story_slug` and `cta_destination` (`form` or `appointment`). Without analytics consent there is no event. The nonprofit form does not send the site's existing Google Ads Apply conversion. No form fields, submission data, booking details, or reader-entered information are passed into the custom event.

After deployment, verify the event in GA4 DebugView or Realtime using analytics consent. Check both destinations. To break reporting down by story and CTA, use event-scoped custom dimensions. If clicks are needed in Google Ads, link the correct GA4 property and Ads account, import the event and leave it secondary (observation only) unless explicitly approved for bidding. Clicks are not completed leads. True conversion measurement needs an approved completion path (for example, an on-site thank-you page after a successful form submission, or an authorized offline import).
