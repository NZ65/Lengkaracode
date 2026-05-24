import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: Readonly<{
  className?: string;
  children: React.ReactNode;
}>) {
  return <div className={cn("soft-card rounded-app p-6", className)}>{children}</div>;
}
