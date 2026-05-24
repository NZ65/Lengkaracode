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

function packagesRedirect(message: string) {
  redirect(`/admin/packages?message=${encodeURIComponent(message)}`);
}

export async function createPackage(formData: FormData) {
  const supabase = await ensureAdmin();

  const payload = {
    name: getString(formData, "name"),
    description: getString(formData, "description"),
    price_label: getString(formData, "price_label"),
    features: getString(formData, "features"),
    badge: getString(formData, "badge") || null,
    cta_label: getString(formData, "cta_label") || "Mulai Project",
    sort_order: getNumber(formData, "sort_order", 0),
    is_highlighted: formData.get("is_highlighted") === "on",
    is_active: formData.get("is_active") === "on",
  };

  if (!payload.name || !payload.description || !payload.price_label) {
    packagesRedirect("Nama, deskripsi, dan harga wajib diisi");
  }

  const { error } = await supabase.from("pricing_packages").insert(payload);

  if (error) packagesRedirect(error.message);

  revalidatePath("/");
  revalidatePath("/admin/packages");
  packagesRedirect("Paket berhasil ditambahkan");
}

export async function updatePackage(formData: FormData) {
  const supabase = await ensureAdmin();
  const id = getString(formData, "id");

  if (!id) packagesRedirect("ID paket tidak ditemukan");

  const payload = {
    name: getString(formData, "name"),
    description: getString(formData, "description"),
    price_label: getString(formData, "price_label"),
    features: getString(formData, "features"),
    badge: getString(formData, "badge") || null,
    cta_label: getString(formData, "cta_label") || "Mulai Project",
    sort_order: getNumber(formData, "sort_order", 0),
    is_highlighted: formData.get("is_highlighted") === "on",
    is_active: formData.get("is_active") === "on",
  };

  if (!payload.name || !payload.description || !payload.price_label) {
    packagesRedirect("Nama, deskripsi, dan harga wajib diisi");
  }

  const { error } = await supabase.from("pricing_packages").update(payload).eq("id", id);

  if (error) packagesRedirect(error.message);

  revalidatePath("/");
  revalidatePath("/admin/packages");
  packagesRedirect("Paket berhasil diperbarui");
}

export async function togglePackage(formData: FormData) {
  const supabase = await ensureAdmin();
  const id = getString(formData, "id");
  const nextActive = getString(formData, "next_active") === "true";

  if (!id) packagesRedirect("ID paket tidak ditemukan");

  const { error } = await supabase.from("pricing_packages").update({ is_active: nextActive }).eq("id", id);

  if (error) packagesRedirect(error.message);

  revalidatePath("/");
  revalidatePath("/admin/packages");
  packagesRedirect(nextActive ? "Paket diaktifkan" : "Paket disembunyikan");
}

export async function deletePackage(formData: FormData) {
  const supabase = await ensureAdmin();
  const id = getString(formData, "id");

  if (!id) packagesRedirect("ID paket tidak ditemukan");

  const { error } = await supabase.from("pricing_packages").delete().eq("id", id);

  if (error) packagesRedirect(error.message);

  revalidatePath("/");
  revalidatePath("/admin/packages");
  packagesRedirect("Paket berhasil dihapus");
}
