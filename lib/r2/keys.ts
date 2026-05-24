import "server-only";

export function sanitizeFileName(fileName: string) {
  return fileName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function createProjectFileKey(params: {
  clientId: string;
  projectId: string;
  fileName: string;
}) {
  const safeFileName = sanitizeFileName(params.fileName) || "file";
  const timestamp = Date.now();

  return `clients/${params.clientId}/projects/${params.projectId}/${timestamp}-${safeFileName}`;
}
