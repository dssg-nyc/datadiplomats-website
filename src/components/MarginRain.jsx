import { useEffect, useRef } from 'react';

// Falling code in the empty space left and right of the content column, ported
// from nyc-dssg.org with inks that read on a light page. The canvas only ever
// paints outside that column, so it never covers text. Narrow screens have no
// margin and get no rain.
const GLYPHS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉ0123456789';
const CELL = 16;
const CONTENT = 1232;
const GAP = 3;
const INKS = ['#d9621a', '#2a68b8'];

const glyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

function MarginRain() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;
    let drops = [];
    let width = 0;
    let height = 0;

    const draw = (now) => {
      const elapsed = Math.min((now - last) / 1000, 0.1);
      last = now;
      ctx.clearRect(0, 0, width, height);
      ctx.font = '15px ui-monospace, Menlo, monospace';
      for (const drop of drops) {
        drop.y += drop.speed * elapsed;
        if (drop.y - drop.length * CELL > height) drop.y = -Math.random() * 120;
        if (Math.random() < 0.05) drop.chars[(Math.random() * drop.length) | 0] = glyph();
        ctx.fillStyle = drop.ink;
        for (let j = 0; j < drop.length; j += 1) {
          ctx.globalAlpha = 0.55 * (1 - (j / drop.length) * 0.85);
          ctx.fillText(drop.chars[j], drop.x, drop.y - j * CELL);
        }
      }
      // Stop at the hero horizon so the grid keeps its depth.
      const horizon = document.querySelector('.neon-horizon')?.getBoundingClientRect();
      if (horizon) ctx.clearRect(0, horizon.top, width, horizon.height);
      frame = requestAnimationFrame(draw);
    };

    const setup = () => {
      cancelAnimationFrame(frame);
      width = document.documentElement.clientWidth;
      height = window.innerHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);

      const margin = (width - CONTENT) / 2;
      const columns = [];
      if (!reduced.matches) {
        for (let x = GAP; x + CELL <= margin; x += CELL) columns.push(x);
        for (let x = width - GAP - CELL; x >= width - margin; x -= CELL) columns.push(x);
      }
      const streams = Math.max(1, Math.round(height / 380));
      const span = height / streams;
      drops = columns.flatMap((x, column) => Array.from({ length: streams }, (_, i) => ({
        x,
        y: i * span + Math.random() * span,
        speed: 40 + Math.random() * 60,
        length: 10 + ((Math.random() * 12) | 0),
        ink: INKS[column % INKS.length],
        chars: Array.from({ length: 24 }, glyph),
      })));
      if (drops.length) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    setup();
    window.addEventListener('resize', setup);
    reduced.addEventListener('change', setup);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', setup);
      reduced.removeEventListener('change', setup);
    };
  }, []);

  return <canvas ref={ref} className="margin-rain" aria-hidden="true" />;
}

export default MarginRain;
