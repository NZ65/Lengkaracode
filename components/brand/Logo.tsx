import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  href?: string;
  compact?: boolean;
  className?: string;
  markClassName?: string;
  textClassName?: string;
}

export function Logo({ href = "/", compact = false, className, markClassName, textClassName }: LogoProps) {
  const content = (
    <>
      <span
        className={cn(
          "grid size-11 place-items-center overflow-hidden rounded-2xl bg-white shadow-floating ring-1 ring-space-100",
          markClassName,
        )}
      >
        <Image
          src="/icons/icon.svg"
          alt="LengkaraCode logo"
          width={44}
          height={44}
          className="h-full w-full object-cover"
          priority
        />
      </span>
      {!compact ? (
        <span className={cn("text-lg font-black tracking-tight text-slate-950", textClassName)}>
          LengkaraCode
        </span>
      ) : null}
    </>
  );

  return (
    <Link href={href} className={cn("inline-flex items-center gap-3", className)}>
      {content}
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn("grid size-16 place-items-center overflow-hidden rounded-3xl bg-white shadow-floating", className)}>
      <Image
        src="/icons/icon.svg"
        alt="LengkaraCode logo"
        width={64}
        height={64}
        className="h-full w-full object-cover"
        priority
      />
    </span>
  );
}
