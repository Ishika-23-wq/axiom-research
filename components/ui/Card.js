import { cn } from "@/lib/utils";

export default function Card({ children, className = "", hoverable = false, ...props }) {
  return (
    <div
      className={cn(
        "glass-panel rounded-2xl p-6 transition-all duration-300 relative overflow-hidden",
        hoverable && "glass-panel-hover cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
