import { AdminHeader } from "@/components/admin/AdminHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { createClient } from "@/lib/supabase/server";
import { createPackage, deletePackage, togglePackage, updatePackage } from "./actions";

function featureLines(features?: string | null) {
  return String(features ?? "")
    .split("\n")
    .map((feature) => feature.trim())
    .filter(Boolean)
    .slice(0, 6);
}

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  const { data: packages } = await supabase
    .from("pricing_packages")
    .select("id,name,description,price_label,features,badge,cta_label,sort_order,is_highlighted,is_active,created_at,updated_at")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <section>
      <AdminHeader title="Packages" subtitle="Kelola paket harga yang muncul di section Pricing halaman depan." />

      {params.message ? (
        <div className="mb-6 rounded-3xl border border-green-200 bg-green-50 p-4 text-sm font-bold text-green-700">
          {params.message}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <Card className="p-6">
          <h2 className="text-xl font-black text-slate-950">Tambah Paket</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Fitur paket ditulis satu baris satu fitur. Paket aktif akan muncul otomatis di landing page.
          </p>

          <form action={createPackage} className="mt-6 grid gap-4">
            <Input label="Nama Paket" name="name" placeholder="Starter Web" required />
            <Textarea label="Deskripsi" name="description" placeholder="Website sederhana untuk profil usaha atau promosi layanan." required rows={3} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Harga" name="price_label" placeholder="Mulai Rp300K" required />
              <Input label="Badge" name="badge" placeholder="Best Choice" />
            </div>
            <Textarea
              label="Fitur Paket"
              name="features"
              placeholder={"1 halaman\nResponsive\nTombol WhatsApp\nDomain & hosting optional"}
              rows={6}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="CTA Button" name="cta_label" placeholder="Mulai Project" defaultValue="Mulai Project" />
              <Input label="Urutan" name="sort_order" type="number" defaultValue="0" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-space-50 p-4 text-sm font-bold text-slate-700">
                <input name="is_active" type="checkbox" defaultChecked className="size-4 accent-space-500" />
                Tampilkan
              </label>
              <label className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-violet-50 p-4 text-sm font-bold text-slate-700">
                <input name="is_highlighted" type="checkbox" className="size-4 accent-space-500" />
                Highlight
              </label>
            </div>
            <Button type="submit">Tambah Paket</Button>
          </form>
        </Card>

        <div className="grid content-start gap-5">
          {(packages ?? []).length === 0 ? (
            <Card className="p-8 text-slate-500">Belum ada paket. Tambahkan paket pertama dari form di samping.</Card>
          ) : (
            packages?.map((plan) => (
              <Card key={plan.id} className={`p-6 ${plan.is_highlighted ? "ring-4 ring-space-100" : ""}`}>
                <form action={updatePackage} className="grid gap-4">
                  <input type="hidden" name="id" value={plan.id} />
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full px-3 py-1 text-xs font-black ${plan.is_active ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                          {plan.is_active ? "Active" : "Hidden"}
                        </span>
                        {plan.is_highlighted ? <span className="rounded-full bg-space-50 px-3 py-1 text-xs font-black text-space-700">Highlighted</span> : null}
                        {plan.badge ? <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-black text-violet-700">{plan.badge}</span> : null}
                      </div>
                      <h3 className="mt-4 text-2xl font-black text-slate-950">{plan.name}</h3>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{plan.description}</p>
                    </div>
                    <p className="text-2xl font-black text-space-600">{plan.price_label}</p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <Input label="Nama Paket" name="name" defaultValue={plan.name} required />
                    <Input label="Harga" name="price_label" defaultValue={plan.price_label} required />
                  </div>
                  <Textarea label="Deskripsi" name="description" defaultValue={plan.description} required rows={3} />
                  <Textarea label="Fitur Paket" name="features" defaultValue={plan.features ?? ""} rows={6} />
                  <div className="grid gap-4 md:grid-cols-3">
                    <Input label="Badge" name="badge" defaultValue={plan.badge ?? ""} />
                    <Input label="CTA Button" name="cta_label" defaultValue={plan.cta_label ?? "Mulai Project"} />
                    <Input label="Urutan" name="sort_order" type="number" defaultValue={plan.sort_order ?? 0} />
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <label className="flex h-[50px] items-center gap-3 rounded-2xl border border-slate-200 bg-white/85 px-4 text-sm font-bold text-slate-700">
                      <input name="is_active" type="checkbox" defaultChecked={Boolean(plan.is_active)} className="size-4 accent-space-500" />
                      Aktif
                    </label>
                    <label className="flex h-[50px] items-center gap-3 rounded-2xl border border-slate-200 bg-white/85 px-4 text-sm font-bold text-slate-700">
                      <input name="is_highlighted" type="checkbox" defaultChecked={Boolean(plan.is_highlighted)} className="size-4 accent-space-500" />
                      Highlight di pricing
                    </label>
                  </div>

                  <div className="rounded-3xl bg-slate-50 p-4">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Preview fitur</p>
                    <ul className="mt-3 grid gap-2 text-sm text-slate-600">
                      {featureLines(plan.features).map((feature) => (
                        <li key={feature} className="flex gap-2"><span className="text-space-500">✓</span>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button type="submit">Simpan Perubahan</Button>
                  </div>
                </form>

                <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
                  <form action={togglePackage}>
                    <input type="hidden" name="id" value={plan.id} />
                    <input type="hidden" name="next_active" value={plan.is_active ? "false" : "true"} />
                    <Button type="submit" variant="soft">{plan.is_active ? "Sembunyikan" : "Aktifkan"}</Button>
                  </form>
                  <form action={deletePackage}>
                    <input type="hidden" name="id" value={plan.id} />
                    <Button type="submit" variant="secondary" className="text-red-600">Hapus</Button>
                  </form>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
