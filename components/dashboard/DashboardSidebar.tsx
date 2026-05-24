import { Logo } from "@/components/brand/Logo";
import Link from "next/link";
import { clientNav } from "@/data/constants";
import { logout } from "@/app/(auth)/logout/actions";
import { Button } from "@/components/ui/Button";

export function DashboardSidebar() {
  return (
    <aside className="hidden min-h-screen w-72 shrink-0 border-r border-white/80 bg-white/80 p-5 shadow-soft backdrop-blur-xl lg:block">
      <Logo />

      <nav className="mt-10 grid gap-2">
        {clientNav.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${
              index === 0 ? "bg-space-500 text-white shadow-floating" : "text-slate-500 hover:bg-space-50 hover:text-space-700"
            }`}
          >
            <span className="grid size-7 place-items-center rounded-xl bg-white/20">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-10 rounded-3xl bg-space-50 p-4">
        <p className="text-sm font-black text-slate-950">Mobile PWA Ready</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">Client bisa install portal seperti aplikasi di HP.</p>
      </div>

      <form action={logout} className="mt-5">
        <Button type="submit" variant="secondary" className="w-full">
          Logout
        </Button>
      </form>
    </aside>
  );
}
