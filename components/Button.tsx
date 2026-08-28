import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

type CommonProps = {
  variant?: Variant;
  block?: boolean;
  children: ReactNode;
  className?: string;
};

type ButtonProps = CommonProps &
  (
    | { href: string; type?: undefined; onClick?: undefined; disabled?: undefined }
    | {
        href?: undefined;
        type?: "button" | "submit";
        onClick?: MouseEventHandler<HTMLButtonElement>;
        disabled?: boolean;
      }
  );

export default function Button({
  variant = "primary",
  block,
  children,
  className = "",
  href,
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const classes = ["btn", `btn-${variant}`, block ? "btn-block" : "", className]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
