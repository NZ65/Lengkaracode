import { StatusBadge } from "@/components/ui/Badge";
import { getStatusProgress } from "@/lib/utils";
import type { ProjectStatus } from "@/types";

export function ProjectProgress({ status }: { status: ProjectStatus }) {
  const progress = getStatusProgress(status);

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-black text-slate-950">Progress Project</p>
        <StatusBadge status={status} />
      </div>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-space-100">
        <div className="h-full rounded-full bg-gradient-to-r from-space-500 to-accent-blue" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-2 text-right text-sm font-black text-space-700">{progress}%</p>
    </div>
  );
}
