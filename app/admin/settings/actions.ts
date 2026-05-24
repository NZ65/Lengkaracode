"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function getString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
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

export async function updateSiteSettings(formData: FormData) {
  const supabase = await ensureAdmin();

  const entries = [
    ["brand_name", getString(formData, "brand_name") || "LengkaraCode"],
    ["tagline", getString(formData, "tagline")],
    ["contact_email", getString(formData, "contact_email")],
    ["contact_whatsapp", getString(formData, "contact_whatsapp")],
    ["domain_name", getString(formData, "domain_name")],
    ["hosting_provider", getString(formData, "hosting_provider")],
    ["business_description", getString(formData, "business_description")],
    ["maintenance_note", getString(formData, "maintenance_note")],
  ].map(([key, value]) => ({ key, value, updated_at: new Date().toISOString() }));

  const { error } = await supabase.from("site_settings").upsert(entries, { onConflict: "key" });

  if (error) {
    redirect(`/admin/settings?message=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin/settings");
  revalidatePath("/");
  redirect("/admin/settings?message=Settings berhasil diperbarui");
}
