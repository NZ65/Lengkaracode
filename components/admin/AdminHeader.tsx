import Link from "next/link";

export function AdminHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-8 flex items-center justify-between gap-5">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.3em] text-space-500">LengkaraCode Admin</p>
        <h1 className="mt-3 text-3xl font-black text-slate-950 md:text-4xl">{title}</h1>
        <p className="mt-2 text-slate-500">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-400 shadow-sm">Search client/project...</div>
        <Link href="/admin/notifications" className="grid size-12 place-items-center rounded-2xl bg-white text-lg shadow-sm transition hover:-translate-y-0.5 hover:shadow-floating">
          🔔
        </Link>
        <div className="grid size-12 place-items-center rounded-2xl bg-space-500 font-black text-white shadow-floating">AD</div>
      </div>
    </div>
  );
}
