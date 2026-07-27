import { cn } from "@/lib/utils";

export default function Card({ children, className = "", hoverable = false, ...props }) {
  return (
    <div
      className={cn(
        "glass-panel rounded-2xl p-6 transition-all duration-300 relative overflow-hidden dark:bg-slate-900/70 light:bg-white light:border-slate-200 light:shadow-md",
        hoverable && "glass-panel-hover cursor-pointer light:hover:bg-slate-50",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
