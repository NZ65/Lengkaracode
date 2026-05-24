import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createNotification } from "@/lib/notifications/create";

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
  const storageKey = String(body?.storageKey ?? "");

  if (!projectId || !fileName || !storageKey) {
    return NextResponse.json({ error: "Missing file metadata." }, { status: 400 });
  }

  const { data: project, error: projectError } = await supabase
    .from("projects")
    .select("id, client_id")
    .eq("id", projectId)
    .single();

  if (projectError || !project) {
    return NextResponse.json({ error: "Project not found or access denied." }, { status: 404 });
  }

  const { data: file, error } = await supabase
    .from("project_files")
    .insert({
      project_id: project.id,
      client_id: project.client_id,
      file_name: fileName,
      file_type: fileType,
      file_size: fileSize,
      storage_provider: "cloudflare_r2",
      storage_key: storageKey,
      uploaded_by: user.id,
    })
    .select("id")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  await supabase.from("project_updates").insert({
    project_id: project.id,
    client_id: project.client_id,
    title: "File baru diupload",
    body: `${fileName} sudah ditambahkan ke project.`,
    type: "file",
    created_by: user.id,
  });

  if (user.id !== project.client_id) {
    await createNotification(supabase, {
      userId: project.client_id,
      actorId: user.id,
      projectId: project.id,
      title: "File baru tersedia",
      body: `${fileName} sudah diupload ke project kamu.`,
      type: "file",
      actionUrl: `/dashboard/projects/${project.id}`,
      sendEmail: true,
      sendWhatsapp: true,
    });
  }

  return NextResponse.json({ ok: true, fileId: file?.id });
}
