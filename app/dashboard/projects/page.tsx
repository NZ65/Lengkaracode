import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ProjectCard } from "@/components/dashboard/ProjectCard";
import { createClient } from "@/lib/supabase/server";
import type { Project } from "@/types";

export default async function MyProjectsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("id,title,description,type,status,budget,deadline,created_at")
    .order("created_at", { ascending: false });

  const projects = (data ?? []) as Project[];

  return (
    <section>
      <DashboardHeader title="My Projects" subtitle="Semua project yang pernah kamu request." />
      <div className="grid gap-5">
        {projects.length > 0 ? (
          projects.map((project) => <ProjectCard key={project.id} project={project} />)
        ) : (
          <div className="soft-card rounded-app p-8 text-center text-slate-500">Belum ada project.</div>
        )}
      </div>
    </section>
  );
}
