// Cartão perfurado com o canto cortado. Os furos formam um H.
const holes = [
  [22, 11],
  [70, 11],
  [22, 33],
  [38, 33],
  [54, 33],
  [70, 33],
  [22, 55],
  [70, 55],
];
const card = "M20 0H104V84H0V20Z";

export const markPath = card + holes.map(([x, y]) => `M${x} ${y}h13v19h-13Z`).join("");

/** Símbolo da Hollerix. A cor vem do texto; os furos deixam o fundo aparecer. */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 104 84" aria-hidden className={className}>
      <path fill="currentColor" fillRule="evenodd" d={markPath} />
    </svg>
  );
}
