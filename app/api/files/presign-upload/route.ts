import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createProjectFileKey } from "@/lib/r2/keys";
import { createSignedUploadUrl } from "@/lib/r2/urls";

const MAX_FILE_SIZE = 1024 * 1024 * 250; // 250 MB per file for MVP. Change later if needed.

export async function POST(request: Request) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const projectId = String(body?.projectId ?? "");
  const fileName = String(body?.fileName ?? "");
  const fileType = String(body?.fileType ?? "application/octet-stream");
  const fileSize = Number(body?.fileSize ?? 0);

  if (!projectId || !fileName) {
    return NextResponse.json({ error: "projectId and fileName are required." }, { status: 400 });
  }

  if (!Number.isFinite(fileSize) || fileSize <= 0 || fileSize > MAX_FILE_SIZE) {
    return NextResponse.json({ error: "File size is invalid or too large." }, { status: 400 });
  }

  const { data: project, error: projectError } = await supabase
    .from("projects")
    .select("id, client_id")
    .eq("id", projectId)
    .single();

  if (projectError || !project) {
    return NextResponse.json({ error: "Project not found or access denied." }, { status: 404 });
  }

  const key = createProjectFileKey({
    clientId: project.client_id,
    projectId: project.id,
    fileName,
  });

  const uploadUrl = await createSignedUploadUrl({
    key,
    contentType: fileType,
  });

  return NextResponse.json({
    uploadUrl,
    storageKey: key,
    storageProvider: "cloudflare_r2",
  });
}
