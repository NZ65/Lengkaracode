import { sendEmailNotification } from "@/lib/notifications/email";
import { sendFonnteMessage } from "@/lib/notifications/fonnte";

export type NotificationType = "project_update" | "status" | "invoice" | "file" | "message" | "system";

export interface CreateNotificationInput {
  userId: string;
  actorId?: string | null;
  projectId?: string | null;
  title: string;
  body?: string | null;
  type?: NotificationType;
  actionUrl?: string | null;
  sendEmail?: boolean;
  sendWhatsapp?: boolean;
}

function buildHtml(title: string, body?: string | null, actionUrl?: string | null) {
  const safeBody = body || "Ada update baru di akun LengkaraCode kamu.";
  const action = actionUrl ? `<p><a href="${actionUrl}">Buka dashboard LengkaraCode</a></p>` : "";
  return `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111827">
      <h2>${title}</h2>
      <p>${safeBody}</p>
      ${action}
      <p style="color:#6b7280;font-size:13px">LengkaraCode Client Portal</p>
    </div>
  `;
}

function buildWhatsappMessage(title: string, body?: string | null, actionUrl?: string | null) {
  const lines = [`*LengkaraCode*`, "", title];
  if (body) lines.push("", body);
  if (actionUrl) lines.push("", `Cek dashboard: ${actionUrl}`);
  return lines.join("\n");
}

export async function createNotification(supabase: any, input: CreateNotificationInput) {
  const { data: notification, error } = await supabase
    .from("notifications")
    .insert({
      user_id: input.userId,
      actor_id: input.actorId ?? null,
      project_id: input.projectId ?? null,
      title: input.title,
      body: input.body ?? null,
      type: input.type ?? "system",
      action_url: input.actionUrl ?? null,
    })
    .select("id")
    .single();

  if (error) return { ok: false, error };

  const { data: profile } = await supabase
    .from("profiles")
    .select("email, phone")
    .eq("id", input.userId)
    .single();

  const delivery: Record<string, unknown> = {};
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  const actionUrl = input.actionUrl?.startsWith("http") ? input.actionUrl : `${siteUrl}${input.actionUrl ?? "/dashboard/notifications"}`;

  if (input.sendEmail && profile?.email) {
    delivery.email = await sendEmailNotification({
      to: profile.email,
      subject: input.title,
      html: buildHtml(input.title, input.body, actionUrl),
      text: `${input.title}\n\n${input.body ?? ""}\n\n${actionUrl}`,
    });
  }

  if (input.sendWhatsapp && profile?.phone) {
    delivery.whatsapp = await sendFonnteMessage({
      target: profile.phone,
      message: buildWhatsappMessage(input.title, input.body, actionUrl),
    });
  }

  if (Object.keys(delivery).length > 0 && notification?.id) {
    await supabase
      .from("notifications")
      .update({ delivery_status: delivery })
      .eq("id", notification.id);
  }

  return { ok: true, notificationId: notification?.id, delivery };
}
