import { AdminHeader } from "@/components/admin/AdminHeader";
import { InvoiceStatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { AdminCreateInvoiceForm } from "@/components/invoices/AdminCreateInvoiceForm";
import { createClient } from "@/lib/supabase/server";
import { formatDate, formatRupiah, isInvoiceOverdue } from "@/lib/utils";
import type { Invoice, InvoiceStatus } from "@/types";
import { deleteInvoice, updateInvoice, updateInvoiceStatus } from "./actions";

type ProjectOption = {
  id: string;
  title: string;
  client_id: string;
  profiles?: { full_name?: string | null; email?: string | null } | null;
};

type InvoiceRow = Invoice & {
  title?: string | null;
  subtotal?: number | null;
  discount?: number | null;
  tax?: number | null;
  payment_method?: string | null;
  payment_reference?: string | null;
  paid_at?: string | null;
  updated_at?: string | null;
  projects?: { id?: string | null; title?: string | null } | null;
  profiles?: { full_name?: string | null; email?: string | null; phone?: string | null } | null;
};

const statusOptions = [
  { label: "Draft", value: "draft" },
  { label: "Sent", value: "sent" },
  { label: "Paid", value: "paid" },
  { label: "Cancelled", value: "cancelled" },
];


export default async function InvoicesPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  const [{ data: projectsData }, { data: invoicesData }] = await Promise.all([
    supabase
      .from("projects")
      .select("id,title,client_id,profiles(full_name,email)")
      .order("created_at", { ascending: false }),
    supabase
      .from("invoices")
      .select("id,project_id,client_id,invoice_number,title,subtotal,discount,tax,amount,status,due_date,notes,payment_method,payment_reference,paid_at,created_at,updated_at,projects(id,title),profiles(full_name,email,phone)")
      .order("created_at", { ascending: false }),
  ]);

  const projects = (projectsData ?? []) as unknown as ProjectOption[];
  const invoices = (invoicesData ?? []) as unknown as InvoiceRow[];
  const totalSent = invoices.filter((invoice) => invoice.status === "sent").reduce((total, invoice) => total + Number(invoice.amount ?? 0), 0);
  const totalPaid = invoices.filter((invoice) => invoice.status === "paid").reduce((total, invoice) => total + Number(invoice.amount ?? 0), 0);
  const overdueCount = invoices.filter((invoice) => isInvoiceOverdue(invoice.due_date, invoice.status)).length;

  return (
    <section>
      <AdminHeader title="Invoices" subtitle="Buat invoice, pantau status pembayaran, dan catat referensi pembayaran client." />

      {params.message ? (
        <div className="mb-6 rounded-3xl border border-green-200 bg-green-50 p-4 text-sm font-bold text-green-700">
          {params.message}
        </div>
      ) : null}

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <Card className="p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Sent / Waiting</p>
          <p className="mt-2 text-2xl font-black text-space-700">{formatRupiah(totalSent)}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Paid</p>
          <p className="mt-2 text-2xl font-black text-emerald-600">{formatRupiah(totalPaid)}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Overdue</p>
          <p className="mt-2 text-2xl font-black text-red-600">{overdueCount}</p>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <Card className="p-6">
          <h2 className="text-xl font-black text-slate-950">Buat Invoice</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Pilih project, isi nominal, due date, dan metode pembayaran. Total dihitung dari subtotal - diskon + pajak/fee.
          </p>
          <AdminCreateInvoiceForm projects={projects} />
        </Card>

        <div className="grid content-start gap-5">
          {invoices.length === 0 ? (
            <Card className="p-8 text-slate-500">Belum ada invoice.</Card>
          ) : (
            invoices.map((invoice) => {
              const overdue = isInvoiceOverdue(invoice.due_date, invoice.status);
              return (
                <Card key={invoice.id} className="p-6">
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <InvoiceStatusBadge status={invoice.status as InvoiceStatus} />
                        {overdue ? <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-black text-red-700">Overdue</span> : null}
                      </div>
                      <h3 className="mt-4 text-xl font-black text-slate-950">{invoice.title ?? "Invoice Project"}</h3>
                      <p className="mt-1 text-sm font-bold text-slate-500">{invoice.invoice_number}</p>
                      <p className="mt-2 text-sm text-slate-500">
                        {invoice.profiles?.full_name ?? "Client"} • {invoice.projects?.title ?? "No project"}
                      </p>
                    </div>
                    <div className="rounded-3xl bg-space-50 px-5 py-4 text-right">
                      <p className="text-xs font-black uppercase tracking-[0.2em] text-space-400">Total</p>
                      <p className="mt-1 text-2xl font-black text-space-700">{formatRupiah(Number(invoice.amount ?? 0))}</p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 rounded-3xl bg-slate-50 p-4 text-sm md:grid-cols-4">
                    <div><span className="text-slate-400">Due</span><p className="font-bold text-slate-700">{formatDate(invoice.due_date)}</p></div>
                    <div><span className="text-slate-400">Paid</span><p className="font-bold text-slate-700">{formatDate(invoice.paid_at)}</p></div>
                    <div><span className="text-slate-400">Payment</span><p className="font-bold text-slate-700">{invoice.payment_method ?? "-"}</p></div>
                    <div><span className="text-slate-400">Created</span><p className="font-bold text-slate-700">{formatDate(invoice.created_at)}</p></div>
                  </div>

                  <details className="mt-5 rounded-3xl border border-slate-100 bg-white/70 p-4">
                    <summary className="cursor-pointer text-sm font-black text-space-700">Edit invoice</summary>
                    <form action={updateInvoice} className="mt-4 grid gap-4">
                      <input type="hidden" name="id" value={invoice.id} />
                      <input type="hidden" name="project_id" value={invoice.project_id ?? ""} />
                      <Input label="Judul" name="title" defaultValue={invoice.title ?? "Invoice Project"} />
                      <div className="grid gap-4 md:grid-cols-3">
                        <Input label="Subtotal" name="subtotal" type="number" defaultValue={invoice.subtotal ?? invoice.amount} />
                        <Input label="Diskon" name="discount" type="number" defaultValue={invoice.discount ?? 0} />
                        <Input label="Pajak/Fee" name="tax" type="number" defaultValue={invoice.tax ?? 0} />
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Input label="Jatuh Tempo" name="due_date" type="date" defaultValue={invoice.due_date ?? ""} />
                        <Input label="Metode Pembayaran" name="payment_method" defaultValue={invoice.payment_method ?? ""} />
                      </div>
                      <Textarea label="Catatan" name="notes" defaultValue={invoice.notes ?? ""} rows={3} />
                      <Button type="submit" variant="soft">Simpan Invoice</Button>
                    </form>
                  </details>

                  <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                    <form action={updateInvoiceStatus} className="flex flex-wrap items-end gap-3">
                      <input type="hidden" name="id" value={invoice.id} />
                      <input type="hidden" name="project_id" value={invoice.project_id ?? ""} />
                      <input type="hidden" name="client_id" value={invoice.client_id} />
                      <input type="hidden" name="invoice_number" value={invoice.invoice_number} />
                      <Select label="Status" name="status" options={statusOptions} defaultValue={invoice.status} />
                      <Input label="Payment Ref" name="payment_reference" defaultValue={invoice.payment_reference ?? ""} placeholder="TRX-001 / bukti transfer" />
                      <Button type="submit" variant="secondary">Update Status</Button>
                    </form>
                    <form action={deleteInvoice}>
                      <input type="hidden" name="id" value={invoice.id} />
                      <Button type="submit" variant="ghost" className="text-red-600">Hapus</Button>
                    </form>
                    {invoice.project_id ? <Button href={`/admin/projects/${invoice.project_id}`} variant="ghost">Buka Project</Button> : null}
                  </div>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}

