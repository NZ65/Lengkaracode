import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { NotificationItem } from "@/types";

export function NotificationSummaryCard({ notifications }: { notifications: NotificationItem[] }) {
  const unreadCount = notifications.filter((item) => !item.is_read).length;

  return (
    <Card className="bg-gradient-to-br from-space-500 to-violet-500 text-white">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.24em] text-white/70">Notification Center</p>
          <h2 className="mt-3 text-3xl font-black">{unreadCount} update baru</h2>
          <p className="mt-2 text-sm leading-6 text-white/75">
            Project update, invoice, file, dan pesan admin akan masuk ke sini dulu sebelum dikirim via email/WhatsApp.
          </p>
        </div>
        <div className="grid size-16 shrink-0 place-items-center rounded-[1.4rem] bg-white/20 text-3xl">🔔</div>
      </div>

      <div className="mt-5">
        <Button href="/dashboard/notifications" variant="secondary" className="border-white/20 bg-white/95 text-space-700 hover:bg-white">
          Buka Notifikasi
        </Button>
      </div>
    </Card>
  );
}
