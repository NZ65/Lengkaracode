import { AdminHeader } from "@/components/admin/AdminHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { createClient } from "@/lib/supabase/server";
import { updateSiteSettings } from "./actions";

function getSetting(settings: Record<string, string>, key: string, fallback = "") {
  return settings[key] ?? fallback;
}

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  const [{ data: settingsData }, { count: clientsCount }, { count: projectsCount }, { count: filesCount }] = await Promise.all([
    supabase.from("site_settings").select("key,value"),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "client"),
    supabase.from("projects").select("id", { count: "exact", head: true }),
    supabase.from("project_files").select("id", { count: "exact", head: true }),
  ]);

  const settings = Object.fromEntries((settingsData ?? []).map((item) => [item.key, item.value ?? ""])) as Record<string, string>;

  return (
    <section>
      <AdminHeader title="Settings" subtitle="Atur identitas brand, kontak, domain, hosting, dan catatan operasional LengkaraCode." />

      {params.message ? (
        <div className="mb-6 rounded-3xl border border-green-200 bg-green-50 p-4 text-sm font-bold text-green-700">
          {params.message}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <Card className="p-6">
          <h2 className="text-xl font-black text-slate-950">Brand & Contact</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Data ini nanti bisa dipakai untuk landing page, invoice, email/WhatsApp template, dan footer website.
          </p>

          <form action={updateSiteSettings} className="mt-6 grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Input label="Nama Brand" name="brand_name" defaultValue={getSetting(settings, "brand_name", "LengkaraCode")} required />
              <Input label="Tagline" name="tagline" defaultValue={getSetting(settings, "tagline", "Web, Design & Digital Assets")} />
            </div>

            <Textarea
              label="Deskripsi Bisnis"
              name="business_description"
              defaultValue={getSetting(settings, "business_description", "LengkaraCode membantu bisnis kecil membuat website, web admin, desain promosi, video pendek, domain, hosting, dan aset digital.")}
              rows={4}
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Input label="Email Kontak" name="contact_email" type="email" defaultValue={getSetting(settings, "contact_email")} placeholder="hello@lengkaracode.com" />
              <Input label="WhatsApp Kontak" name="contact_whatsapp" defaultValue={getSetting(settings, "contact_whatsapp")} placeholder="628xxxxxxxxxx" />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Input label="Domain Utama" name="domain_name" defaultValue={getSetting(settings, "domain_name")} placeholder="lengkaracode.com" />
              <Input label="Hosting / Deploy" name="hosting_provider" defaultValue={getSetting(settings, "hosting_provider", "Vercel + Supabase + Cloudflare R2")} />
            </div>

            <Textarea
              label="Catatan Maintenance"
              name="maintenance_note"
              defaultValue={getSetting(settings, "maintenance_note", "Supabase untuk auth/database, Cloudflare R2 untuk file besar, Vercel untuk hosting web app.")}
              rows={4}
            />

            <Button type="submit">Simpan Settings</Button>
          </form>
        </Card>

        <div className="grid content-start gap-6">
          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">System Summary</h2>
            <div className="mt-5 grid gap-3 text-sm">
              <div className="flex items-center justify-between rounded-2xl bg-space-50 p-4">
                <span className="text-slate-500">Clients</span>
                <strong className="text-slate-950">{clientsCount ?? 0}</strong>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-space-50 p-4">
                <span className="text-slate-500">Projects</span>
                <strong className="text-slate-950">{projectsCount ?? 0}</strong>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-space-50 p-4">
                <span className="text-slate-500">Files</span>
                <strong className="text-slate-950">{filesCount ?? 0}</strong>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">Storage Plan</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Supabase dipakai untuk login dan database. Cloudflare R2 dipakai sebagai storage utama untuk file besar seperti video, ZIP, desain, source code, dan asset client.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
