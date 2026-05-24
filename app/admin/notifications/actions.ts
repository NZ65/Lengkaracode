"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createNotification } from "@/lib/notifications/create";
import { createClient } from "@/lib/supabase/server";

function getString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

async function ensureAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") redirect("/dashboard");

  return { supabase, user };
}

function adminRedirect(message: string) {
  redirect(`/admin/notifications?message=${encodeURIComponent(message)}`);
}

export async function createManualNotification(formData: FormData) {
  const { supabase, user } = await ensureAdmin();
  const clientId = getString(formData, "client_id");
  const projectId = getString(formData, "project_id") || null;
  const title = getString(formData, "title");
  const body = getString(formData, "body");
  const sendEmail = formData.get("send_email") === "on";
  const sendWhatsapp = formData.get("send_whatsapp") === "on";

  if (!clientId || !title) adminRedirect("Client dan judul notifikasi wajib diisi");

  const actionUrl = projectId ? `/dashboard/projects/${projectId}` : "/dashboard/notifications";

  const result = await createNotification(supabase, {
    userId: clientId,
    actorId: user.id,
    projectId,
    title,
    body,
    type: "system",
    actionUrl,
    sendEmail,
    sendWhatsapp,
  });

  if (!result.ok) adminRedirect("Gagal membuat notifikasi");

  revalidatePath("/admin/notifications");
  revalidatePath("/dashboard/notifications");
  adminRedirect("Notifikasi berhasil dibuat");
}
