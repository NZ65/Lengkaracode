import { Logo } from "@/components/brand/Logo";
import { publicNav } from "@/data/constants";
import { Button } from "@/components/ui/Button";

export function PublicNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-space-100/80 backdrop-blur-xl">
      <div className="container-space flex h-20 items-center justify-between gap-5">
        <Logo />

        <nav className="hidden items-center gap-2 lg:flex">
          {publicNav.map((item) => (
            <a key={item.href} href={item.href} className="rounded-2xl px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white/70 hover:text-space-700">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button href="/login" variant="ghost" className="hidden sm:inline-flex">Login</Button>
          <Button href="/register">Daftar</Button>
        </div>
      </div>
    </header>
  );
}
