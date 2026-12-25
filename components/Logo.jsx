import paths from '@/lib/logo-paths.json';

/* Paths come from the master logo file (AvantiQ_logo.pdf). Never retype or redraw. */
export default function Logo({ className = 'logo', label = 'AvantiQ' }) {
  return (
    <span className={className}>
      <svg viewBox="0 0 1608 390" role="img" aria-label={label}>
        {paths.map((p, i) => <path key={i} d={p.d} fill={p.f} fillRule={p.r || undefined} />)}
      </svg>
    </span>
  );
}
