"use client";

import { useState } from "react";
import { 
  FileText, 
  Search, 
  Trash2, 
  Plus, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  Database, 
  Filter,
  Check,
  Star,
  BookOpen,
  Layers,
  Sparkles,
  ShieldCheck,
  ExternalLink
} from "lucide-react";
import Button from "./ui/Button";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import Input from "./ui/Input";
import Textarea from "./ui/Textarea";
import Select from "./ui/Select";
import { updateOrderStatusAction, deleteOrderAction } from "@/app/actions/order-actions";
import { addServiceAction, addTestimonialAction } from "@/app/actions/content-actions";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function AdminContentManager({ initialOrders = [], initialServices = [], initialTestimonials = [] }) {
  const [orders, setOrders] = useState(initialOrders);
  const [services, setServices] = useState(initialServices);
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [activeTab, setActiveTab] = useState("orders");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  // New Service Form State
  const [newService, setNewService] = useState({
    title: "",
    category: "Full Research",
    shortDesc: "",
    ratePerWord: 0.16,
    turnaround: "3-7 Days",
    features: ["PRISMA Guidelines", "Turnitin Report"],
  });
  const [isAddingService, setIsAddingService] = useState(false);

  // New Testimonial Form State
  const [newTestimonial, setNewTestimonial] = useState({
    author: "",
    role: "",
    institution: "",
    rating: 5,
    text: "",
    field: "Biomedical & Life Sciences",
  });
  const [isAddingTestimonial, setIsAddingTestimonial] = useState(false);

  const [message, setMessage] = useState(null);

  // Handle Order Status Update
  const handleStatusChange = async (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    const res = await updateOrderStatusAction(orderId, newStatus);
    if (res.success) {
      setMessage({ type: "success", text: `Order ${orderId} updated to ${newStatus}` });
    } else {
      setMessage({ type: "error", text: "Failed to update order status" });
    }
  };

  // Handle Order Delete
  const handleDeleteOrder = async (orderId) => {
    if (!confirm(`Are you sure you want to delete order ${orderId}?`)) return;
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    await deleteOrderAction(orderId);
    setMessage({ type: "success", text: `Order ${orderId} deleted` });
  };

  // Handle Add Service
  const handleAddServiceSubmit = async (e) => {
    e.preventDefault();
    if (!newService.title || !newService.shortDesc) return;
    
    const res = await addServiceAction(newService);
    if (res.success) {
      setServices((prev) => [...prev, { ...newService, id: `serv-${Date.now()}` }]);
      setIsAddingService(false);
      setMessage({ type: "success", text: "New research service added!" });
      setNewService({ title: "", category: "Full Research", shortDesc: "", ratePerWord: 0.16, turnaround: "3-7 Days", features: [] });
    }
  };

  // Handle Add Testimonial
  const handleAddTestimonialSubmit = async (e) => {
    e.preventDefault();
    if (!newTestimonial.author || !newTestimonial.text) return;

    const res = await addTestimonialAction(newTestimonial);
    if (res.success) {
      setTestimonials((prev) => [{ ...newTestimonial, id: `test-${Date.now()}`, approved: true, verified: true }, ...prev]);
      setIsAddingTestimonial(false);
      setMessage({ type: "success", text: "Testimonial published!" });
      setNewTestimonial({ author: "", role: "", institution: "", rating: 5, text: "", field: "Biomedical & Life Sciences" });
    }
  };

  // Filter Orders
  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.topic.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate Overview Stats
  const totalRevenue = orders.reduce((acc, curr) => acc + (curr.estimatedCost || 0), 0);
  const activeOrdersCount = orders.filter((o) => o.status === "In Progress" || o.status === "New").length;
  const completedOrdersCount = orders.filter((o) => o.status === "Completed").length;

  return (
    <div className="space-y-8">
      {/* Toast Feedback */}
      {message && (
        <div
          className={`p-4 rounded-xl text-xs font-semibold flex items-center justify-between border ${
            message.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-red-500/10 border-red-500/30 text-red-300"
          }`}
        >
          <span>{message.text}</span>
          <button onClick={() => setMessage(null)} className="text-slate-400 hover:text-white">
            ✕
          </button>
        </div>
      )}

      {/* Metrics Header Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-900/60 border-slate-800 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Inquiries</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white mt-2">{orders.length}</div>
          <span className="text-[11px] text-slate-500 mt-1 block">Saved in Supabase / Local Store</span>
        </Card>

        <Card className="bg-slate-900/60 border-slate-800 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Research</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-amber-400 mt-2">{activeOrdersCount}</div>
          <span className="text-[11px] text-slate-500 mt-1 block">In Progress & Review</span>
        </Card>

        <Card className="bg-slate-900/60 border-slate-800 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Completed Papers</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <CheckCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-2">{completedOrdersCount}</div>
          <span className="text-[11px] text-slate-500 mt-1 block">Delivered & Signed Off</span>
        </Card>

        <Card className="bg-slate-900/60 border-slate-800 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pipeline Volume</span>
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gradient-primary mt-2">{formatCurrency(totalRevenue)}</div>
          <span className="text-[11px] text-slate-500 mt-1 block">Estimated Contract Value</span>
        </Card>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
          {[
            { id: "orders", label: "Inquiries & Orders", icon: FileText, count: orders.length },
            { id: "services", label: "Research Services", icon: BookOpen, count: services.length },
            { id: "testimonials", label: "Testimonials", icon: Star, count: testimonials.length },
            { id: "storage", label: "Supabase & Storage", icon: Database },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${isActive ? "bg-indigo-700 text-white" : "bg-slate-800 text-slate-400"}`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: ORDERS & INQUIRIES */}
      {activeTab === "orders" && (
        <div className="space-y-6">
          {/* Controls: Search & Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search reference ID, client name, topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Filter className="w-4 h-4 text-slate-400" />
              <span className="text-xs text-slate-400 font-medium">Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="ALL">All Statuses</option>
                <option value="New">New</option>
                <option value="In Progress">In Progress</option>
                <option value="Review">Review</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Orders Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider font-mono border-b border-slate-800">
                <tr>
                  <th className="p-4">Reference ID</th>
                  <th className="p-4">Client & Contact</th>
                  <th className="p-4">Discipline & Topic</th>
                  <th className="p-4">Academic Specs</th>
                  <th className="p-4">Cost Estimate</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-slate-500">
                      No research inquiries found matching your filters.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="p-4 font-mono font-bold text-indigo-400">
                        {order.id}
                        <span className="block text-[10px] text-slate-500 font-normal">
                          {formatDate(order.createdAt)}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="font-semibold text-white">{order.clientName}</div>
                        <div className="text-slate-400 text-[11px] font-mono">{order.email}</div>
                      </td>
                      <td className="p-4 max-w-xs">
                        <Badge variant="purple" className="text-[10px] mb-1">
                          {order.discipline}
                        </Badge>
                        <div className="text-slate-200 font-medium line-clamp-2">{order.topic}</div>
                        {order.notes && (
                          <div className="text-slate-400 text-[11px] italic mt-1 bg-slate-950 p-1.5 rounded border border-slate-800">
                            "{order.notes}"
                          </div>
                        )}
                      </td>
                      <td className="p-4 font-mono">
                        <div>{order.academicLevel}</div>
                        <div className="text-slate-400 text-[11px]">
                          {order.wordCount.toLocaleString()} words ({order.deadlineDays}d deadline)
                        </div>
                      </td>
                      <td className="p-4 font-mono font-bold text-emerald-400">
                        {formatCurrency(order.estimatedCost)}
                      </td>
                      <td className="p-4">
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          className={`px-2.5 py-1 rounded-lg border text-xs font-semibold focus:outline-none cursor-pointer ${
                            order.status === "Completed"
                              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                              : order.status === "In Progress"
                              ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"
                              : order.status === "Review"
                              ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                              : "bg-slate-800 border-slate-700 text-slate-300"
                          }`}
                        >
                          <option value="New" className="bg-slate-900 text-slate-100">New</option>
                          <option value="In Progress" className="bg-slate-900 text-slate-100">In Progress</option>
                          <option value="Review" className="bg-slate-900 text-slate-100">Review</option>
                          <option value="Completed" className="bg-slate-900 text-slate-100">Completed</option>
                        </select>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleDeleteOrder(order.id)}
                          className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                          title="Delete Order"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: RESEARCH SERVICES MANAGER */}
      {activeTab === "services" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Manage Service Catalog</h3>
            <Button size="sm" variant="primary" onClick={() => setIsAddingService(!isAddingService)}>
              <Plus className="w-4 h-4" />
              <span>{isAddingService ? "Cancel" : "Add New Service"}</span>
            </Button>
          </div>

          {/* Add Service Modal / Inline Form */}
          {isAddingService && (
            <Card className="bg-slate-900 border-indigo-500/30 p-6 space-y-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                Add New Academic Research Service
              </h4>
              <form onSubmit={handleAddServiceSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Service Title"
                    value={newService.title}
                    onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                    placeholder="e.g. Meta-Analysis Protocol Formulation"
                    required
                  />
                  <Select
                    label="Category"
                    value={newService.category}
                    onChange={(e) => setNewService({ ...newService, category: e.target.value })}
                    options={[
                      { value: "Full Research", label: "Full Research" },
                      { value: "Literature Review", label: "Literature Review" },
                      { value: "Data Science", label: "Data Science" },
                      { value: "Publication", label: "Publication" },
                      { value: "Editing", label: "Editing" },
                    ]}
                  />
                </div>

                <Textarea
                  label="Short Description"
                  value={newService.shortDesc}
                  onChange={(e) => setNewService({ ...newService, shortDesc: e.target.value })}
                  placeholder="Comprehensive description of deliverables and methodological standards..."
                  required
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Rate per Word ($)"
                    type="number"
                    step="0.01"
                    value={newService.ratePerWord}
                    onChange={(e) => setNewService({ ...newService, ratePerWord: parseFloat(e.target.value) })}
                    required
                  />
                  <Input
                    label="Turnaround Time"
                    value={newService.turnaround}
                    onChange={(e) => setNewService({ ...newService, turnaround: e.target.value })}
                    placeholder="e.g. 3-5 Days"
                    required
                  />
                </div>

                <Button type="submit" variant="primary" size="md">
                  Save & Publish Service
                </Button>
              </form>
            </Card>
          )}

          {/* Services List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((serv) => (
              <Card key={serv.id} className="bg-slate-900/60 border-slate-800 p-5 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="indigo">{serv.category}</Badge>
                    <span className="text-xs font-mono text-indigo-400 font-bold">${serv.ratePerWord}/word</span>
                  </div>
                  <h4 className="text-base font-bold text-white">{serv.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-2">{serv.shortDesc}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-800 text-xs text-slate-500 flex justify-between items-center">
                  <span>Turnaround: {serv.turnaround}</span>
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Active
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: TESTIMONIALS MANAGER */}
      {activeTab === "testimonials" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Manage Peer Testimonials</h3>
            <Button size="sm" variant="primary" onClick={() => setIsAddingTestimonial(!isAddingTestimonial)}>
              <Plus className="w-4 h-4" />
              <span>{isAddingTestimonial ? "Cancel" : "Add Testimonial"}</span>
            </Button>
          </div>

          {isAddingTestimonial && (
            <Card className="bg-slate-900 border-indigo-500/30 p-6 space-y-4">
              <h4 className="text-sm font-bold text-white">Publish Verified Researcher Review</h4>
              <form onSubmit={handleAddTestimonialSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Input
                    label="Researcher Name"
                    value={newTestimonial.author}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, author: e.target.value })}
                    placeholder="e.g. Dr. Aris Thorne"
                    required
                  />
                  <Input
                    label="Academic Role"
                    value={newTestimonial.role}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, role: e.target.value })}
                    placeholder="e.g. Postdoctoral Fellow"
                    required
                  />
                  <Input
                    label="Institution"
                    value={newTestimonial.institution}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, institution: e.target.value })}
                    placeholder="e.g. Harvard Medical School"
                    required
                  />
                </div>

                <Textarea
                  label="Review Text"
                  value={newTestimonial.text}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, text: e.target.value })}
                  placeholder="Testimonial summary..."
                  required
                />

                <Button type="submit" variant="primary" size="md">
                  Publish Testimonial
                </Button>
              </form>
            </Card>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {testimonials.map((test) => (
              <Card key={test.id} className="bg-slate-900/60 border-slate-800 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(test.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Badge variant="emerald" className="text-[10px]">
                    {test.field}
                  </Badge>
                </div>
                <p className="text-xs text-slate-300 italic font-serif">"{test.text}"</p>
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-white">{test.author}</span>
                    <span className="text-slate-400 block text-[11px]">{test.role} • {test.institution}</span>
                  </div>
                  <span className="text-emerald-400 flex items-center gap-1 text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5" /> Approved
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SUPABASE & STORAGE INTEGRATION */}
      {activeTab === "storage" && (
        <Card className="bg-slate-900/80 border-slate-800 p-8 space-y-6">
          <div className="space-y-2">
            <Badge variant="indigo">Supabase Cloud Architecture</Badge>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-400" />
              Database Tables & Supabase Storage Vault
            </h3>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
              Axiom Research Labs uses PostgreSQL tables with Row-Level Security (RLS) policies and a dedicated Supabase Storage bucket for client project briefs and datasets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
            <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Active Database Schema Tables
              </h4>
              <ul className="space-y-2 text-xs font-mono text-slate-300">
                <li className="flex justify-between p-2 rounded bg-slate-900">
                  <span>public.orders</span>
                  <span className="text-emerald-400">RLS Active</span>
                </li>
                <li className="flex justify-between p-2 rounded bg-slate-900">
                  <span>public.services</span>
                  <span className="text-emerald-400">RLS Active</span>
                </li>
                <li className="flex justify-between p-2 rounded bg-slate-900">
                  <span>public.testimonials</span>
                  <span className="text-emerald-400">RLS Active</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-2">
                <Database className="w-4 h-4" />
                Supabase Storage Bucket
              </h4>
              <div className="space-y-2 text-xs text-slate-300">
                <p className="font-mono bg-slate-900 p-2 rounded text-slate-200">
                  Bucket ID: <span className="text-indigo-400 font-bold">research-briefs</span>
                </p>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Allows anonymous and authenticated users to upload PDF research protocols, raw datasets (.csv, .xlsx, .zip) with file size validation up to 50MB.
                </p>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
