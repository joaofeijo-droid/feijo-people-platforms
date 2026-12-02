import { brand } from "@/components/portfolio/data";
import { cn } from "@/lib/utils";

/** Logotipo FEIJÓ®. O ® é parte do nome da marca: sobrescrito e em cobalto claro. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-start font-display text-[1.45rem] font-bold leading-none tracking-[-0.06em]",
        className,
      )}
    >
      {brand.name}
      <sup className="ml-[0.1em] mt-[0.05em] text-[0.45em] font-medium tracking-normal text-primary-soft">
        {brand.mark}
      </sup>
    </span>
  );
}
