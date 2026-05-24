import { cn, getInvoiceStatusClass, getInvoiceStatusLabel, getStatusClass, getStatusLabel } from "@/lib/utils";
import type { InvoiceStatus, ProjectStatus } from "@/types";

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-bold", className)}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <Badge className={getStatusClass(status)}>{getStatusLabel(status)}</Badge>;
}


export function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  return <Badge className={getInvoiceStatusClass(status)}>{getInvoiceStatusLabel(status)}</Badge>;
}
