"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { ProjectType } from "@/types";

export async function createProject(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const title = String(formData.get("title") ?? "");
  const type = String(formData.get("type") ?? "website") as ProjectType;
  const description = String(formData.get("description") ?? "");
  const budgetRaw = String(formData.get("budget") ?? "");
  const deadline = String(formData.get("deadline") ?? "") || null;
  const packageId = String(formData.get("package_id") ?? "") || null;

  const { error } = await supabase.from("projects").insert({
    client_id: user.id,
    title,
    type,
    description,
    budget: budgetRaw ? Number(budgetRaw) : null,
    deadline,
    package_id: packageId,
    status: "pending",
  });

  if (error) {
    redirect(`/dashboard/request-project?message=${encodeURIComponent(error.message)}`);
  }

  redirect("/dashboard/projects");
}
