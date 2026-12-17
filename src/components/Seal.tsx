const RING = [...'屍鬼封尽死神魂印闇影終始心眼霊界呪縛解禁契約刻命'];
const ZODIAC = [...'子丑寅卯辰巳午未申酉戌亥'];
// Eight trigrams: each is three bars, whole or broken.
const TRIGRAMS = ['111', '011', '101', '001', '000', '100', '010', '110'];

const spiral = Array.from({ length: 121 }, (_, i) => {
  const a = (i / 120) * Math.PI * 6, r = 3 + (i / 120) * 41;
  return `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
}).join('');
const star = (r: number, offset: number) =>
  'M' + [0, 1, 2, 3].map((i) => {
    const a = ((i * 90 + offset) * Math.PI) / 180;
    return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  }).join('L') + 'Z';

interface Props {
  className?: string;
  /** A character for the centre, in place of the spiral. */
  mark?: string;
  /** Circles round the trigrams in place of the two crossed squares. */
  round?: boolean;
}

/** The forbidden seal: two rings of script, eight trigrams and a spiral. */
export default function Seal({ className, mark, round }: Props) {
  return (
    <svg viewBox="-200 -200 400 400" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <circle r="197" />
      <circle r="190" strokeWidth="0.6" />
      <circle r="157" />
      <g className="animate-turn">
        <g fill="currentColor" stroke="none" fontFamily="var(--font-jp)" fontSize="21" textAnchor="middle">
          {RING.map((c, i) => <text key={i} transform={`rotate(${(i / RING.length) * 360}) translate(0 -166)`}>{c}</text>)}
        </g>
      </g>
      <g className="animate-turn-back">
        {round
          ? <><circle r="150" strokeWidth="0.8" /><circle r="110" strokeWidth="0.8" /></>
          : <><path d={star(150, 0)} strokeWidth="0.8" /><path d={star(150, 45)} strokeWidth="0.8" /></>}
        <g strokeWidth="4">
          {TRIGRAMS.map((bars, i) => (
            <g key={bars} transform={`rotate(${i * 45 + 22.5})`}>
              {[...bars].map((b, j) => <path key={j} d={b === '1' ? `M-15 ${-136 + j * 8}h30` : `M-15 ${-136 + j * 8}h12m6 0h12`} />)}
            </g>
          ))}
        </g>
      </g>
      <circle r="102" />
      <g className="animate-turn">
        <g fill="currentColor" stroke="none" fontFamily="var(--font-jp)" fontSize="15" textAnchor="middle">
          {ZODIAC.map((c, i) => <text key={c} transform={`rotate(${i * 30}) translate(0 -80)`}>{c}</text>)}
        </g>
      </g>
      <circle r="70" />
      {mark
        ? <text y="27" fill="currentColor" stroke="none" fontFamily="var(--font-jp)" fontSize="76" textAnchor="middle">{mark}</text>
        : <path d={spiral} strokeWidth="4" strokeLinecap="round" />}
    </svg>
  );
}
