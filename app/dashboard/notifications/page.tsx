import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { NotificationList } from "@/components/notifications/NotificationList";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { createClient } from "@/lib/supabase/server";
import type { NotificationItem } from "@/types";
import { markAllNotificationsRead } from "./actions";

export default async function ClientNotificationsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data } = user
    ? await supabase
        .from("notifications")
        .select("id,user_id,actor_id,project_id,title,body,type,action_url,is_read,read_at,delivery_status,created_at,projects(id,title,status)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(50)
    : { data: [] };

  const notifications = (data ?? []) as unknown as NotificationItem[];
  const unreadCount = notifications.filter((item) => !item.is_read).length;

  return (
    <section>
      <DashboardHeader
        title="Notifications"
        subtitle="Semua update project, invoice, file, pesan, email, dan WhatsApp disatukan di sini."
      />

      <Card className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-bold text-slate-500">Unread Notification</p>
          <h2 className="mt-1 text-3xl font-black text-slate-950">{unreadCount}</h2>
          <p className="mt-2 text-sm text-slate-500">
            In-app notification aktif. Email dan WhatsApp akan mengikuti pengaturan admin.
          </p>
        </div>

        <form action={markAllNotificationsRead}>
          <Button type="submit" variant="secondary">Tandai semua dibaca</Button>
        </form>
      </Card>

      <NotificationList notifications={notifications} />
    </section>
  );
}
