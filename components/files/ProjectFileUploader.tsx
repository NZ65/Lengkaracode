"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { cn, formatFileSize } from "@/lib/utils";

const MAX_FILE_SIZE = 1024 * 1024 * 250; // Keep this in sync with /api/files/presign-upload.

interface ProjectFileUploaderProps {
  projectId: string;
  title?: string;
  description?: string;
  className?: string;
}

export function ProjectFileUploader({
  projectId,
  title = "Upload File Project",
  description = "Upload file ke Cloudflare R2. Metadata file akan disimpan di Supabase.",
  className,
}: ProjectFileUploaderProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  async function handleUpload() {
    if (!projectId || !file) {
      setMessage("Pilih file dulu.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setMessage(`Ukuran file maksimal ${formatFileSize(MAX_FILE_SIZE)} untuk MVP.`);
      return;
    }

    try {
      setIsUploading(true);
      setMessage("Membuat upload URL...");

      const presignResponse = await fetch("/api/files/presign-upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId,
          fileName: file.name,
          fileType: file.type || "application/octet-stream",
          fileSize: file.size,
        }),
      });

      const presignData = await presignResponse.json();

      if (!presignResponse.ok) {
        throw new Error(presignData.error ?? "Gagal membuat upload URL.");
      }

      setMessage("Mengupload file ke Cloudflare R2...");

      const uploadResponse = await fetch(presignData.uploadUrl, {
        method: "PUT",
        headers: {
          "Content-Type": file.type || "application/octet-stream",
        },
        body: file,
      });

      if (!uploadResponse.ok) {
        throw new Error("Upload ke R2 gagal. Cek konfigurasi CORS bucket R2.");
      }

      setMessage("Menyimpan metadata file...");

      const completeResponse = await fetch("/api/files/complete-upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId,
          fileName: file.name,
          fileType: file.type || "application/octet-stream",
          fileSize: file.size,
          storageKey: presignData.storageKey,
        }),
      });

      const completeData = await completeResponse.json();

      if (!completeResponse.ok) {
        throw new Error(completeData.error ?? "Gagal menyimpan metadata file.");
      }

      setMessage("Upload berhasil.");
      setFile(null);
      if (inputRef.current) inputRef.current.value = "";
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Terjadi kesalahan upload.");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className={cn("rounded-3xl border border-dashed border-space-200 bg-space-50/70 p-5", className)}>
      <div className="flex flex-col gap-2">
        <h3 className="text-base font-black text-slate-950">{title}</h3>
        <p className="text-sm leading-6 text-slate-500">{description}</p>
      </div>

      <div className="mt-5 grid gap-3">
        <label className="grid gap-2 text-sm font-bold text-slate-700">
          Pilih file
          <input
            ref={inputRef}
            type="file"
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500 file:mr-4 file:rounded-xl file:border-0 file:bg-space-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
          />
        </label>

        {file ? (
          <div className="rounded-2xl bg-white p-4 text-sm text-slate-600 shadow-sm">
            <p className="font-black text-slate-950">{file.name}</p>
            <p className="mt-1">{file.type || "file"} • {formatFileSize(file.size)}</p>
          </div>
        ) : null}

        <Button type="button" onClick={handleUpload} disabled={isUploading || !file} className="w-full">
          {isUploading ? "Uploading..." : "Upload File"}
        </Button>

        {message ? <p className="text-sm font-semibold text-slate-600">{message}</p> : null}
      </div>
    </div>
  );
}
