import clsx, { type ClassValue } from "clsx";
import type { InvoiceStatus, ProjectStatus, ProjectType, ProjectUpdateType } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(value?: string | null) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function formatFileSize(bytes?: number | null) {
  if (!bytes || bytes <= 0) return "0 B";

  const units = ["B", "KB", "MB", "GB", "TB"];
  let size = bytes;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex += 1;
  }

  const formattedSize = size >= 10 || unitIndex === 0 ? Math.round(size).toString() : size.toFixed(1);
  return `${formattedSize} ${units[unitIndex]}`;
}

export function getStatusLabel(status: ProjectStatus) {
  const labels: Record<ProjectStatus, string> = {
    pending: "Pending",
    approved: "Approved",
    in_progress: "In Progress",
    waiting_review: "Waiting Review",
    revision: "Revision",
    completed: "Completed",
    cancelled: "Cancelled",
  };

  return labels[status];
}

export function getStatusClass(status: ProjectStatus) {
  const classes: Record<ProjectStatus, string> = {
    pending: "border-amber-200 bg-amber-50 text-amber-700",
    approved: "border-blue-200 bg-blue-50 text-blue-700",
    in_progress: "border-cyan-200 bg-cyan-50 text-cyan-700",
    waiting_review: "border-violet-200 bg-violet-50 text-violet-700",
    revision: "border-pink-200 bg-pink-50 text-pink-700",
    completed: "border-emerald-200 bg-emerald-50 text-emerald-700",
    cancelled: "border-red-200 bg-red-50 text-red-700",
  };

  return classes[status];
}


export function getInvoiceStatusLabel(status: InvoiceStatus) {
  const labels: Record<InvoiceStatus, string> = {
    draft: "Draft",
    sent: "Sent",
    paid: "Paid",
    cancelled: "Cancelled",
  };

  return labels[status];
}

export function getInvoiceStatusClass(status: InvoiceStatus) {
  const classes: Record<InvoiceStatus, string> = {
    draft: "border-slate-200 bg-slate-50 text-slate-600",
    sent: "border-blue-200 bg-blue-50 text-blue-700",
    paid: "border-emerald-200 bg-emerald-50 text-emerald-700",
    cancelled: "border-red-200 bg-red-50 text-red-700",
  };

  return classes[status];
}

export function isInvoiceOverdue(dueDate?: string | null, status?: InvoiceStatus) {
  if (!dueDate || status === "paid" || status === "cancelled") return false;
  const due = new Date(`${dueDate}T23:59:59`);
  return due.getTime() < Date.now();
}

export function getStatusProgress(status: ProjectStatus) {
  const progress: Record<ProjectStatus, number> = {
    pending: 10,
    approved: 25,
    in_progress: 55,
    waiting_review: 75,
    revision: 85,
    completed: 100,
    cancelled: 0,
  };

  return progress[status];
}

export function getProjectTypeLabel(type: ProjectType) {
  const labels: Record<ProjectType, string> = {
    website: "Website UMKM",
    web_admin: "Web Admin",
    digital_assets: "Digital Assets",
    other: "Lainnya",
  };

  return labels[type];
}

export function getUpdateTypeLabel(type: ProjectUpdateType) {
  const labels: Record<ProjectUpdateType, string> = {
    note: "Update",
    status: "Status",
    file: "File",
    invoice: "Invoice",
    revision: "Revision",
  };

  return labels[type];
}
