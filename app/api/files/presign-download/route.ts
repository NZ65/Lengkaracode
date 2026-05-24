import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createSignedDownloadUrl } from "@/lib/r2/urls";

export async function POST(request: Request) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const fileId = String(body?.fileId ?? "");

  if (!fileId) {
    return NextResponse.json({ error: "fileId is required." }, { status: 400 });
  }

  const { data: file, error } = await supabase
    .from("project_files")
    .select("id, file_name, storage_key, storage_provider")
    .eq("id", fileId)
    .single();

  if (error || !file) {
    return NextResponse.json({ error: "File not found or access denied." }, { status: 404 });
  }

  if (file.storage_provider !== "cloudflare_r2") {
    return NextResponse.json({ error: "Unsupported storage provider." }, { status: 400 });
  }

  const downloadUrl = await createSignedDownloadUrl({
    key: file.storage_key,
    fileName: file.file_name,
  });

  return NextResponse.json({ downloadUrl });
}
