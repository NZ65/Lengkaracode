import Link from "next/link";
import { mobileClientNav } from "@/data/constants";

export function MobileBottomNav() {
  return (
    <nav className="fixed inset-x-4 bottom-4 z-50 rounded-[1.8rem] border border-white/80 bg-white/90 px-3 py-3 shadow-soft backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-5 gap-1">
        {mobileClientNav.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-bold transition ${
              index === 0 ? "bg-space-500 text-white" : "text-slate-500 hover:bg-space-50 hover:text-space-600"
            }`}
          >
            <span className="text-base leading-none">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
