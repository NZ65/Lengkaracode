import { InvoiceStatusBadge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatDate, formatRupiah, isInvoiceOverdue } from "@/lib/utils";
import type { Invoice } from "@/types";

type InvoiceWithProject = Invoice & {
  title?: string | null;
  subtotal?: number | null;
  discount?: number | null;
  tax?: number | null;
  payment_method?: string | null;
  payment_reference?: string | null;
  paid_at?: string | null;
  projects?: { title?: string | null } | null;
};

export function InvoiceSummaryCard({ invoice }: { invoice: InvoiceWithProject }) {
  const overdue = isInvoiceOverdue(invoice.due_date, invoice.status);

  return (
    <Card className="p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <InvoiceStatusBadge status={invoice.status} />
            {overdue ? <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-black text-red-700">Overdue</span> : null}
          </div>
          <h3 className="mt-4 text-xl font-black text-slate-950">{invoice.title ?? "Invoice Project"}</h3>
          <p className="mt-1 text-sm font-bold text-slate-500">{invoice.invoice_number}</p>
          {invoice.projects?.title ? <p className="mt-2 text-sm text-slate-500">Project: {invoice.projects.title}</p> : null}
        </div>
        <div className="rounded-3xl bg-space-50 px-5 py-4 text-right">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-space-400">Total</p>
          <p className="mt-1 text-2xl font-black text-space-700">{formatRupiah(invoice.amount)}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 rounded-3xl border border-slate-100 bg-white/70 p-4 text-sm sm:grid-cols-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Due Date</p>
          <p className="mt-1 font-bold text-slate-700">{formatDate(invoice.due_date)}</p>
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Paid At</p>
          <p className="mt-1 font-bold text-slate-700">{formatDate(invoice.paid_at)}</p>
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Payment</p>
          <p className="mt-1 font-bold text-slate-700">{invoice.payment_method ?? "Manual transfer / QRIS"}</p>
        </div>
      </div>

      {invoice.notes ? <p className="mt-4 rounded-3xl bg-slate-50 p-4 text-sm leading-6 text-slate-500">{invoice.notes}</p> : null}
      {invoice.payment_reference ? <p className="mt-3 text-xs font-bold text-slate-400">Ref: {invoice.payment_reference}</p> : null}
    </Card>
  );
}
