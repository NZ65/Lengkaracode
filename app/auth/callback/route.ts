import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getPostLoginPath } from "@/lib/auth/redirect-after-login";

function safeNextPath(value: string | null) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/dashboard";
  return value;
}

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = safeNextPath(requestUrl.searchParams.get("next"));

  if (code) {
    const supabase = await createClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  const destination = await getPostLoginPath(next);
  return NextResponse.redirect(new URL(destination, requestUrl.origin));
}
