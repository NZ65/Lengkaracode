import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/server";

const fallbackItems = [
  {
    title: "Laundry Admin Dashboard",
    description: "Konsep dashboard untuk tracking order, status cucian, nota, dan laporan harian.",
    category: "Web Admin",
    client_name: "Demo Project",
    image_url: "",
    project_url: "",
    tags: "Laundry, Admin, Dashboard",
  },
  {
    title: "Menu Digital UMKM",
    description: "Website katalog produk dengan tombol order WhatsApp untuk usaha makanan dan minuman.",
    category: "Website UMKM",
    client_name: "Demo Project",
    image_url: "",
    project_url: "",
    tags: "Website, UMKM, WhatsApp",
  },
  {
    title: "Digital Asset Pack",
    description: "Aset visual untuk promosi online: poster, thumbnail, video pendek, dan foto produk.",
    category: "Digital Assets",
    client_name: "Demo Project",
    image_url: "",
    project_url: "",
    tags: "Design, Video, Assets",
  },
];

function tagsToArray(tags?: string | null) {
  return String(tags ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 4);
}

export async function PortfolioSection() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("portfolio_items")
    .select("id,title,description,category,client_name,image_url,project_url,tags,sort_order")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false })
    .limit(6);

  const items = data?.length ? data : fallbackItems;

  return (
    <section id="portfolio" className="py-20">
      <div className="container-space">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-space-500">Portfolio</p>
            <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">Showcase project dan konsep digital.</h2>
          </div>
          <p className="max-w-md text-slate-600">Admin bisa mengatur portfolio dari panel. Item yang dipublish akan muncul otomatis di halaman depan.</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {items.map((item, index) => (
            <article key={`${item.title}-${index}`} className="soft-card overflow-hidden rounded-app p-0">
              <div className="h-52 bg-gradient-to-br from-space-100 via-violet-100 to-pink-100 p-4">
                {item.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image_url} alt={item.title} className="h-full w-full rounded-3xl object-cover shadow-sm" />
                ) : (
                  <div className="grid h-full place-items-center rounded-3xl bg-white/60 p-6 text-center">
                    <div>
                      <p className="text-5xl">{index === 0 ? "🧺" : index === 1 ? "🌐" : "📸"}</p>
                      <p className="mt-4 text-sm font-black uppercase tracking-[0.24em] text-space-500">LengkaraCode</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-space-50 px-3 py-1 text-xs font-black text-space-700">{item.category ?? "Project"}</span>
                  {item.client_name ? <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-black text-slate-500">{item.client_name}</span> : null}
                </div>
                <h3 className="mt-5 text-2xl font-black text-slate-950">{item.title}</h3>
                <p className="mt-3 min-h-20 leading-7 text-slate-600">{item.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {tagsToArray(item.tags).map((tag) => (
                    <span key={tag} className="rounded-full border border-slate-100 px-3 py-1 text-xs font-bold text-slate-500">#{tag}</span>
                  ))}
                </div>
                {item.project_url ? (
                  <Button href={item.project_url} variant="soft" className="mt-6 w-full">
                    Lihat Project
                  </Button>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
