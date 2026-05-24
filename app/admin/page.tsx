import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminProjectTable } from "@/components/admin/AdminProjectTable";
import { StatCard } from "@/components/ui/StatCard";
import { createClient } from "@/lib/supabase/server";
import type { Project } from "@/types";

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("id,title,description,type,status,budget,deadline,created_at")
    .order("created_at", { ascending: false })
    .limit(8);

  const projects = (data ?? []) as Project[];

  return (
    <section>
      <AdminHeader title="Dashboard" subtitle="Kelola client, project request, update progress, invoice, files R2, dan layanan." />

      <div className="grid gap-5 md:grid-cols-4">
        <StatCard title="Projects" value={String(projects.length)} caption="Request terbaru" icon="▦" />
        <StatCard title="Clients" value="0" caption="Akan aktif setelah query clients" icon="☻" />
        <StatCard title="Invoices" value="0" caption="Belum dibuat" icon="◴" />
        <StatCard title="Files" value="0" caption="Cloudflare R2" icon="⇩" />
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-[1fr_340px]">
        <div>
          <h2 className="mb-5 text-2xl font-black text-slate-950">Project Requests</h2>
          {projects.length > 0 ? (
            <AdminProjectTable projects={projects} />
          ) : (
            <div className="soft-card rounded-app p-8 text-center text-slate-500">Belum ada request.</div>
          )}
        </div>

        <aside className="soft-card rounded-app p-5">
          <h3 className="text-xl font-black text-slate-950">Admin Quick Actions</h3>
          <div className="mt-5 space-y-3 text-sm font-bold text-slate-600">
            <div className="rounded-3xl bg-space-50 p-4">+ Buat project update</div>
            <div className="rounded-3xl bg-space-50 p-4">⇩ Upload file ke R2</div>
            <div className="rounded-3xl bg-space-50 p-4">◴ Buat invoice</div>
            <div className="rounded-3xl bg-space-50 p-4">✉ Kirim pesan ke client</div>
          </div>
        </aside>
      </div>
    </section>
  );
}
