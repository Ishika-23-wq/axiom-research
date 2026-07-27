import { cn } from "@/lib/utils";

export default function Textarea({ label, error, className = "", id, rows = 4, ...props }) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider dark:text-slate-300 light:text-slate-700">
          {label}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        className={cn(
          "w-full px-4 py-2.5 dark:bg-slate-900/90 light:bg-white border dark:border-slate-800 light:border-slate-300 rounded-xl dark:text-slate-100 light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm resize-none shadow-sm",
          error && "border-red-500 focus:border-red-500 focus:ring-red-500",
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-400 font-medium">{error}</p>}
    </div>
  );
}
