import { Badge } from "@/components/ui/Badge";
import { formatDate, getStatusLabel, getUpdateTypeLabel } from "@/lib/utils";
import type { ProjectUpdate } from "@/types";

export function ProjectTimeline({ updates }: { updates: ProjectUpdate[] }) {
  if (updates.length === 0) {
    return (
      <div className="rounded-[1.75rem] bg-space-50 p-5 text-sm leading-6 text-slate-500">
        Belum ada update. Nanti semua progress, catatan admin, file, dan invoice akan muncul di sini.
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {updates.map((update) => (
        <article key={update.id} className="relative rounded-[1.75rem] border border-space-100 bg-white p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-2xl bg-space-100 text-space-700">•</span>
              <div>
                <h3 className="font-black text-slate-950">{update.title}</h3>
                <p className="text-xs font-semibold text-slate-400">{formatDate(update.created_at)}</p>
              </div>
            </div>
            <Badge className="border-space-200 bg-space-50 text-space-700">{getUpdateTypeLabel(update.type)}</Badge>
          </div>

          {update.body ? <p className="mt-4 text-sm leading-6 text-slate-500">{update.body}</p> : null}

          {update.type === "status" && update.new_status ? (
            <p className="mt-4 rounded-2xl bg-slate-50 p-3 text-sm font-bold text-slate-600">
              Status: {update.old_status ? `${getStatusLabel(update.old_status)} → ` : ""}{getStatusLabel(update.new_status)}
            </p>
          ) : null}
        </article>
      ))}
    </div>
  );
}
