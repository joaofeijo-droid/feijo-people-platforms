import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const variants = {
  lime: "bg-lime text-ink hover:bg-white",
  cobalt: "bg-primary text-white hover:bg-ink",
  ink: "bg-ink text-white hover:bg-primary",
  outline: "border-2 border-current hover:bg-white hover:text-ink hover:border-white",
};

/** Link de ação. Links http abrem em nova aba. */
export function ActionLink({
  variant = "cobalt",
  className,
  ...props
}: { variant?: keyof typeof variants; href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const external = props.href.startsWith("http");
  return (
    <a
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-md px-6 text-base font-bold transition-colors",
        variants[variant],
        className,
      )}
    />
  );
}
