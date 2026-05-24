import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { LogoMark } from "@/components/brand/Logo";
import { requireAdmin } from "@/lib/auth/require-admin";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <div className="grid min-h-screen place-items-center bg-grid p-6 text-center lg:hidden">
        <div className="soft-card max-w-md rounded-app p-8">
          <div className="mx-auto flex justify-center"><LogoMark /></div>
          <h1 className="mt-6 text-2xl font-black text-slate-950">Admin panel hanya tersedia di desktop</h1>
          <p className="mt-3 text-slate-500">Silakan buka melalui laptop atau komputer agar tabel, upload file, invoice, dan project management lebih nyaman.</p>
        </div>
      </div>
      <div className="hidden min-h-screen bg-grid text-slate-950 lg:flex">
        <AdminSidebar />
        <main className="min-w-0 flex-1 p-10">{children}</main>
      </div>
    </>
  );
}
