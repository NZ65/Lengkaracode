import { AdminHeader } from "@/components/admin/AdminHeader";
import { NotificationList } from "@/components/notifications/NotificationList";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { createClient } from "@/lib/supabase/server";
import type { NotificationItem, Profile, Project } from "@/types";
import { createManualNotification } from "./actions";

export default async function AdminNotificationsPage({ searchParams }: { searchParams?: Promise<{ message?: string }> }) {
  const params = await searchParams;
  const supabase = await createClient();

  const [{ data: notifications }, { data: clients }, { data: projects }] = await Promise.all([
    supabase
      .from("notifications")
      .select("id,user_id,actor_id,project_id,title,body,type,action_url,is_read,read_at,delivery_status,created_at,projects(id,title,status)")
      .order("created_at", { ascending: false })
      .limit(60),
    supabase.from("profiles").select("id,full_name,email,phone,role,business_name,created_at").eq("role", "client").order("created_at", { ascending: false }),
    supabase.from("projects").select("id,title,client_id,status,created_at").order("created_at", { ascending: false }).limit(100),
  ]);

  const notificationItems = (notifications ?? []) as unknown as NotificationItem[];
  const clientItems = (clients ?? []) as Profile[];
  const projectItems = (projects ?? []) as Project[];

  return (
    <section>
      <AdminHeader title="Notification Center" subtitle="Kelola notifikasi in-app, email, dan WhatsApp untuk client LengkaraCode." />

      {params?.message && (
        <div className="mb-5 rounded-2xl border border-emerald-100 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-700">
          {params.message}
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <Card>
          <h2 className="text-xl font-black text-slate-950">Kirim Notifikasi Manual</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            In-app notification selalu dibuat. Email dan WhatsApp dikirim kalau env provider sudah diisi.
          </p>

          <form action={createManualNotification} className="mt-6 grid gap-4">
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              <span>Client</span>
              <select
                name="client_id"
                required
                className="rounded-2xl border border-slate-200 bg-white/85 px-4 py-3 text-slate-900 outline-none transition focus:border-space-400 focus:ring-4 focus:ring-space-200/60"
              >
                <option value="">Pilih client</option>
                {clientItems.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.full_name || client.email || client.id} {client.phone ? `(${client.phone})` : ""}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-sm font-medium text-slate-700">
              <span>Project opsional</span>
              <select
                name="project_id"
                className="rounded-2xl border border-slate-200 bg-white/85 px-4 py-3 text-slate-900 outline-none transition focus:border-space-400 focus:ring-4 focus:ring-space-200/60"
              >
                <option value="">Tanpa project</option>
                {projectItems.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.title}
                  </option>
                ))}
              </select>
            </label>

            <Input label="Judul" name="title" placeholder="Judul notifikasi" required />
            <Textarea label="Isi Notifikasi" name="body" placeholder="Isi notifikasi untuk client" rows={5} />

            <div className="grid gap-3 rounded-3xl bg-slate-50 p-4 text-sm font-bold text-slate-600">
              <label className="flex items-center gap-3">
                <input type="checkbox" name="send_email" className="size-4 accent-space-500" />
                Kirim juga lewat email
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" name="send_whatsapp" className="size-4 accent-space-500" />
                Kirim juga lewat WhatsApp/Fonnte
              </label>
            </div>

            <Button type="submit">Kirim Notifikasi</Button>
          </form>
        </Card>

        <div>
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black text-slate-950">Log Notifikasi</h2>
              <p className="mt-1 text-sm text-slate-500">Riwayat notifikasi terbaru yang dibuat sistem/admin.</p>
            </div>
          </div>
          <NotificationList notifications={notificationItems} />
        </div>
      </div>
    </section>
  );
}
