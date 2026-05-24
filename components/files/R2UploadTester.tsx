"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function R2UploadTester() {
  const [projectId, setProjectId] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  async function handleUpload() {
    if (!projectId || !file) {
      setMessage("Isi Project ID dan pilih file dulu.");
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

      setMessage("Uploading file ke Cloudflare R2...");

      const uploadResponse = await fetch(presignData.uploadUrl, {
        method: "PUT",
        headers: {
          "Content-Type": file.type || "application/octet-stream",
        },
        body: file,
      });

      if (!uploadResponse.ok) {
        throw new Error("Upload ke R2 gagal.");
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
        throw new Error(completeData.error ?? "Gagal menyimpan metadata.");
      }

      setMessage("Upload berhasil. File tersimpan di R2, metadata tersimpan di Supabase.");
      setFile(null);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Terjadi kesalahan upload.");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="soft-card rounded-app p-6">
      <h2 className="text-xl font-black text-slate-950">R2 Upload Test</h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Form ini untuk test awal upload file project ke Cloudflare R2.
      </p>

      <div className="mt-6 grid gap-4">
        <Input
          label="Project ID"
          value={projectId}
          onChange={(event) => setProjectId(event.target.value)}
          placeholder="UUID project"
        />

        <label className="grid gap-2 text-sm font-medium text-slate-700">
          File
          <input
            type="file"
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            className="rounded-2xl border border-slate-200 bg-white/85 px-4 py-3 text-sm text-slate-500 file:mr-4 file:rounded-xl file:border-0 file:bg-space-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
          />
        </label>
      </div>

      <Button type="button" onClick={handleUpload} disabled={isUploading} className="mt-6 w-full">
        {isUploading ? "Uploading..." : "Upload ke R2"}
      </Button>

      {message ? <p className="mt-4 text-sm font-semibold text-slate-600">{message}</p> : null}
    </div>
  );
}
