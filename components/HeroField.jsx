'use client';
import { useEffect, useRef } from 'react';
import { useMotion } from '@/lib/motion';

/* cells that gather into a ring around the pointer */
export default function HeroField() {
  const ref = useRef(null);
  const motion = useMotion();
  useEffect(() => {
    if (matchMedia('(max-width:640px)').matches) return; // hidden on phones
    const cv = ref.current, hero = cv.parentElement, ctx = cv.getContext('2d');
    let W = 0, H = 0, dots = [], px = 0, py = 0, ox = 0, oy = 0, near = false, seen = true, raf = 0;
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.round(Math.min(420, W * H / 2600));
      dots = Array.from({ length: n }, (_, i) => {
        const x = Math.random() * W, y = Math.random() * H;
        return { x, y, hx: x, hy: y, s: 2.5 + Math.random() * 4.5, a: Math.random() * 6.283, band: (Math.random() - .5) * 90, v: .5 + Math.random(), c: i % 6 === 0 ? '#FFCB05' : '#28574F', o: .14 + Math.random() * .3 };
      });
      ox = W * .76; oy = H * .5;
    };
    const frame = t => {
      ctx.clearRect(0, 0, W, H);
      const T = t / 1000;
      const tx = near ? px : W * (W > 980 ? .75 : .5) + Math.cos(T * .25) * 50;
      const ty = near ? py : H * (W > 980 ? .5 : .72) + Math.sin(T * .33) * 40;
      ox += (tx - ox) * .05; oy += (ty - oy) * .05;
      const R = Math.min(W * .34, H * .44, 330);
      dots.forEach((p, i) => {
        const ring = i % 5 < 3, ang = p.a + T * .06 * p.v;
        const gx = ring ? ox + Math.cos(ang) * (R + p.band) : p.hx + Math.sin(T * .4 * p.v + p.a) * 14;
        const gy = ring ? oy + Math.sin(ang) * (R + p.band) : p.hy + Math.cos(T * .3 * p.v + p.a) * 14;
        const k = motion ? .035 : 1;
        p.x += (gx - p.x) * k; p.y += (gy - p.y) * k;
        ctx.globalAlpha = p.o * (ring ? 1.5 : .7); ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.roundRect(p.x, p.y, p.s, p.s, p.s * .32); ctx.fill();
      });
    };
    const loop = t => { frame(t); raf = seen ? requestAnimationFrame(loop) : 0; };
    const run = () => { if (motion) { if (!raf && seen) raf = requestAnimationFrame(loop); } else frame(0); };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) run(); });
    let lastW = 0;
    const ro = new ResizeObserver(() => { if (hero.clientWidth !== lastW) { lastW = hero.clientWidth; size(); run(); } });
    const move = e => { const r = hero.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; near = true; };
    const leave = () => { near = false; };
    io.observe(hero); ro.observe(hero);
    hero.addEventListener('pointermove', move); hero.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(raf); raf = 0; io.disconnect(); ro.disconnect(); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave); };
  }, [motion]);
  return <canvas ref={ref} id="field" aria-hidden="true" />;
}
