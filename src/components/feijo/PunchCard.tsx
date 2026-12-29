import { studio } from "@/components/portfolio/data";

/** Linhas do cartão, de cima para baixo: zonas 12, 11 e 0, depois os dígitos 1 a 9. */
const ROWS = [12, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** Furos de uma letra no código Hollerith: A–I usa a zona 12, J–R a 11 e S–Z a 0. */
export function punches(letter: string): [number, number] {
  const n = letter.toUpperCase().charCodeAt(0) - 65;
  if (n < 9) return [12, n + 1];
  if (n < 18) return [11, n - 8];
  return [0, n - 16];
}

/** O nome do estúdio perfurado como em um cartão de verdade. */
export function PunchCard() {
  const letters = [...studio.name.toUpperCase()];
  return (
    <figure>
      <div
        role="img"
        aria-label={studio.cardAlt}
        className="flex justify-between bg-ink px-[8%] py-[7%] text-lime [clip-path:polygon(9%_0,100%_0,100%_100%,0_100%,0_16%)]"
      >
        {letters.map((l, i) => {
          const on = punches(l);
          return (
            <div key={i} className="grid w-[8%] justify-items-center gap-1.5">
              <span className="mb-1 text-lg font-extrabold leading-none sm:text-2xl">{l}</span>
              {ROWS.map((r) => (
                <span
                  key={r}
                  className={`h-3.5 w-2 sm:h-4 sm:w-2.5 ${on.includes(r) ? "bg-lime" : "bg-white/15"}`}
                />
              ))}
            </div>
          );
        })}
      </div>
      <figcaption className="mt-3 text-sm font-medium">{studio.cardCaption}</figcaption>
    </figure>
  );
}
