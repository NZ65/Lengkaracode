import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { InvoiceSummaryCard } from "@/components/invoices/InvoiceSummaryCard";
import { Card } from "@/components/ui/Card";
import { createClient } from "@/lib/supabase/server";
import { formatRupiah, isInvoiceOverdue } from "@/lib/utils";
import type { Invoice } from "@/types";

type InvoiceRow = Invoice & {
  title?: string | null;
  subtotal?: number | null;
  discount?: number | null;
  tax?: number | null;
  payment_method?: string | null;
  payment_reference?: string | null;
  paid_at?: string | null;
  projects?: { title?: string | null } | null;
};

export default async function InvoicesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data } = user
    ? await supabase
        .from("invoices")
        .select("id,project_id,client_id,invoice_number,title,subtotal,discount,tax,amount,status,due_date,notes,payment_method,payment_reference,paid_at,created_at,projects(title)")
        .eq("client_id", user.id)
        .order("created_at", { ascending: false })
    : { data: [] };

  const invoices = (data ?? []) as unknown as InvoiceRow[];
  const totalWaiting = invoices.filter((invoice) => invoice.status === "sent").reduce((total, invoice) => total + Number(invoice.amount ?? 0), 0);
  const totalPaid = invoices.filter((invoice) => invoice.status === "paid").reduce((total, invoice) => total + Number(invoice.amount ?? 0), 0);
  const overdueCount = invoices.filter((invoice) => isInvoiceOverdue(invoice.due_date, invoice.status)).length;

  return (
    <section>
      <DashboardHeader title="Invoices" subtitle="Lihat tagihan project, status pembayaran, due date, dan catatan admin." />

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <Card className="p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Menunggu Bayar</p>
          <p className="mt-2 text-2xl font-black text-space-700">{formatRupiah(totalWaiting)}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Sudah Dibayar</p>
          <p className="mt-2 text-2xl font-black text-emerald-600">{formatRupiah(totalPaid)}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Lewat Tempo</p>
          <p className="mt-2 text-2xl font-black text-red-600">{overdueCount}</p>
        </Card>
      </div>

      {invoices.length > 0 ? (
        <div className="grid gap-5">
          {invoices.map((invoice) => (
            <InvoiceSummaryCard key={invoice.id} invoice={invoice} />
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center text-slate-500">
          Belum ada invoice. Invoice akan muncul di sini setelah admin LengkaraCode menerbitkan tagihan untuk project kamu.
        </Card>
      )}
    </section>
  );
}
