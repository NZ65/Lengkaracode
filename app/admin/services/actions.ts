"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function getString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function getNumber(formData: FormData, key: string, fallback = 0) {
  const value = Number(formData.get(key));
  return Number.isFinite(value) ? value : fallback;
}

async function ensureAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") redirect("/dashboard");

  return supabase;
}

function servicesRedirect(message: string) {
  redirect(`/admin/services?message=${encodeURIComponent(message)}`);
}

export async function createService(formData: FormData) {
  const supabase = await ensureAdmin();

  const payload = {
    title: getString(formData, "title"),
    description: getString(formData, "description"),
    icon: getString(formData, "icon") || "✦",
    category: getString(formData, "category") || "Digital Service",
    price_label: getString(formData, "price_label"),
    sort_order: getNumber(formData, "sort_order", 0),
    is_active: formData.get("is_active") === "on",
  };

  if (!payload.title || !payload.description) {
    servicesRedirect("Judul dan deskripsi wajib diisi");
  }

  const { error } = await supabase.from("services").insert(payload);

  if (error) servicesRedirect(error.message);

  revalidatePath("/");
  revalidatePath("/admin/services");
  servicesRedirect("Layanan berhasil ditambahkan");
}

export async function updateService(formData: FormData) {
  const supabase = await ensureAdmin();
  const id = getString(formData, "id");

  if (!id) servicesRedirect("ID layanan tidak ditemukan");

  const payload = {
    title: getString(formData, "title"),
    description: getString(formData, "description"),
    icon: getString(formData, "icon") || "✦",
    category: getString(formData, "category") || "Digital Service",
    price_label: getString(formData, "price_label"),
    sort_order: getNumber(formData, "sort_order", 0),
    is_active: formData.get("is_active") === "on",
  };

  if (!payload.title || !payload.description) {
    servicesRedirect("Judul dan deskripsi wajib diisi");
  }

  const { error } = await supabase.from("services").update(payload).eq("id", id);

  if (error) servicesRedirect(error.message);

  revalidatePath("/");
  revalidatePath("/admin/services");
  servicesRedirect("Layanan berhasil diperbarui");
}

export async function toggleService(formData: FormData) {
  const supabase = await ensureAdmin();
  const id = getString(formData, "id");
  const nextActive = getString(formData, "next_active") === "true";

  if (!id) servicesRedirect("ID layanan tidak ditemukan");

  const { error } = await supabase.from("services").update({ is_active: nextActive }).eq("id", id);

  if (error) servicesRedirect(error.message);

  revalidatePath("/");
  revalidatePath("/admin/services");
  servicesRedirect(nextActive ? "Layanan diaktifkan" : "Layanan disembunyikan");
}

export async function deleteService(formData: FormData) {
  const supabase = await ensureAdmin();
  const id = getString(formData, "id");

  if (!id) servicesRedirect("ID layanan tidak ditemukan");

  const { error } = await supabase.from("services").delete().eq("id", id);

  if (error) servicesRedirect(error.message);

  revalidatePath("/");
  revalidatePath("/admin/services");
  servicesRedirect("Layanan berhasil dihapus");
}
