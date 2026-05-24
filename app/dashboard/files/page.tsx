import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ProjectFileList } from "@/components/files/ProjectFileList";
import { Card } from "@/components/ui/Card";
import { createClient } from "@/lib/supabase/server";
import type { ProjectFile } from "@/types";

type ProjectFileWithProject = ProjectFile & {
  projects?: {
    title?: string | null;
  } | null;
};

export default async function FilesPage() {
  const supabase = await createClient();

  const { data: filesData } = await supabase
    .from("project_files")
    .select("id,project_id,client_id,file_name,file_type,file_size,storage_provider,storage_key,uploaded_by,created_at,projects(title)")
    .order("created_at", { ascending: false })
    .limit(50);

  const files = (filesData ?? []) as unknown as ProjectFileWithProject[];

  return (
    <section>
      <DashboardHeader title="Files" subtitle="Semua file project, preview, dan hasil kerja dari admin." />

      <div className="mt-6">
        <Card className="p-6">
          <h2 className="text-xl font-black text-slate-950">Project Files</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            File yang muncul di sini hanya file yang terkait dengan project akun kamu.
          </p>
          <div className="mt-5">
            <ProjectFileList files={files} showProjectName emptyText="Belum ada file dari project kamu." />
          </div>
        </Card>
      </div>
    </section>
  );
}
