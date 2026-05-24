import { createClient } from "@/lib/supabase/server";

export async function getPostLoginPath(fallbackPath = "/dashboard") {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return fallbackPath;

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role === "admin") return "/admin";
  return fallbackPath;
}
