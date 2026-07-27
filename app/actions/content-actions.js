"use server";

import { createClient } from "@/lib/supabase/server";
import { mockStore } from "@/lib/supabase/mockStore";
import { revalidatePath } from "next/cache";

export async function getServicesAction() {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data, error } = await supabase.from("services").select("*");
      if (!error && data && data.length > 0) {
        return data.map((s) => ({
          id: s.id,
          title: s.title,
          slug: s.slug,
          category: s.category,
          shortDesc: s.short_desc,
          icon: s.icon,
          ratePerWord: parseFloat(s.rate_per_word),
          turnaround: s.turnaround,
          features: s.features || [],
          popular: s.popular,
        }));
      }
    }
    return mockStore.getServices();
  } catch {
    return mockStore.getServices();
  }
}

export async function addServiceAction(serviceData) {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("services")
        .insert([
          {
            title: serviceData.title,
            slug: serviceData.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
            category: serviceData.category,
            short_desc: serviceData.shortDesc,
            rate_per_word: serviceData.ratePerWord,
            turnaround: serviceData.turnaround,
            features: serviceData.features || [],
            popular: serviceData.popular || false,
          },
        ])
        .select()
        .single();

      if (error) {
        mockStore.addService(serviceData);
      }
    } else {
      mockStore.addService(serviceData);
    }

    revalidatePath("/admin");
    revalidatePath("/services");
    revalidatePath("/");
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function getTestimonialsAction() {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data;
      }
    }
    return mockStore.getTestimonials();
  } catch {
    return mockStore.getTestimonials();
  }
}

export async function addTestimonialAction(testimonialData) {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { error } = await supabase.from("testimonials").insert([testimonialData]);
      if (error) {
        mockStore.addTestimonial(testimonialData);
      }
    } else {
      mockStore.addTestimonial(testimonialData);
    }

    revalidatePath("/admin");
    revalidatePath("/");
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}
