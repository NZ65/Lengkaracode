import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "soft";
}

export function Button({ href, variant = "primary", className, children, ...props }: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-bold transition active:scale-[0.99]",
    variant === "primary" && "bg-space-500 text-white shadow-floating hover:bg-space-600",
    variant === "secondary" && "border border-space-200 bg-white/80 text-space-800 shadow-sm hover:bg-white",
    variant === "soft" && "bg-space-100 text-space-700 hover:bg-space-200",
    variant === "ghost" && "text-slate-600 hover:bg-white/70 hover:text-space-700",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
