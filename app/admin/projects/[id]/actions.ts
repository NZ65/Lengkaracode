"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createNotification } from "@/lib/notifications/create";
import type { ProjectStatus, ProjectUpdateType } from "@/types";

export async function updateProjectStatus(formData: FormData) {
  const supabase = await createClient();
  const projectId = String(formData.get("project_id") ?? "");
  const clientId = String(formData.get("client_id") ?? "");
  const oldStatus = String(formData.get("old_status") ?? "pending") as ProjectStatus;
  const newStatus = String(formData.get("new_status") ?? "pending") as ProjectStatus;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !projectId || !clientId) redirect("/login");

  const { error } = await supabase.from("projects").update({ status: newStatus, updated_at: new Date().toISOString() }).eq("id", projectId);

  if (!error) {
    await supabase.from("project_updates").insert({
      project_id: projectId,
      client_id: clientId,
      title: "Status project diperbarui",
      body: `Status project berubah dari ${oldStatus} menjadi ${newStatus}.`,
      type: "status",
      old_status: oldStatus,
      new_status: newStatus,
      created_by: user.id,
    });

    await createNotification(supabase, {
      userId: clientId,
      actorId: user.id,
      projectId,
      title: "Status project diperbarui",
      body: `Status project kamu berubah dari ${oldStatus} menjadi ${newStatus}.`,
      type: "status",
      actionUrl: `/dashboard/projects/${projectId}`,
      sendEmail: true,
    });
  }

  revalidatePath(`/admin/projects/${projectId}`);
  revalidatePath(`/dashboard/projects/${projectId}`);
  redirect(`/admin/projects/${projectId}`);
}

export async function createProjectUpdate(formData: FormData) {
  const supabase = await createClient();
  const projectId = String(formData.get("project_id") ?? "");
  const clientId = String(formData.get("client_id") ?? "");
  const title = String(formData.get("title") ?? "");
  const body = String(formData.get("body") ?? "");
  const type = String(formData.get("type") ?? "note") as ProjectUpdateType;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !projectId || !clientId) redirect("/login");

  await supabase.from("project_updates").insert({
    project_id: projectId,
    client_id: clientId,
    title,
    body,
    type,
    created_by: user.id,
  });

  await createNotification(supabase, {
    userId: clientId,
    actorId: user.id,
    projectId,
    title: title || "Update baru dari admin",
    body: body || "Ada update baru untuk project kamu.",
    type: "project_update",
    actionUrl: `/dashboard/projects/${projectId}`,
    sendEmail: true,
  });

  revalidatePath(`/admin/projects/${projectId}`);
  revalidatePath(`/dashboard/projects/${projectId}`);
  redirect(`/admin/projects/${projectId}`);
}

export async function createInvoice(formData: FormData) {
  const supabase = await createClient();
  const projectId = String(formData.get("project_id") ?? "");
  const clientId = String(formData.get("client_id") ?? "");
  const amount = Number(formData.get("amount") ?? 0);
  const dueDate = String(formData.get("due_date") ?? "") || null;
  const notes = String(formData.get("notes") ?? "");
  const invoiceNumber = `INV-${Date.now()}`;

  if (!projectId || !clientId) redirect("/admin/projects");

  const { error } = await supabase.from("invoices").insert({
    project_id: projectId,
    client_id: clientId,
    invoice_number: invoiceNumber,
    title: "Invoice Project",
    subtotal: amount,
    discount: 0,
    tax: 0,
    amount,
    status: "sent",
    due_date: dueDate,
    notes,
  });

  if (!error) {
    const currentUser = (await supabase.auth.getUser()).data.user;
    await supabase.from("project_updates").insert({
      project_id: projectId,
      client_id: clientId,
      title: "Invoice baru dibuat",
      body: `${invoiceNumber} sebesar ${amount} sudah ditambahkan ke project.`,
      type: "invoice",
      created_by: currentUser?.id,
    });

    await createNotification(supabase, {
      userId: clientId,
      actorId: currentUser?.id,
      projectId,
      title: "Invoice baru dibuat",
      body: `${invoiceNumber} sebesar ${amount} sudah ditambahkan ke project kamu.`,
      type: "invoice",
      actionUrl: "/dashboard/invoices",
      sendEmail: true,
      sendWhatsapp: true,
    });
  }

  revalidatePath(`/admin/projects/${projectId}`);
  revalidatePath(`/dashboard/projects/${projectId}`);
  redirect(`/admin/projects/${projectId}`);
}
