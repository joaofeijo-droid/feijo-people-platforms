import { useState, type CSSProperties } from "react";
import { sheetToSystem as copy } from "@/components/portfolio/data";

const grid =
  "grid grid-cols-[1.5fr_1fr_1fr] sm:grid-cols-[1.6fr_1fr_1fr_.9fr] [&>*:nth-child(4)]:hidden sm:[&>*:nth-child(4)]:block";
const row = "h-14 sm:h-[4.5rem]";

/** As mesmas vagas em planilha (esquerda) e em sistema (direita). O controle nativo cobre o painel, então teclado e toque funcionam. */
export function SheetToSystem() {
  const [cut, setCut] = useState<number | null>(null);
  return (
    <div>
      <div
        className="compare relative select-none overflow-hidden rounded-lg text-ink"
        data-touched={cut !== null}
        style={cut === null ? undefined : ({ "--cut": `${cut}%` } as CSSProperties)}
      >
        <div
          aria-hidden
          className="bg-white font-[Calibri,Carlito,Arial,sans-serif] text-[13px] sm:text-[15px]"
        >
          <div className="flex h-12 items-center bg-[#e6e6e6] px-3 text-[#333]">{copy.file}</div>
          <div className={`${grid} h-9 bg-[#f3f3f3] text-[#444]`}>
            {copy.columns.map((c) => (
              <span key={c} className="truncate border-b border-r border-[#c8c8c8] px-2 leading-9">
                {c.toLowerCase()}
              </span>
            ))}
          </div>
          {copy.rows.map((r, i) => (
            <div key={i} className={`${grid} ${row}`}>
              {r.sheet.map((c, n) => (
                <span
                  key={n}
                  className={`truncate border-b border-r border-[#d4d4d4] px-2 leading-[3.5rem] sm:leading-[4.5rem] ${
                    c.startsWith("#")
                      ? "bg-[#ffd9d9] text-[#b00020]"
                      : c.includes("?") || c.includes("!")
                        ? "bg-[#fff3a6]"
                        : ""
                  }`}
                >
                  {c}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div
          aria-hidden
          className="compare-system absolute inset-0 bg-ink text-[13px] font-medium text-white sm:text-[15px]"
        >
          <div className="flex h-12 items-center justify-end px-4 font-bold">{copy.system}</div>
          <div className={`${grid} h-9 text-white/70`}>
            {copy.columns.map((c) => (
              <span key={c} className="truncate px-3 leading-9">
                {c}
              </span>
            ))}
          </div>
          {copy.rows.map((r, i) => {
            const [job, stage, due, owner] = r.system;
            const late = r.pace === 1;
            return (
              <div key={i} className={`${grid} ${row} items-center border-t border-white/15`}>
                <span className="truncate px-3 font-bold">{job}</span>
                <span className="truncate px-3">{stage}</span>
                <span className="px-3">
                  <span className={`block truncate ${late ? "text-pink" : ""}`}>{due}</span>
                  <span className="mt-1.5 block h-1 rounded-full bg-white/20">
                    <span
                      className={`block h-full rounded-full ${late ? "bg-pink" : "bg-lime"}`}
                      style={{ width: `${r.pace * 100}%` }}
                    />
                  </span>
                </span>
                <span className="truncate px-3">{owner}</span>
              </div>
            );
          })}
        </div>

        <div
          aria-hidden
          className="compare-handle pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-lime"
        >
          <span className="absolute left-1/2 top-1/2 flex h-11 w-9 -translate-x-1/2 -translate-y-1/2 -rotate-6 items-center justify-center gap-1 bg-lime">
            <i className="h-4 w-0.5 bg-ink" />
            <i className="h-4 w-0.5 bg-ink" />
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={cut ?? 50}
          onChange={(e) => setCut(Number(e.target.value))}
          aria-label={copy.sliderLabel}
          aria-valuetext={`${cut ?? 50}% planilha, ${100 - (cut ?? 50)}% sistema`}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-3 text-sm text-white">{copy.hint}</p>
    </div>
  );
}
