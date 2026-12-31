import { useEffect, useRef } from 'react';

// The nyc-dssg.org hero sun: opaque stripes, with the Vitruvian figure etched
// into those bars as the visitor scrolls, and one washed light band passing
// over them. nyc-dssg.org drives this with CSS scroll timelines, which older
// iPhones ignore, so here the scroll position sets the CSS variables.
const PHONE = '(max-width: 760px)';
const STILL = '(prefers-reduced-motion: reduce)';
const clamp = (value) => Math.min(1, Math.max(0, value));
const ease = (t) => t * t * (3 - 2 * t);

export default function NeonSun() {
  const ref = useRef(null);

  useEffect(() => {
    const hero = ref.current?.closest('section');
    if (!hero) return undefined;
    const still = window.matchMedia(STILL);
    const phone = window.matchMedia(PHONE);
    let frame = 0;

    const apply = () => {
      frame = 0;
      if (still.matches) {
        ['--etch', '--ripple', '--grid', '--sink'].forEach((name) => hero.style.removeProperty(name));
        return;
      }
      const y = window.scrollY;
      // A little longer than on nyc-dssg.org (8-91px), so the figure fades in slowly.
      const [start, end] = phone.matches ? [15, 280] : [8, 150];
      hero.style.setProperty('--etch', ease(clamp((y - start) / (end - start))).toFixed(3));
      hero.style.setProperty('--ripple', clamp((y - 10) / (end + 60)).toFixed(3));
      // The sunset: the sun slides down behind the horizon as the page moves.
      hero.style.setProperty('--sink', clamp(y / 420).toFixed(3));
      hero.style.setProperty('--grid', clamp(y / 360).toFixed(3));
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(apply); };

    apply();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    still.addEventListener('change', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      still.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <div className="home-sun" ref={ref} aria-hidden="true">
      <div className="home-sun-disc">
        <span className="home-sun-ripple" />
        <span className="home-sun-etch" />
      </div>
    </div>
  );
}
