"use server";

import { createClient } from "@/lib/supabase/server";
import { mockStore } from "@/lib/supabase/mockStore";
import { revalidatePath } from "next/cache";

export async function submitOrderAction(formData) {
  try {
    const clientName = formData.get("clientName");
    const email = formData.get("email");
    const discipline = formData.get("discipline");
    const topic = formData.get("topic");
    const serviceId = formData.get("serviceId") || "serv-1";
    const serviceName = formData.get("serviceName") || "Doctoral Dissertation";
    const wordCount = parseInt(formData.get("wordCount") || "3000", 10);
    const academicLevel = formData.get("academicLevel") || "Doctoral (PhD)";
    const deadlineDays = parseInt(formData.get("deadlineDays") || "7", 10);
    const estimatedCost = parseFloat(formData.get("estimatedCost") || "500");
    const notes = formData.get("notes") || "";

    // Input Validation
    if (!clientName || !email || !topic || !discipline) {
      return { success: false, error: "Please fill in all required fields." };
    }

    if (!email.includes("@")) {
      return { success: false, error: "Please provide a valid academic email address." };
    }

    const orderData = {
      clientName,
      email,
      discipline,
      topic,
      serviceId,
      serviceName,
      wordCount,
      academicLevel,
      deadlineDays,
      estimatedCost,
      notes,
    };

    const supabase = await createClient();

    if (supabase) {
      const generatedId = `AX-${Math.floor(1000 + Math.random() * 9000)}`;
      const { data, error } = await supabase.from("orders").insert([
        {
          id: generatedId,
          client_name: clientName,
          email,
          discipline,
          topic,
          service_id: serviceId,
          service_name: serviceName,
          word_count: wordCount,
          academic_level: academicLevel,
          deadline_days: deadlineDays,
          estimated_cost: estimatedCost,
          notes,
          status: "New",
        },
      ]).select().single();

      if (error) {
        console.error("Supabase insert order error:", error);
        // Fallback to mock store if table doesn't exist yet
        const mockOrder = mockStore.addOrder(orderData);
        revalidatePath("/admin");
        return { success: true, order: mockOrder, referenceId: mockOrder.id };
      }

      revalidatePath("/admin");
      return { success: true, order: data, referenceId: data.id };
    } else {
      // Local Mock Store mode
      const mockOrder = mockStore.addOrder(orderData);
      revalidatePath("/admin");
      return { success: true, order: mockOrder, referenceId: mockOrder.id };
    }
  } catch (err) {
    console.error("submitOrderAction error:", err);
    return { success: false, error: err.message || "An unexpected error occurred." };
  }
}

export async function updateOrderStatusAction(orderId, newStatus) {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { error } = await supabase
        .from("orders")
        .update({ status: newStatus })
        .eq("id", orderId);

      if (error) {
        mockStore.updateOrderStatus(orderId, newStatus);
      }
    } else {
      mockStore.updateOrderStatus(orderId, newStatus);
    }

    revalidatePath("/admin");
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deleteOrderAction(orderId) {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { error } = await supabase.from("orders").delete().eq("id", orderId);
      if (error) {
        mockStore.deleteOrder(orderId);
      }
    } else {
      mockStore.deleteOrder(orderId);
    }

    revalidatePath("/admin");
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function getOrdersAction() {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((o) => ({
          id: o.id,
          clientName: o.client_name,
          email: o.email,
          discipline: o.discipline,
          topic: o.topic,
          serviceId: o.service_id,
          serviceName: o.service_name,
          wordCount: o.word_count,
          academicLevel: o.academic_level,
          deadlineDays: o.deadline_days,
          estimatedCost: o.estimated_cost,
          status: o.status,
          createdAt: o.created_at,
          notes: o.notes,
        }));
      }
    }
    return mockStore.getOrders();
  } catch {
    return mockStore.getOrders();
  }
}
