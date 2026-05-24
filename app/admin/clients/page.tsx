import Link from "next/link";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Card } from "@/components/ui/Card";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/types";

export default async function ClientsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("id,full_name,email,phone,role,business_name,business_type,business_address,notes,created_at")
    .eq("role", "client")
    .order("created_at", { ascending: false });

  const clients = (data ?? []) as Profile[];

  return (
    <section>
      <AdminHeader title="Clients / Users" subtitle="Lihat akun client, WhatsApp, dan data bisnis yang sudah diisi dari profile mereka." />

      <Card className="overflow-hidden p-0">
        <div className="grid border-b border-slate-100 bg-white/80 px-5 py-4 text-xs font-black uppercase tracking-[0.2em] text-slate-400 md:grid-cols-[1.2fr_1fr_1fr_0.8fr]">
          <span>Client</span>
          <span>Business</span>
          <span>Contact</span>
          <span>Role</span>
        </div>

        {clients.length ? (
          <div className="divide-y divide-slate-100">
            {clients.map((client) => (
              <div key={client.id} className="grid gap-3 px-5 py-5 text-sm md:grid-cols-[1.2fr_1fr_1fr_0.8fr] md:items-center">
                <div>
                  <p className="font-black text-slate-950">{client.full_name || "Client"}</p>
                  <p className="mt-1 break-all text-slate-500">{client.email || "-"}</p>
                </div>
                <div>
                  <p className="font-bold text-slate-700">{client.business_name || "-"}</p>
                  <p className="mt-1 text-slate-500">{client.business_type || "Belum diisi"}</p>
                </div>
                <div>
                  {client.phone ? (
                    <Link href={`https://wa.me/${client.phone.replace(/^0/, "62")}`} target="_blank" className="font-bold text-space-700 hover:text-space-900">
                      {client.phone}
                    </Link>
                  ) : (
                    <span className="text-slate-400">Belum ada WhatsApp</span>
                  )}
                </div>
                <div>
                  <span className="rounded-full bg-space-50 px-3 py-1 text-xs font-black capitalize text-space-700">{client.role}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-slate-500">Belum ada client yang mendaftar.</div>
        )}
      </Card>
    </section>
  );
}
