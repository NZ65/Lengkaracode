import Link from "next/link";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate, getProjectTypeLabel } from "@/lib/utils";
import type { Project } from "@/types";

export function AdminProjectTable({ projects }: { projects: Project[] }) {
  return (
    <div className="overflow-hidden rounded-app border border-white/80 bg-white shadow-soft">
      <table className="w-full min-w-[760px] border-collapse text-sm">
        <thead className="bg-space-50 text-left text-slate-500">
          <tr>
            <th className="p-4">Project</th>
            <th className="p-4">Type</th>
            <th className="p-4">Status</th>
            <th className="p-4">Deadline</th>
            <th className="p-4">Action</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id} className="border-t border-slate-100">
              <td className="p-4">
                <p className="font-black text-slate-950">{project.title}</p>
                <p className="mt-1 line-clamp-1 text-slate-500">{project.description}</p>
              </td>
              <td className="p-4 font-semibold text-slate-500">{getProjectTypeLabel(project.type)}</td>
              <td className="p-4"><StatusBadge status={project.status} /></td>
              <td className="p-4 text-slate-500">{formatDate(project.deadline)}</td>
              <td className="p-4">
                <Link href={`/admin/projects/${project.id}`} className="rounded-2xl bg-space-100 px-4 py-2 font-bold text-space-700 transition hover:bg-space-200">
                  Manage
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
