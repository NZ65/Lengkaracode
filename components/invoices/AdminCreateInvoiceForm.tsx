"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { createInvoice } from "@/app/admin/invoices/actions";

type ProjectOption = {
  id: string;
  title: string;
  client_id: string;
  profiles?: { full_name?: string | null; email?: string | null } | null;
};

export function AdminCreateInvoiceForm({ projects }: { projects: ProjectOption[] }) {
  const [selectedValue, setSelectedValue] = useState(projects[0] ? `${projects[0].id}|${projects[0].client_id}` : "");

  const selected = useMemo(() => {
    const [projectId, clientId] = selectedValue.split("|");
    return { projectId: projectId ?? "", clientId: clientId ?? "" };
  }, [selectedValue]);

  return (
    <form action={createInvoice} className="mt-6 grid gap-4">
      <label className="grid gap-2 text-sm font-medium text-slate-700">
        <span>Project</span>
        <select
          value={selectedValue}
          onChange={(event) => setSelectedValue(event.target.value)}
          className="rounded-2xl border border-slate-200 bg-white/85 px-4 py-3 text-slate-900 outline-none transition focus:border-space-400 focus:ring-4 focus:ring-space-200/60"
          required
        >
          <option value="">Pilih project</option>
          {projects.map((project) => (
            <option key={project.id} value={`${project.id}|${project.client_id}`}>
              {project.title} — {project.profiles?.full_name ?? project.profiles?.email ?? "Client"}
            </option>
          ))}
        </select>
      </label>
      <input type="hidden" name="project_id" value={selected.projectId} />
      <input type="hidden" name="client_id" value={selected.clientId} />
      <Input label="Judul Invoice" name="title" placeholder="DP Website UMKM" defaultValue="Invoice Project" />
      <Input label="Nomor Invoice Optional" name="invoice_number" placeholder="Kosongkan untuk auto-generate" />
      <div className="grid gap-4 sm:grid-cols-3">
        <Input label="Subtotal" name="subtotal" type="number" placeholder="750000" required />
        <Input label="Diskon" name="discount" type="number" placeholder="0" defaultValue="0" />
        <Input label="Pajak/Fee" name="tax" type="number" placeholder="0" defaultValue="0" />
      </div>
      <Input label="Jatuh Tempo" name="due_date" type="date" />
      <Input label="Metode Pembayaran" name="payment_method" placeholder="Transfer BCA / QRIS / Cash" />
      <Textarea label="Catatan" name="notes" placeholder="Contoh: DP 50%, pelunasan setelah revisi final." rows={4} />
      <Button type="submit" disabled={!selected.projectId || !selected.clientId}>Terbitkan Invoice</Button>
    </form>
  );
}
