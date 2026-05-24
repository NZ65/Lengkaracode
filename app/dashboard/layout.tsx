import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { MobileBottomNav } from "@/components/dashboard/MobileBottomNav";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-grid text-slate-950 lg:flex">
      <DashboardSidebar />
      <main className="mobile-safe-bottom min-w-0 flex-1 p-4 md:p-8 lg:p-10">{children}</main>
      <MobileBottomNav />
    </div>
  );
}
