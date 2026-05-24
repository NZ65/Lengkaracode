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

function portfolioRedirect(message: string) {
  redirect(`/admin/portfolio?message=${encodeURIComponent(message)}`);
}

export async function createPortfolioItem(formData: FormData) {
  const supabase = await ensureAdmin();

  const payload = {
    title: getString(formData, "title"),
    description: getString(formData, "description"),
    category: getString(formData, "category") || "Website",
    client_name: getString(formData, "client_name"),
    image_url: getString(formData, "image_url"),
    project_url: getString(formData, "project_url"),
    tags: getString(formData, "tags"),
    sort_order: getNumber(formData, "sort_order", 0),
    is_published: formData.get("is_published") === "on",
  };

  if (!payload.title) portfolioRedirect("Judul portfolio wajib diisi");

  const { error } = await supabase.from("portfolio_items").insert(payload);

  if (error) portfolioRedirect(error.message);

  revalidatePath("/");
  revalidatePath("/admin/portfolio");
  portfolioRedirect("Portfolio berhasil ditambahkan");
}

export async function updatePortfolioItem(formData: FormData) {
  const supabase = await ensureAdmin();
  const id = getString(formData, "id");

  if (!id) portfolioRedirect("ID portfolio tidak ditemukan");

  const payload = {
    title: getString(formData, "title"),
    description: getString(formData, "description"),
    category: getString(formData, "category") || "Website",
    client_name: getString(formData, "client_name"),
    image_url: getString(formData, "image_url"),
    project_url: getString(formData, "project_url"),
    tags: getString(formData, "tags"),
    sort_order: getNumber(formData, "sort_order", 0),
    is_published: formData.get("is_published") === "on",
  };

  if (!payload.title) portfolioRedirect("Judul portfolio wajib diisi");

  const { error } = await supabase.from("portfolio_items").update(payload).eq("id", id);

  if (error) portfolioRedirect(error.message);

  revalidatePath("/");
  revalidatePath("/admin/portfolio");
  portfolioRedirect("Portfolio berhasil diperbarui");
}

export async function togglePortfolioItem(formData: FormData) {
  const supabase = await ensureAdmin();
  const id = getString(formData, "id");
  const nextPublished = getString(formData, "next_published") === "true";

  if (!id) portfolioRedirect("ID portfolio tidak ditemukan");

  const { error } = await supabase.from("portfolio_items").update({ is_published: nextPublished }).eq("id", id);

  if (error) portfolioRedirect(error.message);

  revalidatePath("/");
  revalidatePath("/admin/portfolio");
  portfolioRedirect(nextPublished ? "Portfolio dipublikasikan" : "Portfolio disembunyikan");
}

export async function deletePortfolioItem(formData: FormData) {
  const supabase = await ensureAdmin();
  const id = getString(formData, "id");

  if (!id) portfolioRedirect("ID portfolio tidak ditemukan");

  const { error } = await supabase.from("portfolio_items").delete().eq("id", id);

  if (error) portfolioRedirect(error.message);

  revalidatePath("/");
  revalidatePath("/admin/portfolio");
  portfolioRedirect("Portfolio berhasil dihapus");
}
