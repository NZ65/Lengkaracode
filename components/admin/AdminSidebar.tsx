import { Logo } from "@/components/brand/Logo";
import Link from "next/link";
import { adminNav } from "@/data/constants";
import { logout } from "@/app/(auth)/logout/actions";
import { Button } from "@/components/ui/Button";

export function AdminSidebar() {
  return (
    <aside className="min-h-screen w-72 shrink-0 bg-space-800 p-5 text-white shadow-soft">
      <Logo href="/admin" textClassName="text-white" markClassName="shadow-none" />
      <p className="mt-2 pl-14 text-xs font-bold uppercase tracking-[0.25em] text-white/45">Admin Panel</p>

      <nav className="mt-10 grid gap-2">
        {adminNav.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${
              index === 0 ? "bg-white text-space-700" : "text-white/65 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span className="grid size-7 place-items-center rounded-xl bg-white/10">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-10 rounded-3xl bg-white/10 p-4">
        <p className="text-sm font-black">Desktop Only</p>
        <p className="mt-1 text-xs leading-5 text-white/60">Admin panel dioptimalkan untuk laptop/PC.</p>
      </div>

      <form action={logout} className="mt-5">
        <Button type="submit" variant="secondary" className="w-full border-white/20 bg-white/10 text-white hover:bg-white/20">
          Logout
        </Button>
      </form>
    </aside>
  );
}
