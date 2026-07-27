import { Star, ShieldCheck, Quote } from "lucide-react";
import Card from "./ui/Card";
import Badge from "./ui/Badge";

export default function TestimonialCard({ testimonial }) {
  return (
    <Card className="flex flex-col justify-between h-full border-slate-800/80 bg-slate-900/40 relative">
      <Quote className="absolute top-4 right-4 w-10 h-10 text-slate-800 pointer-events-none" />
      
      <div className="space-y-4 relative z-10">
        {/* Rating & Discipline */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[...Array(testimonial.rating || 5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <Badge variant="slate" className="text-[10px]">
            {testimonial.field}
          </Badge>
        </div>

        {/* Text */}
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic">
          "{testimonial.text}"
        </p>
      </div>

      {/* Author & Verification */}
      <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
            {testimonial.author}
            {testimonial.verified && (
              <ShieldCheck className="w-4 h-4 text-emerald-400" title="Verified Client" />
            )}
          </h4>
          <p className="text-xs text-indigo-400 font-medium">{testimonial.role}</p>
          <p className="text-[11px] text-slate-500 font-mono">{testimonial.institution}</p>
        </div>
      </div>
    </Card>
  );
}
