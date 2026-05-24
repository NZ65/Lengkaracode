import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn, formatDate } from "@/lib/utils";
import type { NotificationItem } from "@/types";

const typeLabels: Record<string, string> = {
  project_update: "Project Update",
  status: "Status",
  invoice: "Invoice",
  file: "File",
  message: "Message",
  system: "System",
};

const typeIcons: Record<string, string> = {
  project_update: "▦",
  status: "↻",
  invoice: "◴",
  file: "⇩",
  message: "✉",
  system: "✦",
};

export function NotificationList({ notifications }: { notifications: NotificationItem[] }) {
  if (notifications.length === 0) {
    return (
      <Card className="text-center">
        <div className="mx-auto grid size-14 place-items-center rounded-3xl bg-space-50 text-2xl">🔔</div>
        <h3 className="mt-4 text-xl font-black text-slate-950">Belum ada notifikasi</h3>
        <p className="mt-2 text-sm text-slate-500">Update project, invoice, file, dan pesan akan muncul di sini.</p>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {notifications.map((item) => {
        const content = (
          <Card
            className={cn(
              "flex gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-floating",
              !item.is_read && "border-space-200 bg-space-50/70",
            )}
          >
            <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-xl shadow-sm">
              {typeIcons[item.type] ?? "✦"}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-black text-slate-950">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">{item.body}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {!item.is_read && <span className="size-2 rounded-full bg-space-500" aria-label="Unread" />}
                  <Badge className="border-space-100 bg-white text-space-700">{typeLabels[item.type] ?? item.type}</Badge>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
                <span>{formatDate(item.created_at)}</span>
                {item.projects?.title && <span>• {item.projects.title}</span>}
                {item.is_read ? <span>• Sudah dibaca</span> : <span className="text-space-600">• Baru</span>}
              </div>
            </div>
          </Card>
        );

        return item.action_url ? (
          <Link key={item.id} href={item.action_url} className="block">
            {content}
          </Link>
        ) : (
          <div key={item.id}>{content}</div>
        );
      })}
    </div>
  );
}
