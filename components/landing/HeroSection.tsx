import { LogoMark } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";

function PhonePreview() {
  return (
    <div className="mx-auto w-full max-w-[340px] rounded-[2.6rem] border-[10px] border-white bg-white p-4 shadow-soft">
      <div className="mx-auto mb-5 h-7 w-28 rounded-full bg-slate-950" />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LogoMark className="size-11 rounded-full" />
          <div>
            <p className="text-xs text-slate-400">Hello, Client!</p>
            <p className="text-sm font-black text-slate-900">Project Portal</p>
          </div>
        </div>
        <div className="flex gap-2">
          <span className="grid size-10 place-items-center rounded-2xl bg-slate-50">⌕</span>
          <span className="grid size-10 place-items-center rounded-2xl bg-slate-50">◔</span>
        </div>
      </div>

      <div className="mt-5 rounded-[1.8rem] bg-gradient-to-br from-space-400 to-accent-purple p-5 text-white">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold">Project Progress</p>
          <span className="rounded-full bg-white/20 px-2 py-1 text-xs">Live</span>
        </div>
        <p className="mt-4 text-5xl font-black">72%</p>
        <p className="mt-1 text-sm text-white/80">Website UMKM • In Progress</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {[
          ["Projects", "2", "bg-blue-50"],
          ["Invoice", "1", "bg-pink-50"],
          ["Files", "4", "bg-teal-50"],
          ["Messages", "3", "bg-amber-50"],
        ].map(([label, value, bg]) => (
          <div key={label} className={`rounded-[1.5rem] ${bg} p-4`}>
            <p className="text-xs font-semibold text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-black text-slate-950">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-[1.5rem] bg-slate-50 p-4">
        <p className="text-xs font-bold text-slate-500">Latest Update</p>
        <p className="mt-1 text-sm font-bold text-slate-900">Desain homepage sedang dibuat</p>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-grid py-16 md:py-24">
      <div className="absolute -left-20 top-20 size-80 rounded-full bg-accent-pink/30 blur-3xl" />
      <div className="absolute right-0 top-16 size-96 rounded-full bg-accent-blue/25 blur-3xl" />

      <div className="container-space relative grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <div className="mb-6 inline-flex rounded-full border border-space-200 bg-white/70 px-4 py-2 text-sm font-bold text-space-700 shadow-sm">
            Client portal + web admin + digital assets
          </div>
          <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl">
            Kelola Project Website & Digital Asset dalam Satu Dashboard
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            LengkaraCode membantu bisnis kecil membuat website, web admin, desain, video, domain, hosting, dan aset digital. Client bisa request project, pantau progress, lihat invoice, dan download file hasil kerja.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/register">Daftar Akun Client</Button>
            <Button href="#preview" variant="secondary">Lihat Preview Sistem</Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <StatusBadge status="pending" />
            <StatusBadge status="in_progress" />
            <StatusBadge status="waiting_review" />
            <StatusBadge status="completed" />
          </div>
        </div>

        <PhonePreview />
      </div>
    </section>
  );
}
