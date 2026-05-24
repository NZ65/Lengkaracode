"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatDate, formatFileSize } from "@/lib/utils";
import type { ProjectFile } from "@/types";

type ProjectFileWithProject = ProjectFile & {
  projects?: {
    title?: string | null;
  } | null;
};

interface ProjectFileListProps {
  files: ProjectFileWithProject[];
  emptyText?: string;
  showProjectName?: boolean;
}

export function ProjectFileList({
  files,
  emptyText = "Belum ada file.",
  showProjectName = false,
}: ProjectFileListProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function handleDownload(fileId: string) {
    try {
      setError("");
      setLoadingId(fileId);

      const response = await fetch("/api/files/presign-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Gagal membuat link download.");
      }

      window.open(data.downloadUrl, "_blank", "noopener,noreferrer");
    } catch (downloadError) {
      setError(downloadError instanceof Error ? downloadError.message : "Gagal download file.");
    } finally {
      setLoadingId(null);
    }
  }

  if (!files.length) {
    return <p className="text-sm text-slate-500">{emptyText}</p>;
  }

  return (
    <div className="grid gap-3">
      {error ? <p className="rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}

      {files.map((file) => (
        <div key={file.id} className="rounded-2xl bg-space-50 p-4 text-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="truncate font-black text-slate-950">{file.file_name}</p>
              <p className="mt-1 text-slate-500">
                {file.file_type || "file"} • {formatFileSize(file.file_size ?? 0)} • {formatDate(file.created_at)}
              </p>
              {showProjectName && file.projects?.title ? (
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-space-500">
                  {file.projects.title}
                </p>
              ) : null}
            </div>

            <Button
              type="button"
              variant="secondary"
              onClick={() => handleDownload(file.id)}
              disabled={loadingId === file.id}
              className="shrink-0 px-4 py-2"
            >
              {loadingId === file.id ? "Membuka..." : "Download"}
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
