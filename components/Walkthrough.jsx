'use client';
import { useEffect, useRef, useState } from 'react';
import { useMotion } from '@/lib/motion';
import Screen, { SCREEN_W as W, SCREEN_H as H } from './Screens';

/* r = the area a note is about, in capture pixels: [x, y, width, height] */
const TOUR = [
  { id: 'domain-studio', tab: 'Publish knowledge', screen: 'Domain Studio',
    alt: 'Domain Studio screen: a form to upload a source document for review, a table of published finance documents and a search over published evidence.',
    beats: [
      { r: [191, 327, 1000, 122], title: 'Upload for review', text: 'A source document goes in for review. Uploading does not publish or activate knowledge.' },
      { r: [191, 462, 1140, 390], title: 'Published, scoped and versioned', text: 'Each document shows its scope, status and version before applications can retrieve it.' },
      { r: [191, 889, 870, 112], title: 'Search published evidence', text: 'Preview what an application could retrieve within an authorized scope.' },
    ] },
  { id: 'tools-library', tab: 'Reuse tools', screen: 'Tools Library',
    alt: 'Tools Library screen listing platform tools such as database, file, search and REST tools, and finance connectors marked not configured.',
    beats: [
      { r: [184, 26, 1703, 467], title: 'Shared platform tools', text: 'Read-only database queries, guarded REST calls, file and search tools, ready for applications to reuse.' },
      { r: [184, 533, 561, 232], title: 'Listed is not connected', text: 'ERP connectors appear as “Not configured”. Each needs an application adapter, authentication and validation.' },
    ] },
  { id: 'dashboard', tab: 'Inspect runs', screen: 'Admin Dashboard',
    alt: 'Admin Dashboard screen with use case, workflow run, cost and token totals, a monthly chart and a list of recent workflow runs.',
    beats: [
      { r: [197, 46, 700, 128], title: 'One operational view', text: 'Use cases, runs, tokens and estimated cost. A completed run shows the workflow ran, not that its answer was correct.' },
      { r: [197, 549, 1100, 320], title: 'Every run, with its identifier', text: 'Recent runs show status, use case, workflow, start time, cost and tokens.' },
    ] },
  { id: 'analytics', tab: 'Track usage', screen: 'Analytics',
    alt: 'Analytics screen showing model cost and routing, content safety counters and token usage by use case.',
    beats: [
      { r: [186, 536, 1042, 184], title: 'Models and routing', text: 'Calls, fallbacks, tokens and cost by model. Cost is labeled by source; here it is estimated, not invoiced.' },
      { r: [186, 721, 1100, 207], title: 'Usage by application', text: 'Input, output and cached tokens for each use case and environment, where reported.' },
    ] },
  { id: 'platform-health', tab: 'Check health', screen: 'Platform Health',
    alt: 'Platform Health screen with counts of healthy, degraded and unreachable APIs and the latest readiness result for each application.',
    beats: [
      { r: [185, 51, 1275, 153], title: 'Readiness at a glance', text: 'Healthy, degraded, unreachable and unknown APIs, counted from the latest checks.' },
      { r: [185, 281, 1000, 435], title: 'Problems stay visible', text: 'Status, latency and heartbeat for each application, including the ones that cannot be reached.' },
    ] },
];
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export default function Walkthrough() {
  const [at, setAt] = useState([0, 0]); // [screen, beat]; opens zoomed so text is readable, beat -1 is the whole screen
  const [playing, setPlaying] = useState(false);
  const full = useRef(null);
  const frame = useRef(null);
  const big = useRef(null);
  const [box, setBox] = useState([1100, 1100 * H / W]);
  const [bigW, setBigW] = useState(0);
  /* a redrawn screen is thousands of elements: build it only when it is about to be seen */
  const [near, setNear] = useState(false);
  const [isFull, setFull] = useState(false);
  const motion = useMotion();
  const [si, bi] = at;
  const shot = TOUR[si];
  const beat = shot.beats[bi];
  const run = playing && motion;

  const next = () => setAt(([s, b]) => (b + 1 < TOUR[s].beats.length ? [s, b + 1] : [(s + 1) % TOUR.length, -1]));
  const prev = () => setAt(([s, b]) => (b >= 0 ? [s, b - 1] : [(s + TOUR.length - 1) % TOUR.length, -1]));

  useEffect(() => {
    if (!run) return;
    const t = setTimeout(next, bi < 0 ? 1800 : 3800);
    return () => clearTimeout(t);
  }, [run, si, bi]);

  useEffect(() => {
    const ro = new ResizeObserver(entries => entries.forEach(({ target, contentRect: c }) => {
      if (target === frame.current) setBox([c.width, c.height]);
      else if (c.width) setBigW(c.width);
    }));
    ro.observe(frame.current); ro.observe(big.current);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '600px 0px' });
    io.observe(frame.current);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);

  /* k fills the frame; z zooms to the note's area; on a square phone frame the screen pans sideways */
  const [fw, fh] = box;
  const k = Math.max(fw / W, fh / H);
  const r = beat?.r;
  const z = r ? clamp(Math.min(fw * .9 / (r[2] * k), fh * .8 / (r[3] * k)), 1, 2.6) : 1;
  const cx = r ? r[0] + r[2] / 2 : W / 2, cy = r ? r[1] + r[3] / 2 : H / 2;
  const tx = clamp(fw / 2 - cx * k * z, fw - W * k * z, 0);
  const ty = clamp(fh / 2 - cy * k * z, fh - H * k * z, 0);
  const openFull = () => { setPlaying(false); setFull(true); full.current.showModal(); };
  const user = fn => () => { setPlaying(false); fn(); };

  return (
    <div className="tour rv">
      <div className="tour-tabs" role="group" aria-label="Choose a screen">
        {TOUR.map((t, i) => (
          <button type="button" key={t.id} aria-pressed={i === si} onClick={user(() => setAt([i, 0]))}><b>{t.tab}</b><small>{t.screen}</small></button>
        ))}
      </div>
      <div className="viewer">
        <div className="frame-bar"><span className="tag green">Real screen<i>, redrawn</i></span><span>{shot.screen} · demo figures</span>
          <button type="button" onClick={openFull}>View full screen</button>
        </div>
        <div className="frame" ref={frame} role="group" aria-label={shot.alt}>
          <div className="pan" key={shot.id} style={{ width: W * k, height: H * k, transform: `translate(${tx}px, ${ty}px) scale(${z})` }}>
            {near && <Screen id={shot.id} k={k} />}
            {r && <span className="spot" key={bi} style={{ left: r[0] * k, top: r[1] * k, width: r[2] * k, height: r[3] * k, outlineWidth: 3 / z, outlineOffset: 3 / z }} />}
            {shot.beats.map((b, i) => (
              <button type="button" key={b.title} className="pin" aria-label={`Note ${i + 1}: ${b.title}`} aria-pressed={i === bi}
                style={{ left: (b.r[0] + b.r[2]) * k, top: b.r[1] * k, scale: 1 / z }} onClick={user(() => setAt([si, i === bi ? -1 : i]))}>{i + 1}</button>
            ))}
          </div>
        </div>
        <div className="caption">
          <button type="button" className="play" disabled={!motion} aria-label={run ? 'Pause tour' : 'Play tour'} onClick={() => setPlaying(!run)}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d={run ? 'M4 3h3v12H4zM11 3h3v12h-3z' : 'M5 3l10 6-10 6z'} /></svg>
          </button>
          <p aria-live={run ? 'off' : 'polite'} key={`${si}-${bi}`}>
            <b>{beat ? `${bi + 1}. ${beat.title}` : shot.screen}</b>
            {beat ? beat.text : 'Play the tour, or select a numbered marker on the screen.'}
          </p>
          <div className="arrows">
            <button type="button" aria-label="Previous note" onClick={user(prev)}>‹</button>
            <button type="button" aria-label="Next note" onClick={user(next)}>›</button>
          </div>
        </div>
      </div>
      <p className="foot-note">Screens redrawn from an AvantiQ development environment so they stay sharp, with internal file names and identifiers replaced. These are demo figures, not verified customer results, and costs shown are estimates.</p>
      <dialog ref={full} className="full-shot" aria-label={`${shot.screen}, full screen`} onClose={() => setFull(false)} onClick={e => { if (e.target === full.current) full.current.close(); }}>
        <button type="button" className="x" aria-label="Close" onClick={() => full.current.close()}>×</button>
        <ol className="full-notes">{shot.beats.map(b => <li key={b.title}><b>{b.title}.</b> {b.text}</li>)}</ol>
        <div ref={big}>
          <div role="img" aria-label={shot.alt}>{isFull && <Screen id={shot.id} k={Math.max(bigW, 900) / W} />}</div>
        </div>
      </dialog>
    </div>
  );
}
