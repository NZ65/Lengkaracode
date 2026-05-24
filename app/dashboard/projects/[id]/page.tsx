import Link from "next/link";
import { notFound } from "next/navigation";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ProjectFileList } from "@/components/files/ProjectFileList";
import { ProjectFileUploader } from "@/components/files/ProjectFileUploader";
import { ProjectProgress } from "@/components/projects/ProjectProgress";
import { sendClientMessage } from "@/app/actions/messages";
import { MessageThread } from "@/components/messages/MessageThread";
import { ProjectTimeline } from "@/components/projects/ProjectTimeline";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { createClient } from "@/lib/supabase/server";
import { formatDate, formatRupiah, getProjectTypeLabel } from "@/lib/utils";
import type { Invoice, Message, Project, ProjectFile, ProjectUpdate } from "@/types";

export default async function ClientProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: projectData } = await supabase
    .from("projects")
    .select("id,client_id,title,description,type,status,budget,deadline,created_at")
    .eq("id", id)
    .single();

  if (!projectData) notFound();

  const project = projectData as Project;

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
      <DashboardHeader title={project.title} subtitle="Detail project, progress update, invoice, dan file hasil kerja." />

      <div className="mb-6">
        <Link href="/dashboard/projects" className="text-sm font-bold text-space-700 hover:text-space-900">← Kembali ke My Projects</Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="grid gap-6">
          <Card className="p-6">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-space-500">{getProjectTypeLabel(project.type)}</p>
                <h2 className="mt-2 text-2xl font-black text-slate-950">{project.title}</h2>
                <p className="mt-4 leading-7 text-slate-500">{project.description}</p>
              </div>
              <Button href="/dashboard/request-project" variant="secondary">Request Baru</Button>
            </div>
            <div className="mt-6">
              <ProjectProgress status={project.status} />
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-black text-slate-950">Project Updates</h2>
            <p className="mt-2 text-sm text-slate-500">Semua update dari admin akan muncul di timeline ini.</p>
            <div className="mt-5">
              <ProjectTimeline updates={updates} />
            </div>
          </Card>
        </div>

        <div className="grid content-start gap-6">
          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">Ringkasan</h2>
            <div className="mt-5 grid gap-3 text-sm">
              <div className="flex justify-between gap-4"><span className="text-slate-500">Deadline</span><strong>{formatDate(project.deadline)}</strong></div>
              <div className="flex justify-between gap-4"><span className="text-slate-500">Budget</span><strong>{project.budget ? formatRupiah(project.budget) : "-"}</strong></div>
              <div className="flex justify-between gap-4"><span className="text-slate-500">Dibuat</span><strong>{formatDate(project.created_at)}</strong></div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">Invoices</h2>
            <div className="mt-4 grid gap-3">
              {invoices.length ? invoices.map((invoice) => (
                <div key={invoice.id} className="rounded-2xl bg-space-50 p-4">
                  <p className="font-black text-slate-950">{invoice.invoice_number}</p>
                  <p className="mt-1 text-sm text-slate-500">{formatRupiah(invoice.amount)} • {invoice.status}</p>
                </div>
              )) : <p className="text-sm text-slate-500">Belum ada invoice.</p>}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">Messages</h2>
            <p className="mt-2 text-sm text-slate-500">Kirim catatan atau revisi langsung dari detail project ini.</p>
            <div className="mt-4">
              <MessageThread messages={messages} currentUserId={project.client_id ?? ""} clientId={project.client_id} clientName="Kamu" />
            </div>
            <form action={sendClientMessage} className="mt-5 grid gap-4 rounded-3xl bg-space-50/70 p-4">
              <input type="hidden" name="project_id" value={project.id} />
              <input type="hidden" name="redirect_to" value={`/dashboard/projects/${project.id}`} />
              <Textarea label="Tulis Pesan" name="body" placeholder="Tulis revisi, pertanyaan, atau catatan untuk admin..." rows={3} required />
              <Button type="submit">Kirim Pesan</Button>
            </form>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">Files</h2>
            <p className="mt-2 text-sm text-slate-500">Download file hasil kerja atau upload bahan/revisi untuk admin.</p>
            <div className="mt-4">
              <ProjectFileList files={files} />
            </div>
            <div className="mt-5">
              <ProjectFileUploader
                projectId={project.id}
                title="Upload Brief / Revisi"
                description="Kirim logo, foto produk, copywriting, referensi desain, atau file revisi untuk admin."
              />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
