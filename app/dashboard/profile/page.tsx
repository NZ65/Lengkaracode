import { redirect } from "next/navigation";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/types";
import { updateClientProfile } from "./actions";

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data } = await supabase
    .from("profiles")
    .select("id,full_name,email,phone,role,business_name,business_type,business_address,notes,created_at,updated_at")
    .eq("id", user.id)
    .single();

  const profile = data as Profile | null;

  return (
    <section>
      <DashboardHeader title="Profile" subtitle="Kelola data akun, WhatsApp, dan identitas bisnis kamu." />

      {params.message ? (
        <div className="mb-6 rounded-3xl border border-green-200 bg-green-50 p-4 text-sm font-bold text-green-700">
          {params.message}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="p-6">
          <h2 className="text-xl font-black text-slate-950">Data Client</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Data ini dipakai admin LengkaraCode untuk memahami kebutuhan project, menghubungi via WhatsApp, dan menyiapkan invoice/file project.
          </p>

          <form action={updateClientProfile} className="mt-6 grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Input label="Nama Lengkap" name="full_name" defaultValue={profile?.full_name ?? ""} placeholder="Nama kamu" required />
              <Input label="Nomor WhatsApp" name="phone" defaultValue={profile?.phone ?? ""} placeholder="08xxxxxxxxxx" required />
            </div>

            <Input label="Email" name="email" defaultValue={profile?.email ?? user.email ?? ""} disabled />

            <div className="grid gap-4 md:grid-cols-2">
              <Input label="Nama Bisnis / Brand" name="business_name" defaultValue={profile?.business_name ?? ""} placeholder="Contoh: Laundry Maju Jaya" />
              <Input label="Jenis Bisnis" name="business_type" defaultValue={profile?.business_type ?? ""} placeholder="Laundry, cafe, toko, jasa, dll" />
            </div>

            <Textarea label="Alamat / Area Bisnis" name="business_address" defaultValue={profile?.business_address ?? ""} placeholder="Kota/area usaha atau alamat singkat..." rows={3} />
            <Textarea label="Catatan Kebutuhan" name="notes" defaultValue={profile?.notes ?? ""} placeholder="Contoh: butuh website, admin laundry, konten promosi, domain, hosting..." rows={4} />

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Button type="submit">Simpan Profile</Button>
              <Button href="/dashboard/request-project" variant="secondary">Request Project</Button>
            </div>
          </form>
        </Card>

        <div className="grid content-start gap-6">
          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">Account Summary</h2>
            <div className="mt-5 grid gap-3 text-sm">
              <div className="rounded-2xl bg-space-50 p-4">
                <p className="text-slate-500">Role</p>
                <p className="mt-1 font-black capitalize text-slate-950">{profile?.role ?? "client"}</p>
              </div>
              <div className="rounded-2xl bg-space-50 p-4">
                <p className="text-slate-500">Email</p>
                <p className="mt-1 break-all font-black text-slate-950">{profile?.email ?? user.email ?? "-"}</p>
              </div>
              <div className="rounded-2xl bg-space-50 p-4">
                <p className="text-slate-500">WhatsApp</p>
                <p className="mt-1 font-black text-slate-950">{profile?.phone || "Belum diisi"}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-black text-slate-950">Mobile PWA</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Di HP, portal client dibuat seperti aplikasi. Client bisa membuka dashboard, project, file, dan profile dengan bottom navigation.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
