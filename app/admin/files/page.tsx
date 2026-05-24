import { AdminHeader } from "@/components/admin/AdminHeader";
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
      <AdminHeader title="Files / Assets" subtitle="Kelola file project yang tersimpan di Cloudflare R2." />

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-6">
          <h2 className="text-xl font-black text-slate-950">Latest Project Files</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            File diupload dari halaman detail project. Semua file asli tersimpan di R2, sedangkan data file tersimpan di Supabase.
          </p>
          <div className="mt-5">
            <ProjectFileList files={files} showProjectName />
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-950">Catatan Storage</h2>
          <div className="mt-3 grid gap-3 text-sm leading-6 text-slate-500">
            <p>Upload utama sekarang dilakukan dari halaman detail project supaya file otomatis terkait ke client dan project yang benar.</p>
            <p>Untuk file besar seperti video, ZIP/source code, desain, dan asset client, gunakan R2. Supabase Storage cukup untuk avatar atau thumbnail kecil.</p>
          </div>
        </Card>
      </div>
    </section>
  );
}
