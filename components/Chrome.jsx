'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { DemoButton } from './Demo';
import { setPaused, useMotion } from '@/lib/motion';

const LINKS = [
  ['/#platform', 'Platform'], ['/solutions', 'Solutions'], ['/#why-avantiq', 'Why AvantiQ?'], ['/#agents', 'How It Works'],
  ['/trust', 'Trust and Governance'], ['/technology', 'Technology'], ['/about', 'About'],
];

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const esc = e => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, []);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 20);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return (
    <header className={'nav' + (scrolled ? ' scrolled' : '')}>
      <nav className="nav-in" aria-label="Main">
        <Link className="logo-link" href="/" aria-label="AvantiQ home"><Logo /></Link>
        <ul className={'links' + (open ? ' open' : '')} id="links">
          {LINKS.map(([href, label]) => (
            <li key={href}><Link href={href} aria-current={path.replace(/(.)\/$/, '$1') === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link></li>
          ))}
        </ul>
        <DemoButton />
        <button type="button" className="burger" aria-expanded={open} aria-controls="links" aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </nav>
    </header>
  );
}

/* page-wide behaviour: scroll reveal, shape parallax, motion switch */
export function Effects() {
  const path = usePathname();
  const motion = useMotion();

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.dataset.in = ''; io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv:not([data-in])').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    const shapes = [...document.querySelectorAll('.sh')];
    let ticking = 0;
    const update = () => {
      ticking = 0;
      if (!motion) return;
      for (const el of shapes) {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) el.style.translate = `0 ${((r.top + r.height/2 - innerHeight/2) * el.dataset.k).toFixed(1)}px`;
      }
    };
    const on = () => { ticking ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', on, { passive: true });
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(ticking); };
  }, [path, motion]);

  /* phone swipe rows with nothing focusable inside must still be reachable by keyboard */
  useEffect(() => {
    if (!matchMedia('(max-width:640px)').matches) return;
    document.querySelectorAll('main ul, main ol, .deck, .ctl').forEach(el => {
      if (el.scrollWidth > el.clientWidth && getComputedStyle(el).overflowX === 'auto' && !el.querySelector('a,button,input,[tabindex]')) el.tabIndex = 0;
    });
  }, [path]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      {mounted && (
        <button type="button" className="motion-toggle" onClick={() => setPaused(motion)} aria-label={motion ? 'Pause motion' : 'Resume motion'} title={motion ? 'Pause motion' : 'Resume motion'}>
          <svg width="16" height="16" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d={motion ? 'M4 3h3v12H4zM11 3h3v12h-3z' : 'M5 3l10 6-10 6z'} /></svg>
        </button>
      )}
    </>
  );
}
