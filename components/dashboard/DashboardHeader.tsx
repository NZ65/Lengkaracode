import { LogoMark } from "@/components/brand/Logo";
import Link from "next/link";

export function DashboardHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.25em] text-space-500">Client Portal</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950 md:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-slate-500">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-400 shadow-sm md:block">Search project...</div>
        <Link href="/dashboard/notifications" className="grid size-12 place-items-center rounded-2xl bg-white text-lg shadow-sm transition hover:-translate-y-0.5 hover:shadow-floating">
          🔔
        </Link>
        <LogoMark className="size-12 rounded-2xl" />
      </div>
    </div>
  );
}
