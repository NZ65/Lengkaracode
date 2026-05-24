import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate, getProjectTypeLabel, getStatusProgress } from "@/lib/utils";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  const progress = getStatusProgress(project.status);

  return (
    <Link href={`/dashboard/projects/${project.id}`}>
      <Card className="p-5 transition hover:-translate-y-0.5 hover:shadow-floating">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-space-500">{getProjectTypeLabel(project.type)}</p>
            <h3 className="mt-2 text-xl font-black text-slate-950">{project.title}</h3>
            <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">{project.description}</p>
          </div>
          <StatusBadge status={project.status} />
        </div>
        <div className="mt-5 flex items-center justify-between text-xs font-bold text-slate-400">
          <span>Deadline: {formatDate(project.deadline)}</span>
          <span>{progress}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-space-100">
          <div className="h-full rounded-full bg-gradient-to-r from-space-500 to-accent-blue" style={{ width: `${progress}%` }} />
        </div>
      </Card>
    </Link>
  );
}
