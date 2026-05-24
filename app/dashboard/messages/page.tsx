import Link from "next/link";
import { sendClientMessage } from "@/app/actions/messages";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { MessageThread } from "@/components/messages/MessageThread";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Textarea";
import { createClient } from "@/lib/supabase/server";
import { formatDate, getStatusLabel } from "@/lib/utils";
import type { Message, Project } from "@/types";

export default async function MessagesPage({ searchParams }: { searchParams: Promise<{ project?: string }> }) {
  const { project: projectQuery } = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: projectsData } = await supabase
    .from("projects")
    .select("id,client_id,title,description,type,status,budget,deadline,created_at")
    .order("updated_at", { ascending: false });

  const projects = (projectsData ?? []) as Project[];
  const activeProject = projects.find((project) => project.id === projectQuery) ?? projects[0];

  const { data: messagesData } = activeProject
    ? await supabase
        .from("messages")
        .select("id,project_id,sender_id,receiver_id,body,created_at")
        .eq("project_id", activeProject.id)
        .order("created_at", { ascending: true })
    : { data: [] };

  const messages = (messagesData ?? []) as Message[];

  return (
    <section>
      <DashboardHeader title="Messages" subtitle="Kirim catatan, revisi, atau pertanyaan ke admin LengkaraCode." />

      {!projects.length ? (
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-black text-slate-950">Belum ada project</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-500">Buat request project dulu agar area pesan bisa dipakai untuk komunikasi dengan admin.</p>
          <div className="mt-6">
            <Button href="/dashboard/request-project">Request Project</Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-6 xl:grid-cols-[0.42fr_1fr]">
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-lg font-black text-slate-950">Project</h2>
              <Badge>{projects.length} aktif</Badge>
            </div>
            <div className="grid gap-3">
              {projects.map((project) => {
                const isActive = project.id === activeProject?.id;
                return (
                  <Link
                    key={project.id}
                    href={`/dashboard/messages?project=${project.id}`}
                    className={`rounded-3xl border p-4 transition ${
                      isActive ? "border-space-200 bg-space-50 shadow-sm" : "border-slate-100 bg-white/70 hover:border-space-100 hover:bg-space-50/60"
                    }`}
                  >
                    <p className="font-black text-slate-950">{project.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-slate-500">{project.description}</p>
                    <div className="mt-3 flex items-center justify-between gap-3 text-xs font-bold text-slate-400">
                      <span>{getStatusLabel(project.status)}</span>
                      <span>{formatDate(project.created_at)}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Card>

          <Card className="p-5 md:p-6">
            <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-space-500">Conversation</p>
                <h2 className="mt-1 text-xl font-black text-slate-950">{activeProject?.title}</h2>
              </div>
              {activeProject ? <Button href={`/dashboard/projects/${activeProject.id}`} variant="secondary">Lihat Project</Button> : null}
            </div>

            <MessageThread messages={messages} currentUserId={user?.id ?? ""} clientId={user?.id} clientName="Kamu" />

            {activeProject ? (
              <form action={sendClientMessage} className="mt-5 grid gap-4 rounded-3xl bg-space-50/70 p-4">
                <input type="hidden" name="project_id" value={activeProject.id} />
                <input type="hidden" name="redirect_to" value={`/dashboard/messages?project=${activeProject.id}`} />
                <Textarea label="Tulis Pesan" name="body" placeholder="Contoh: Kak, bagian warna homepage bisa dibuat lebih soft?" rows={4} required />
                <div className="flex justify-end">
                  <Button type="submit">Kirim Pesan</Button>
                </div>
              </form>
            ) : null}
          </Card>
        </div>
      )}
    </section>
  );
}
