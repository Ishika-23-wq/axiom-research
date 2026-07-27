import { INITIAL_SERVICES, INITIAL_TESTIMONIALS, INITIAL_ORDERS, PRICING_TIERS } from "@/lib/data";

// Fallback in-memory storage manager for local development without Supabase env vars
class LocalMockStore {
  constructor() {
    this.services = [...INITIAL_SERVICES];
    this.testimonials = [...INITIAL_TESTIMONIALS];
    this.orders = [...INITIAL_ORDERS];
    this.pricingTiers = [...PRICING_TIERS];
  }

  // Orders CRUD
  getOrders() {
    return this.orders;
  }

  addOrder(orderData) {
    const newId = `AX-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: newId,
      ...orderData,
      status: "New",
      createdAt: new Date().toISOString(),
    };
    this.orders.unshift(newOrder);
    return newOrder;
  }

  updateOrderStatus(id, newStatus) {
    const orderIndex = this.orders.findIndex((o) => o.id === id);
    if (orderIndex !== -1) {
      this.orders[orderIndex].status = newStatus;
      return this.orders[orderIndex];
    }
    return null;
  }

  deleteOrder(id) {
    this.orders = this.orders.filter((o) => o.id !== id);
    return true;
  }

  // Services CRUD
  getServices() {
    return this.services;
  }

  addService(serviceData) {
    const newService = {
      id: `serv-${Date.now()}`,
      slug: serviceData.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      ...serviceData,
    };
    this.services.push(newService);
    return newService;
  }

  updateService(id, serviceData) {
    const idx = this.services.findIndex((s) => s.id === id);
    if (idx !== -1) {
      this.services[idx] = { ...this.services[idx], ...serviceData };
      return this.services[idx];
    }
    return null;
  }

  deleteService(id) {
    this.services = this.services.filter((s) => s.id !== id);
    return true;
  }

  // Testimonials CRUD
  getTestimonials() {
    return this.testimonials;
  }

  addTestimonial(testimonialData) {
    const newTestimonial = {
      id: `test-${Date.now()}`,
      approved: true,
      verified: true,
      ...testimonialData,
    };
    this.testimonials.unshift(newTestimonial);
    return newTestimonial;
  }

  toggleTestimonialApproval(id) {
    const idx = this.testimonials.findIndex((t) => t.id === id);
    if (idx !== -1) {
      this.testimonials[idx].approved = !this.testimonials[idx].approved;
      return this.testimonials[idx];
    }
    return null;
  }

  deleteTestimonial(id) {
    this.testimonials = this.testimonials.filter((t) => t.id !== id);
    return true;
  }
}

// Global singleton instance for dev server memory consistency
globalThis.__mockStore = globalThis.__mockStore || new LocalMockStore();
export const mockStore = globalThis.__mockStore;
