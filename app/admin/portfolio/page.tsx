import { AdminHeader } from "@/components/admin/AdminHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { createClient } from "@/lib/supabase/server";
import { createPortfolioItem, deletePortfolioItem, togglePortfolioItem, updatePortfolioItem } from "./actions";

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  const { data: items } = await supabase
    .from("portfolio_items")
    .select("id,title,description,category,client_name,image_url,project_url,tags,sort_order,is_published,created_at,updated_at")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <section>
      <AdminHeader title="Portfolio" subtitle="Kelola project showcase yang tampil di halaman depan LengkaraCode." />

      {params.message ? (
        <div className="mb-6 rounded-3xl border border-green-200 bg-green-50 p-4 text-sm font-bold text-green-700">
          {params.message}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <Card className="p-6">
          <h2 className="text-xl font-black text-slate-950">Tambah Portfolio</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Gunakan untuk showcase dummy atau real project: website UMKM, web admin laundry, desain, video, atau digital assets.
          </p>

          <form action={createPortfolioItem} className="mt-6 grid gap-4">
            <Input label="Judul" name="title" placeholder="Website Coffee Shop" required />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Kategori" name="category" defaultValue="Website" placeholder="Website" />
              <Input label="Client / Brand" name="client_name" placeholder="Kopi Lokal" />
            </div>
            <Textarea label="Deskripsi" name="description" placeholder="Landing page modern dengan katalog produk dan tombol WhatsApp." />
            <Input label="Image URL" name="image_url" placeholder="https://..." />
            <Input label="Project URL" name="project_url" placeholder="https://..." />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Tags" name="tags" placeholder="Website, UMKM, WhatsApp" />
              <Input label="Urutan" name="sort_order" type="number" defaultValue="0" />
            </div>
            <label className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-space-50 p-4 text-sm font-bold text-slate-700">
              <input name="is_published" type="checkbox" defaultChecked className="size-4 accent-space-500" />
              Publikasikan di halaman depan
            </label>
            <Button type="submit">Tambah Portfolio</Button>
          </form>
        </Card>

        <div className="grid content-start gap-5">
          {(items ?? []).length === 0 ? (
            <Card className="p-8 text-slate-500">Belum ada portfolio. Tambahkan item pertama dari form di samping.</Card>
          ) : (
            items?.map((item) => (
              <Card key={item.id} className="overflow-hidden p-0">
                <div className="grid md:grid-cols-[240px_1fr]">
                  <div className="min-h-52 bg-gradient-to-br from-space-100 via-violet-100 to-pink-100 p-5">
                    {item.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.image_url} alt={item.title} className="h-full min-h-44 w-full rounded-3xl object-cover shadow-sm" />
                    ) : (
                      <div className="grid h-full min-h-44 place-items-center rounded-3xl bg-white/60 text-center text-sm font-black text-space-500">
                        Portfolio Preview
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.25em] text-space-500">{item.category ?? "Portfolio"}</p>
                        <h3 className="mt-1 text-2xl font-black text-slate-950">{item.title}</h3>
                        {item.client_name ? <p className="mt-1 text-sm font-bold text-slate-500">Client: {item.client_name}</p> : null}
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-black ${item.is_published ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                        {item.is_published ? "Published" : "Draft"}
                      </span>
                    </div>

                    <form action={updatePortfolioItem} className="mt-6 grid gap-4">
                      <input type="hidden" name="id" value={item.id} />
                      <div className="grid gap-4 md:grid-cols-2">
                        <Input label="Judul" name="title" defaultValue={item.title} required />
                        <Input label="Kategori" name="category" defaultValue={item.category ?? "Website"} />
                      </div>
                      <Input label="Client / Brand" name="client_name" defaultValue={item.client_name ?? ""} />
                      <Textarea label="Deskripsi" name="description" defaultValue={item.description ?? ""} rows={3} />
                      <div className="grid gap-4 md:grid-cols-2">
                        <Input label="Image URL" name="image_url" defaultValue={item.image_url ?? ""} />
                        <Input label="Project URL" name="project_url" defaultValue={item.project_url ?? ""} />
                      </div>
                      <div className="grid gap-4 md:grid-cols-3">
                        <Input label="Tags" name="tags" defaultValue={item.tags ?? ""} />
                        <Input label="Urutan" name="sort_order" type="number" defaultValue={item.sort_order ?? 0} />
                        <label className="grid gap-2 text-sm font-medium text-slate-700">
                          <span>Status</span>
                          <span className="flex h-[50px] items-center gap-3 rounded-2xl border border-slate-200 bg-white/85 px-4">
                            <input name="is_published" type="checkbox" defaultChecked={Boolean(item.is_published)} className="size-4 accent-space-500" />
                            Published
                          </span>
                        </label>
                      </div>
                      <Button type="submit">Simpan Perubahan</Button>
                    </form>

                    <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
                      <form action={togglePortfolioItem}>
                        <input type="hidden" name="id" value={item.id} />
                        <input type="hidden" name="next_published" value={item.is_published ? "false" : "true"} />
                        <Button type="submit" variant="soft">{item.is_published ? "Jadikan Draft" : "Publish"}</Button>
                      </form>
                      <form action={deletePortfolioItem}>
                        <input type="hidden" name="id" value={item.id} />
                        <Button type="submit" variant="secondary" className="text-red-600">Hapus</Button>
                      </form>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
