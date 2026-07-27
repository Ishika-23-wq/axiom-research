import { cn } from "@/lib/utils";

export default function Select({ label, error, options = [], className = "", id, ...props }) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider dark:text-slate-300 light:text-slate-700">
          {label}
        </label>
      )}
      <select
        id={id}
        className={cn(
          "w-full px-4 py-2.5 dark:bg-slate-900 light:bg-white border dark:border-slate-800 light:border-slate-300 rounded-xl dark:text-slate-100 light:text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm appearance-none cursor-pointer shadow-sm",
          error && "border-red-500 focus:border-red-500 focus:ring-red-500",
          className
        )}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="dark:bg-slate-900 light:bg-white dark:text-slate-100 light:text-slate-900">
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-400 font-medium">{error}</p>}
    </div>
  );
}
