import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ProjectCard } from "@/components/dashboard/ProjectCard";
import { ProjectUpdatesPanel } from "@/components/dashboard/ProjectUpdatesPanel";
import { NotificationSummaryCard } from "@/components/notifications/NotificationSummaryCard";
import { StatCard } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/server";
import type { NotificationItem, Project } from "@/types";

export default async function ClientDashboardPage() {
  const supabase = await createClient();
  const [projectsResult, notificationsResult] = await Promise.all([
    supabase
      .from("projects")
      .select("id,title,description,type,status,budget,deadline,created_at")
      .order("created_at", { ascending: false })
      .limit(3),
    supabase
      .from("notifications")
      .select("id,user_id,actor_id,project_id,title,body,type,action_url,is_read,read_at,delivery_status,created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const projects = (projectsResult.data ?? []) as Project[];
  const notifications = (notificationsResult.data ?? []) as NotificationItem[];

  return (
    <section>
      <DashboardHeader
        title="Hi, Client 👋"
        subtitle="Pantau project, invoice, file, update progress, dan request layanan LengkaraCode."
      />

      <div className="grid gap-5 md:grid-cols-3">
        <StatCard title="Total Project" value={String(projects.length)} caption="Project terbaru kamu" icon="▦" />
        <StatCard title="Invoice" value="0" caption="Belum ada invoice aktif" icon="◴" />
        <StatCard title="Files" value="0" caption="File besar tersimpan aman di R2" icon="⇩" />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_380px]">
        <div className="grid gap-6">
          <NotificationSummaryCard notifications={notifications} />

          <div>
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-black text-slate-950">Project Terbaru</h2>
              <Button href="/dashboard/request-project">Request Project</Button>
            </div>

            <div className="grid gap-5">
              {projects.length > 0 ? (
                projects.map((project) => <ProjectCard key={project.id} project={project} />)
              ) : (
                <div className="soft-card rounded-app p-8 text-center text-slate-500">
                  Belum ada project. Buat request pertama kamu.
                </div>
              )}
            </div>
          </div>
        </div>

        <ProjectUpdatesPanel />
      </div>
    </section>
  );
}
