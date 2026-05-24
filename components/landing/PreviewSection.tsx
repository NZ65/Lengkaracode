import { sampleUpdates } from "@/data/constants";
import { StatusBadge } from "@/components/ui/Badge";

export function PreviewSection() {
  return (
    <section id="preview" className="py-20">
      <div className="container-space">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-space-500">Preview Sistem</p>
          <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">Client tahu progress, admin mudah mengelola.</h2>
          <p className="mt-4 text-slate-600">Tampilan desktop dibuat seperti SaaS dashboard, sedangkan mobile terasa seperti aplikasi PWA.</p>
        </div>

        <div className="overflow-hidden rounded-[2.2rem] border border-white/80 bg-white shadow-soft">
          <div className="grid lg:grid-cols-[260px_1fr_320px]">
            <aside className="hidden bg-space-700 p-6 text-white lg:block">
              <div className="text-2xl font-black">LengkaraCode</div>
              <nav className="mt-12 space-y-3 text-sm font-semibold text-white/70">
                {[
                  "Dashboard",
                  "Projects",
                  "Updates",
                  "Invoices",
                  "Files",
                  "Settings",
                ].map((item, index) => (
                  <div key={item} className={`rounded-2xl px-4 py-3 ${index === 0 ? "bg-white text-space-700" : "hover:bg-white/10"}`}>{item}</div>
                ))}
              </nav>
            </aside>

            <main className="bg-space-50 p-5 md:p-8">
              <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <p className="text-sm font-bold text-slate-500">Client Dashboard</p>
                  <h3 className="text-3xl font-black text-slate-950">Hi, Client 👋</h3>
                </div>
                <div className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-500 shadow-sm">Search project...</div>
              </div>

              <div className="rounded-app bg-white p-6 shadow-sm">
                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                  <div>
                    <p className="text-sm font-bold text-space-500">Website UMKM</p>
                    <h4 className="mt-2 text-3xl font-black text-slate-950">Landing page + katalog produk</h4>
                    <p className="mt-3 max-w-xl text-slate-500">Progress sedang berjalan. Admin akan mengirim preview desain dan file melalui dashboard.</p>
                  </div>
                  <div className="grid size-28 place-items-center rounded-full bg-space-100 text-3xl font-black text-space-600">72%</div>
                </div>
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-3">
                <div className="rounded-app bg-blue-50 p-5"><p className="text-sm font-bold text-slate-500">Project</p><p className="mt-2 text-3xl font-black">2</p></div>
                <div className="rounded-app bg-pink-50 p-5"><p className="text-sm font-bold text-slate-500">Invoice</p><p className="mt-2 text-3xl font-black">1</p></div>
                <div className="rounded-app bg-teal-50 p-5"><p className="text-sm font-bold text-slate-500">Files</p><p className="mt-2 text-3xl font-black">4</p></div>
              </div>
            </main>

            <aside className="bg-white p-5 md:p-8">
              <div className="flex items-center justify-between">
                <h4 className="text-xl font-black text-slate-950">Latest Updates</h4>
                <StatusBadge status="in_progress" />
              </div>
              <div className="mt-6 space-y-4">
                {sampleUpdates.map((update) => (
                  <div key={update.title} className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
                    <p className="text-xs font-bold text-space-500">{update.time}</p>
                    <p className="mt-1 font-black text-slate-950">{update.title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{update.body}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
