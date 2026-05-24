import Link from "next/link";
import { notFound } from "next/navigation";
import { sendAdminMessage } from "@/app/actions/messages";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { ProjectFileList } from "@/components/files/ProjectFileList";
import { MessageThread } from "@/components/messages/MessageThread";
import { ProjectFileUploader } from "@/components/files/ProjectFileUploader";
import { ProjectProgress } from "@/components/projects/ProjectProgress";
import { ProjectTimeline } from "@/components/projects/ProjectTimeline";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { createClient } from "@/lib/supabase/server";
import { formatDate, formatRupiah, getProjectTypeLabel } from "@/lib/utils";
import type { Invoice, Message, Project, ProjectFile, ProjectUpdate } from "@/types";
import { createInvoice, createProjectUpdate, updateProjectStatus } from "./actions";

const statusOptions = [
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "In Progress", value: "in_progress" },
  { label: "Waiting Review", value: "waiting_review" },
  { label: "Revision", value: "revision" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

const updateTypeOptions = [
  { label: "Update Note", value: "note" },
  { label: "Revision", value: "revision" },
  { label: "File", value: "file" },
  { label: "Invoice", value: "invoice" },
];

export default async function AdminProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user: adminUser },
  } = await supabase.auth.getUser();

  const { data: projectData } = await supabase
    .from("projects")
    .select("id,client_id,title,description,type,status,budget,deadline,created_at,profiles(id,full_name,email,phone,role,created_at)")
    .eq("id", id)
    .single();

  if (!projectData) notFound();

  const project = projectData as unknown as Project;
  const clientId = project.client_id ?? "";

  const [{ data: updatesData }, { data: filesData }, { data: invoicesData }, { data: messagesData }] = await Promise.all([
    supabase
      .from("project_updates")
      .select("id,project_id,client_id,title,body,type,old_status,new_status,created_by,created_at")
      .eq("project_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("project_files")
      .select("id,project_id,client_id,file_name,file_type,file_size,storage_provider,storage_key,uploaded_by,created_at")
      .eq("project_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("invoices")
      .select("id,project_id,client_id,invoice_number,amount,status,due_date,notes,created_at")
      .eq("project_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("messages")
      .select("id,project_id,sender_id,receiver_id,body,created_at")
      .eq("project_id", id)
      .order("created_at", { ascending: true }),
  ]);

  const updates = (updatesData ?? []) as ProjectUpdate[];
  const files = (filesData ?? []) as ProjectFile[];
  const invoices = (invoicesData ?? []) as Invoice[];
  const messages = (messagesData ?? []) as Message[];

  return (
    <section>
      <AdminHeader title={project.title} subtitle="Kelola status, update, invoice, dan file project client." />

      <div className="mb-6">
        <Link href="/admin/projects" className="text-sm font-bold text-space-700 hover:text-space-900">← Kembali ke Projects</Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-6">
          <Card className="p-6">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-space-500">{getProjectTypeLabel(project.type)}</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950">{project.title}</h2>
            <p className="mt-4 leading-7 text-slate-500">{project.description}</p>
            <div className="mt-6">
              <ProjectProgress status={project.status} />
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-black text-slate-950">Project Timeline</h2>
            <p className="mt-2 text-sm text-slate-500">Timeline ini juga terlihat di akun client.</p>
            <div className="mt-5">
              <ProjectTimeline updates={updates} />
            </div>
          </Card>
        </div>

        <div className="grid content-start gap-6">
          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">Client</h2>
            <div className="mt-4 rounded-3xl bg-space-50 p-4 text-sm leading-6 text-slate-600">
              <p><strong>{project.profiles?.full_name ?? "Client"}</strong></p>
              <p>{project.profiles?.email ?? "-"}</p>
              <p>{project.profiles?.phone ?? "-"}</p>
            </div>
            <div className="mt-4 grid gap-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-500">Deadline</span><strong>{formatDate(project.deadline)}</strong></div>
              <div className="flex justify-between"><span className="text-slate-500">Budget</span><strong>{project.budget ? formatRupiah(project.budget) : "-"}</strong></div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">Update Status</h2>
            <form action={updateProjectStatus} className="mt-4 grid gap-4">
              <input type="hidden" name="project_id" value={project.id} />
              <input type="hidden" name="client_id" value={clientId} />
              <input type="hidden" name="old_status" value={project.status} />
              <Select label="Status Baru" name="new_status" options={statusOptions} defaultValue={project.status} />
              <Button type="submit">Simpan Status</Button>
            </form>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">Tambah Update</h2>
            <form action={createProjectUpdate} className="mt-4 grid gap-4">
              <input type="hidden" name="project_id" value={project.id} />
              <input type="hidden" name="client_id" value={clientId} />
              <Select label="Tipe Update" name="type" options={updateTypeOptions} />
              <Input label="Judul" name="title" placeholder="Contoh: Desain homepage selesai" required />
              <Textarea label="Catatan" name="body" placeholder="Tulis update yang akan dilihat client..." rows={4} />
              <Button type="submit">Kirim Update</Button>
            </form>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">Buat Invoice</h2>
            <form action={createInvoice} className="mt-4 grid gap-4">
              <input type="hidden" name="project_id" value={project.id} />
              <input type="hidden" name="client_id" value={clientId} />
              <Input label="Nominal" name="amount" type="number" placeholder="500000" required />
              <Input label="Jatuh Tempo" name="due_date" type="date" />
              <Textarea label="Catatan" name="notes" placeholder="DP / pelunasan / maintenance..." rows={3} />
              <Button type="submit" variant="secondary">Tambah Invoice</Button>
            </form>

            <div className="mt-5 grid gap-3">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="rounded-2xl bg-space-50 p-4 text-sm">
                  <p className="font-black text-slate-950">{invoice.invoice_number}</p>
                  <p className="text-slate-500">{formatRupiah(invoice.amount)} • {invoice.status}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">Messages</h2>
            <p className="mt-2 text-sm text-slate-500">Balas pesan client atau kirim instruksi revisi.</p>
            <div className="mt-4">
              <MessageThread messages={messages} currentUserId={adminUser?.id ?? ""} clientId={clientId} clientName={project.profiles?.full_name ?? "Client"} />
            </div>
            <form action={sendAdminMessage} className="mt-5 grid gap-4 rounded-3xl bg-space-50/70 p-4">
              <input type="hidden" name="project_id" value={project.id} />
              <input type="hidden" name="client_id" value={clientId} />
              <input type="hidden" name="redirect_to" value={`/admin/projects/${project.id}`} />
              <Textarea label="Balas Client" name="body" placeholder="Tulis pesan untuk client..." rows={3} required />
              <Button type="submit">Kirim Balasan</Button>
            </form>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">Files</h2>
            <p className="mt-2 text-sm text-slate-500">Upload file hasil kerja ke R2 dan client bisa download dari akun mereka.</p>
            <div className="mt-4">
              <ProjectFileUploader
                projectId={project.id}
                title="Upload File Hasil Kerja"
                description="Upload preview, desain, ZIP/source code, invoice pendukung, atau file asset project."
              />
            </div>
            <div className="mt-5">
              <ProjectFileList files={files} />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
