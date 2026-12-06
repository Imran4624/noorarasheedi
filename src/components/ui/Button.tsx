import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

type Variant = "primary" | "whatsapp" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-br from-glow to-glow-2 text-white shadow-glow hover:-translate-y-0.5 hover:shadow-[0_16px_44px_-12px_rgba(11,99,206,0.55)]",
  whatsapp: "bg-spark text-white hover:-translate-y-0.5 hover:brightness-110",
  ghost: "border border-steel bg-white text-light hover:border-glow hover:bg-glow/5",
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-center text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow disabled:pointer-events-none disabled:opacity-50";

type Common = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type AsButton = Common &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { href?: undefined };

type AsAnchor = Common &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & { href: string };

function anchorProps(props: AsAnchor) {
  const external = props.href.startsWith("http");
  return {
    href: props.href,
    target: props.target ?? (external ? "_blank" : undefined),
    rel: props.rel ?? (external ? "noopener noreferrer" : undefined),
    ...strip(props, ["href", "target", "rel", "variant", "className", "children"]),
  };
}

function strip<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  const next = { ...obj };
  for (const key of keys) delete next[key];
  return next;
}

export function Button(props: AsButton | AsAnchor) {
  const classes = cn(base, variants[props.variant ?? "primary"], props.className);

  if ("href" in props && props.href) {
    return (
      <a className={classes} {...anchorProps(props)}>
        {props.children}
      </a>
    );
  }

  const buttonProps = props as AsButton;
  return (
    <button
      className={classes}
      type={buttonProps.type ?? "button"}
      {...strip(buttonProps, ["variant", "className", "children", "type"])}
    >
      {buttonProps.children}
    </button>
  );
}
