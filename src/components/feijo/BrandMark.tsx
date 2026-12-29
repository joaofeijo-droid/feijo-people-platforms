/** Monograma JF do kit JOTAfaz: duas peças lima inclinadas. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 252 208" aria-hidden className={className}>
      <path
        className="fill-lime"
        d="M10 44 L129 10 L144 64 L239 81 L215 194 L105 173 L114 129 L41 147 Z"
      />
      <path
        className="fill-ink"
        d="M151 90 L209 102 L206 117 L170 110 L167 120 L198 127 L195 142 L164 135 L159 157 L138 153 Z"
      />
      <path
        className="fill-ink"
        d="M86 45 L106 40 L116 77 C122 96 110 106 91 110 C71 116 57 110 52 90 L72 85 C74 94 80 96 89 93 C96 91 98 87 95 79 Z"
      />
    </svg>
  );
}
