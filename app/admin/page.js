import { getOrdersAction } from "@/app/actions/order-actions";
import { getServicesAction, getTestimonialsAction } from "@/app/actions/content-actions";
import AdminContentManager from "@/components/AdminContentManager";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { ShieldCheck, Database, Layers } from "lucide-react";

export const metadata = {
  title: "Admin Portal | Axiom Research Labs",
  description: "Manage client research briefs, inquiry statuses, services catalog, and Supabase integration.",
};

export default async function AdminDashboardPage() {
  const orders = await getOrdersAction();
  const services = await getServicesAction();
  const testimonials = await getTestimonialsAction();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-20 pt-4">
      
      {/* Dashboard Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="emerald">Live Admin Portal</Badge>
            <span className="text-xs font-mono text-slate-400">Authenticated Session</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">
            Axiom Command Center
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-center gap-2">
            <Database className="w-4 h-4 text-indigo-400" />
            <span>Supabase Ready</span>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Server Actions Active</span>
          </div>
        </div>
      </div>

      {/* Main Admin Interactive Content */}
      <AdminContentManager
        initialOrders={orders}
        initialServices={services}
        initialTestimonials={testimonials}
      />

    </div>
  );
}
