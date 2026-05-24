"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createNotification } from "@/lib/notifications/create";

function getString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export async function sendClientMessage(formData: FormData) {
  const supabase = await createClient();
  const projectId = getString(formData, "project_id");
  const body = getString(formData, "body");
  const redirectTo = getString(formData, "redirect_to") || `/dashboard/messages?project=${projectId}`;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");
  if (!projectId || !body) redirect(redirectTo);

  const { data: project } = await supabase
    .from("projects")
    .select("id,client_id")
    .eq("id", projectId)
    .single();

  if (!project || project.client_id !== user.id) redirect("/dashboard/messages");

  await supabase.from("messages").insert({
    project_id: projectId,
    sender_id: user.id,
    receiver_id: null,
    body,
  });

  revalidatePath("/dashboard/messages");
  revalidatePath(`/dashboard/projects/${projectId}`);
  redirect(redirectTo);
}

export async function sendAdminMessage(formData: FormData) {
  const supabase = await createClient();
  const projectId = getString(formData, "project_id");
  const clientId = getString(formData, "client_id");
  const body = getString(formData, "body");
  const redirectTo = getString(formData, "redirect_to") || `/admin/messages?project=${projectId}`;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") redirect("/dashboard");
  if (!projectId || !clientId || !body) redirect(redirectTo);

  await supabase.from("messages").insert({
    project_id: projectId,
    sender_id: user.id,
    receiver_id: clientId,
    body,
  });

  await createNotification(supabase, {
    userId: clientId,
    actorId: user.id,
    projectId,
    title: "Pesan baru dari admin",
    body,
    type: "message",
    actionUrl: `/dashboard/messages?project=${projectId}`,
    sendEmail: true,
    sendWhatsapp: true,
  });

  revalidatePath("/admin/messages");
  revalidatePath(`/admin/projects/${projectId}`);
  revalidatePath(`/dashboard/projects/${projectId}`);
  revalidatePath("/dashboard/messages");
  redirect(redirectTo);
}
