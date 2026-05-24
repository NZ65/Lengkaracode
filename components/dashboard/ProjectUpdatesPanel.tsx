import { sampleUpdates } from "@/data/constants";

export function ProjectUpdatesPanel() {
  return (
    <div className="soft-card rounded-app p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-space-500">Project Updates</p>
          <h2 className="text-xl font-black text-slate-950">Latest progress</h2>
        </div>
        <span className="rounded-full bg-space-100 px-3 py-1 text-xs font-bold text-space-700">Live</span>
      </div>
      <div className="mt-5 space-y-4">
        {sampleUpdates.map((update) => (
          <div key={update.title} className="flex gap-3">
            <div className="mt-1 size-3 rounded-full bg-space-500 ring-4 ring-space-100" />
            <div className="min-w-0 flex-1 rounded-3xl bg-slate-50 p-4">
              <p className="text-xs font-bold text-slate-400">{update.time}</p>
              <p className="mt-1 font-black text-slate-950">{update.title}</p>
              <p className="mt-1 text-sm leading-6 text-slate-500">{update.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
