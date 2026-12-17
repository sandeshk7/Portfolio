/** SK, cut like a seal stamp: S and K inside an eight-sided frame. */
export default function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <path d="M14 2h20l12 12v20L34 46H14L2 34V14z" className="fill-void stroke-death" strokeWidth="1.8" />
      <path d="M24 2v5M24 41v5M2 24h5M41 24h5" className="stroke-death" strokeWidth="1.8" />
      <path d="M22 13h-9l-3 3v5l11 5v5l-3 3H9" className="stroke-ghost" strokeWidth="3.2" />
      <path d="M27 11v25M39 12 27.500 24 39 36" className="stroke-ghost" strokeWidth="3.2" />
    </svg>
  );
}
