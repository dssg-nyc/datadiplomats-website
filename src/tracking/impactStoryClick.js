const DESTINATIONS = new Set(['form', 'appointment']);

// These outbound clicks express interest. Neither destination reports a completed lead to us.
export function recordImpactStoryClick({ slug, destination, consent, tag, measurementId }) {
  if (consent?.analytics !== true || typeof tag !== 'function' || !measurementId) return false;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug ?? '') || !DESTINATIONS.has(destination)) return false;

  tag('event', 'impact_story_cta_click', {
    send_to: measurementId,
    story_slug: slug,
    cta_destination: destination,
  });
  return true;
}
