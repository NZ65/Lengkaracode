import { AdminHeader } from "@/components/admin/AdminHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { createClient } from "@/lib/supabase/server";
import { createService, deleteService, toggleService, updateService } from "./actions";

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  const { data: services } = await supabase
    .from("services")
    .select("id,title,description,icon,category,price_label,sort_order,is_active,created_at,updated_at")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <section>
      <AdminHeader title="Services" subtitle="Kelola layanan yang tampil di landing page LengkaraCode." />

      {params.message ? (
        <div className="mb-6 rounded-3xl border border-green-200 bg-green-50 p-4 text-sm font-bold text-green-700">
          {params.message}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <Card className="p-6">
          <h2 className="text-xl font-black text-slate-950">Tambah Layanan</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Layanan aktif akan muncul di halaman depan. Gunakan icon emoji supaya cepat dan ringan untuk MVP.
          </p>

          <form action={createService} className="mt-6 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-[90px_1fr]">
              <Input label="Icon" name="icon" placeholder="🌐" defaultValue="🌐" />
              <Input label="Judul" name="title" placeholder="Website UMKM" required />
            </div>
            <Input label="Kategori" name="category" placeholder="Web Development" defaultValue="Web Development" />
            <Textarea label="Deskripsi" name="description" placeholder="Profil usaha, katalog, landing page, domain, dan hosting." required />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Harga" name="price_label" placeholder="Mulai Rp300K" />
              <Input label="Urutan" name="sort_order" type="number" defaultValue="0" />
            </div>
            <label className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-space-50 p-4 text-sm font-bold text-slate-700">
              <input name="is_active" type="checkbox" defaultChecked className="size-4 accent-space-500" />
              Tampilkan di halaman depan
            </label>
            <Button type="submit">Tambah Layanan</Button>
          </form>
        </Card>

        <div className="grid content-start gap-5">
          {(services ?? []).length === 0 ? (
            <Card className="p-8 text-slate-500">Belum ada layanan. Tambahkan layanan pertama dari form di samping.</Card>
          ) : (
            services?.map((service) => (
              <Card key={service.id} className="p-6">
                <form action={updateService} className="grid gap-4">
                  <input type="hidden" name="id" value={service.id} />
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="grid size-12 place-items-center rounded-2xl bg-space-50 text-2xl">{service.icon ?? "✦"}</span>
                        <div>
                          <p className="text-xs font-black uppercase tracking-[0.25em] text-space-500">{service.category ?? "Service"}</p>
                          <h3 className="text-2xl font-black text-slate-950">{service.title}</h3>
                        </div>
                      </div>
                      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">{service.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full px-3 py-1 text-xs font-black ${service.is_active ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                        {service.is_active ? "Active" : "Hidden"}
                      </span>
                      {service.price_label ? <span className="rounded-full bg-space-50 px-3 py-1 text-xs font-black text-space-700">{service.price_label}</span> : null}
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-[90px_1fr_1fr]">
                    <Input label="Icon" name="icon" defaultValue={service.icon ?? "✦"} />
                    <Input label="Judul" name="title" defaultValue={service.title} required />
                    <Input label="Kategori" name="category" defaultValue={service.category ?? "Digital Service"} />
                  </div>
                  <Textarea label="Deskripsi" name="description" defaultValue={service.description} required rows={3} />
                  <div className="grid gap-4 md:grid-cols-3">
                    <Input label="Harga" name="price_label" defaultValue={service.price_label ?? ""} />
                    <Input label="Urutan" name="sort_order" type="number" defaultValue={service.sort_order ?? 0} />
                    <label className="grid gap-2 text-sm font-medium text-slate-700">
                      <span>Status</span>
                      <span className="flex h-[50px] items-center gap-3 rounded-2xl border border-slate-200 bg-white/85 px-4">
                        <input name="is_active" type="checkbox" defaultChecked={Boolean(service.is_active)} className="size-4 accent-space-500" />
                        Aktif
                      </span>
                    </label>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button type="submit">Simpan Perubahan</Button>
                  </div>
                </form>

                <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
                  <form action={toggleService}>
                    <input type="hidden" name="id" value={service.id} />
                    <input type="hidden" name="next_active" value={service.is_active ? "false" : "true"} />
                    <Button type="submit" variant="soft">{service.is_active ? "Sembunyikan" : "Aktifkan"}</Button>
                  </form>
                  <form action={deleteService}>
                    <input type="hidden" name="id" value={service.id} />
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
