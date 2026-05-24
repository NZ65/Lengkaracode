import { Card } from "@/components/ui/Card";

export function StatCard({ title, value, caption, icon }: { title: string; value: string; caption: string; icon?: string }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-black text-slate-950">{value}</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">{caption}</p>
        </div>
        {icon ? <span className="grid size-11 place-items-center rounded-2xl bg-space-100 text-lg text-space-700">{icon}</span> : null}
      </div>
    </Card>
  );
}
