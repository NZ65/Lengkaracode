import { cn } from "@/lib/utils";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function Textarea({ label, className, ...props }: TextareaProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-700">
      <span>{label}</span>
      <textarea
        className={cn(
          "min-h-32 rounded-2xl border border-slate-200 bg-white/85 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-space-400 focus:ring-4 focus:ring-space-200/60",
          className,
        )}
        {...props}
      />
    </label>
  );
}
