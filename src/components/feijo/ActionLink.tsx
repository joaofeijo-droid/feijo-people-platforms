import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "ghost";
const base = (v: Variant, className?: string) =>
  cn("fx-btn", v === "solid" ? "fx-btn--solid" : "fx-btn--ghost", className);

/** Botão de ação do design system FEIJÓ®: renderiza <a> quando recebe href, senão <button>. */
export function ActionLink(
  props: { variant?: Variant; children: ReactNode } & (
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  ),
) {
  const { variant = "solid", className, children, ...rest } = props;
  if ("href" in rest && rest.href !== undefined) {
    return (
      <a
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
        className={base(variant, className)}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      className={base(variant, className)}
    >
      {children}
    </button>
  );
}
