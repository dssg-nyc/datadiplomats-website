import { useEffect } from 'react';
import './useScrollReveal.css';

// The nyc-dssg.org scroll reveal at half its speed: each section rises and
// fades in as it enters the screen. Sections already on screen are left alone,
// so nothing flashes on load, and nothing is hidden unless this code is running
// to show it again.
const DURATION_MS = 900; // nyc-dssg.org uses 450ms. Keep in step with the CSS.

const TARGETS = [
  '.home-page > section:not(.home-hero)',
  '.home-page > .donate-banner',
  '.volunteer-page > section:not(.vform-wrap)',
  '.dd-page > section',
  '.workshops-page > section',
  '.research-page > section',
  '.partner-page > section',
  '.give-page > section',
  '.portfolio-page > section',
  '.legal-page > section',
  '.impact-page > section',
  '.impact-article > article',
  '.weekend-front',
  '.weekend-directory',
  '.modern-footer',
].join(',');

export default function useScrollReveal(pathname) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timers = [];
    const show = (element) => {
      element.classList.add('reveal-in');
      // Drop both classes afterwards so no transform is left on the section.
      timers.push(window.setTimeout(() => element.classList.remove('reveal', 'reveal-in'), DURATION_MS + 150));
    };
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          observer.unobserve(target);
          show(target);
        }
      }
    }, { rootMargin: '0px 0px -40px 0px' });

    const hidden = [...document.querySelectorAll(TARGETS)]
      .filter((element) => !element.matches('.impact-carousel'))
      .filter((element) => element.getBoundingClientRect().top > window.innerHeight);
    hidden.forEach((element) => {
      element.classList.add('reveal');
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      hidden.forEach((element) => element.classList.remove('reveal', 'reveal-in'));
    };
  }, [pathname]);
}
