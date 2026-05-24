"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function getString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export async function updateClientProfile(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const profile = {
    full_name: getString(formData, "full_name"),
    phone: getString(formData, "phone"),
    business_name: getString(formData, "business_name") || null,
    business_type: getString(formData, "business_type") || null,
    business_address: getString(formData, "business_address") || null,
    notes: getString(formData, "notes") || null,
    updated_at: new Date().toISOString(),
  };

  const { error } = await supabase.from("profiles").update(profile).eq("id", user.id);

  if (error) {
    redirect(`/dashboard/profile?message=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/dashboard/profile");
  revalidatePath("/dashboard");
  redirect("/dashboard/profile?message=Profile berhasil diperbarui");
}
