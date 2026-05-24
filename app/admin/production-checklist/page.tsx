import { AdminHeader } from "@/components/admin/AdminHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getProductionChecks, getProductionSummary, type ProductionCheckItem } from "@/lib/production/checks";

const groupLabels: Record<ProductionCheckItem["group"], string> = {
  core: "Core App",
  supabase: "Supabase Auth + Database",
  storage: "Cloudflare R2 Storage",
  email: "Email Notification",
  whatsapp: "WhatsApp / Fonnte",
  pwa: "PWA Push",
};

const groupDescriptions: Record<ProductionCheckItem["group"], string> = {
  core: "URL dan versi aplikasi untuk local/dev/production.",
  supabase: "Auth, PostgreSQL, RLS, dan role client/admin.",
  storage: "Upload/download file besar client lewat R2.",
  email: "Pengiriman update penting lewat email setelah domain sender siap.",
  whatsapp: "Channel advanced untuk notifikasi via Fonnte.",
  pwa: "Web push browser notification untuk versi lanjutan.",
};

function statusClass(item: ProductionCheckItem) {
  if (item.status === "ready") return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (item.status === "missing") return "border-red-200 bg-red-50 text-red-700";
  return "border-slate-200 bg-slate-50 text-slate-600";
}

function statusLabel(item: ProductionCheckItem) {
  if (item.status === "ready") return "Ready";
  if (item.status === "missing") return "Missing";
  return "Optional";
}

export default function ProductionChecklistPage() {
  const checks = getProductionChecks();
  const summary = getProductionSummary();
  const groups = Object.keys(groupLabels) as ProductionCheckItem["group"][];

  return (
    <section>
      <AdminHeader
        title="Production Checklist"
        subtitle="Cek konfigurasi env, Supabase, R2, notification, dan langkah test sebelum deploy LengkaraCode v10."
      />

      <div className="grid gap-5 md:grid-cols-4">
        <Card className="p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Version</p>
          <p className="mt-2 text-2xl font-black text-slate-950">v{summary.appVersion}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Required Env</p>
          <p className="mt-2 text-2xl font-black text-space-700">{summary.requiredReady}/{summary.requiredTotal}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Core Test</p>
          <p className={`mt-2 text-2xl font-black ${summary.readyForCoreTest ? "text-emerald-600" : "text-red-600"}`}>
            {summary.readyForCoreTest ? "Ready" : "Blocked"}
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Health API</p>
          <Button href="/api/health" variant="soft" className="mt-3 w-full">Open Check</Button>
        </Card>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="grid gap-6">
          {groups.map((group) => {
            const items = checks.filter((item) => item.group === group);
            return (
              <Card key={group}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-black text-slate-950">{groupLabels[group]}</h2>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{groupDescriptions[group]}</p>
                  </div>
                  <Badge className="border-space-200 bg-space-50 text-space-700">
                    {items.filter((item) => item.configured).length}/{items.length} configured
                  </Badge>
                </div>

                <div className="mt-5 divide-y divide-slate-100 rounded-3xl border border-slate-100 bg-white/60">
                  {items.map((item) => (
                    <div key={item.key} className="grid gap-4 p-4 md:grid-cols-[220px_120px_1fr] md:items-start">
                      <div>
                        <p className="font-black text-slate-800">{item.label}</p>
                        <p className="mt-1 font-mono text-xs text-slate-400">{item.key}</p>
                      </div>
                      <Badge className={statusClass(item)}>{statusLabel(item)}</Badge>
                      <p className="text-sm leading-6 text-slate-500">{item.hint}</p>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        <aside className="grid gap-6 self-start">
          <Card>
            <h2 className="text-xl font-black text-slate-950">Urutan test v10</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-600">
              <li>Copy <code className="rounded bg-slate-100 px-1">.env.example</code> ke <code className="rounded bg-slate-100 px-1">.env.local</code>.</li>
              <li>Isi Supabase URL + anon key, lalu jalankan <code className="rounded bg-slate-100 px-1">supabase/schema.sql</code>.</li>
              <li>Register akun admin, lalu jalankan <code className="rounded bg-slate-100 px-1">supabase/admin-setup.sql</code>.</li>
              <li>Isi R2 key dan test upload dari menu Files/Project detail.</li>
              <li>Test login client, request project, admin update, invoice, pesan, dan notifikasi.</li>
            </ol>
          </Card>

          <Card>
            <h2 className="text-xl font-black text-slate-950">Command cepat</h2>
            <div className="mt-5 space-y-3 rounded-3xl bg-slate-950 p-4 font-mono text-xs leading-6 text-white">
              <p>npm install</p>
              <p>cp .env.example .env.local</p>
              <p>npm run check:env</p>
              <p>npm run dev</p>
              <p>npm run typecheck</p>
              <p>npm run build</p>
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-black text-slate-950">Dokumen</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Buka folder <code className="rounded bg-slate-100 px-1">docs/</code> untuk panduan production setup, local testing, dan deployment checklist.
            </p>
          </Card>
        </aside>
      </div>
    </section>
  );
}
