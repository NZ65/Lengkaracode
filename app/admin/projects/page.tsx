import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminProjectTable } from "@/components/admin/AdminProjectTable";
import { createClient } from "@/lib/supabase/server";
import type { Project } from "@/types";

export default async function AdminProjectsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("id,title,description,type,status,budget,deadline,created_at")
    .order("created_at", { ascending: false });

  const projects = (data ?? []) as Project[];

  return (
    <section>
      <AdminHeader title="Projects / Requests" subtitle="Lihat dan kelola semua request project client." />
      {projects.length > 0 ? (
        <AdminProjectTable projects={projects} />
      ) : (
        <div className="soft-card rounded-app p-8 text-center text-slate-500">Belum ada project.</div>
      )}
    </section>
  );
}
