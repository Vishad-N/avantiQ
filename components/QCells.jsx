import cells from '@/lib/q-cells.json';

/* the gold Q assembling from cells */
export default function QCells({ className }) {
  return (
    <svg className={className} viewBox="-4 -4 312 356" aria-hidden="true">
      {cells.map((c, i) => (
        <rect key={i} className={c.c} x={c.x} y={c.y} width={c.w} height={c.w} rx={c.r}
          style={{ '--dx': c.dx, '--dy': c.dy, animationDelay: c.dl, transformOrigin: c.o }} />
      ))}
    </svg>
  );
}
