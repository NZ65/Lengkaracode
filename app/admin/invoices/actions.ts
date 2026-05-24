"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createNotification } from "@/lib/notifications/create";
import type { InvoiceStatus } from "@/types";

function getString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function getNumber(formData: FormData, key: string, fallback = 0) {
  const raw = String(formData.get(key) ?? "").replace(/[^0-9.-]/g, "");
  const value = Number(raw);
  return Number.isFinite(value) ? value : fallback;
}

async function ensureAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") redirect("/dashboard");

  return { supabase, user };
}

function invoicesRedirect(message: string) {
  redirect(`/admin/invoices?message=${encodeURIComponent(message)}`);
}

function buildInvoiceNumber() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const code = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `INV-${y}${m}${d}-${code}`;
}

export async function createInvoice(formData: FormData) {
  const { supabase, user } = await ensureAdmin();
  const projectId = getString(formData, "project_id");
  const clientId = getString(formData, "client_id");
  const title = getString(formData, "title") || "Invoice Project";
  const subtotal = getNumber(formData, "subtotal", 0);
  const discount = getNumber(formData, "discount", 0);
  const tax = getNumber(formData, "tax", 0);
  const amount = Math.max(subtotal - discount + tax, 0);
  const dueDate = getString(formData, "due_date") || null;
  const notes = getString(formData, "notes") || null;
  const paymentMethod = getString(formData, "payment_method") || null;
  const invoiceNumber = getString(formData, "invoice_number") || buildInvoiceNumber();

  if (!projectId || !clientId || amount <= 0) {
    invoicesRedirect("Project, client, dan nominal invoice wajib diisi");
  }

  const { error } = await supabase.from("invoices").insert({
    project_id: projectId,
    client_id: clientId,
    invoice_number: invoiceNumber,
    title,
    subtotal,
    discount,
    tax,
    amount,
    status: "sent",
    due_date: dueDate,
    notes,
    payment_method: paymentMethod,
  });

  if (error) invoicesRedirect(error.message);

  await supabase.from("project_updates").insert({
    project_id: projectId,
    client_id: clientId,
    title: "Invoice baru diterbitkan",
    body: `${invoiceNumber} untuk ${title} sudah dibuat dengan total ${amount}.`,
    type: "invoice",
    created_by: user.id,
  });

  await createNotification(supabase, {
    userId: clientId,
    actorId: user.id,
    projectId,
    title: "Invoice baru diterbitkan",
    body: `${invoiceNumber} untuk ${title} sudah dibuat dengan total Rp${amount.toLocaleString("id-ID")}.`,
    type: "invoice",
    actionUrl: "/dashboard/invoices",
    sendEmail: true,
    sendWhatsapp: true,
  });

  revalidatePath("/admin/invoices");
  revalidatePath(`/admin/projects/${projectId}`);
  revalidatePath("/dashboard/invoices");
  revalidatePath(`/dashboard/projects/${projectId}`);
  invoicesRedirect("Invoice berhasil dibuat");
}

export async function updateInvoiceStatus(formData: FormData) {
  const { supabase, user } = await ensureAdmin();
  const id = getString(formData, "id");
  const projectId = getString(formData, "project_id");
  const clientId = getString(formData, "client_id");
  const invoiceNumber = getString(formData, "invoice_number");
  const status = getString(formData, "status") as InvoiceStatus;
  const paymentReference = getString(formData, "payment_reference") || null;

  if (!id || !status) invoicesRedirect("Invoice/status tidak ditemukan");

  const payload: Record<string, unknown> = {
    status,
    payment_reference: paymentReference,
    paid_at: status === "paid" ? new Date().toISOString() : null,
    updated_at: new Date().toISOString(),
  };

  const { error } = await supabase.from("invoices").update(payload).eq("id", id);

  if (error) invoicesRedirect(error.message);

  if (projectId && clientId) {
    await supabase.from("project_updates").insert({
      project_id: projectId,
      client_id: clientId,
      title: "Status invoice diperbarui",
      body: `${invoiceNumber || "Invoice"} sekarang berstatus ${status}.`,
      type: "invoice",
      created_by: user.id,
    });

    await createNotification(supabase, {
      userId: clientId,
      actorId: user.id,
      projectId,
      title: "Status invoice diperbarui",
      body: `${invoiceNumber || "Invoice"} sekarang berstatus ${status}.`,
      type: "invoice",
      actionUrl: "/dashboard/invoices",
      sendEmail: true,
      sendWhatsapp: status === "paid",
    });
  }

  revalidatePath("/admin/invoices");
  revalidatePath("/dashboard/invoices");
  if (projectId) {
    revalidatePath(`/admin/projects/${projectId}`);
    revalidatePath(`/dashboard/projects/${projectId}`);
  }
  invoicesRedirect("Status invoice berhasil diperbarui");
}

export async function updateInvoice(formData: FormData) {
  const { supabase } = await ensureAdmin();
  const id = getString(formData, "id");
  const projectId = getString(formData, "project_id");
  const title = getString(formData, "title") || "Invoice Project";
  const subtotal = getNumber(formData, "subtotal", 0);
  const discount = getNumber(formData, "discount", 0);
  const tax = getNumber(formData, "tax", 0);
  const amount = Math.max(subtotal - discount + tax, 0);
  const dueDate = getString(formData, "due_date") || null;
  const notes = getString(formData, "notes") || null;
  const paymentMethod = getString(formData, "payment_method") || null;

  if (!id || amount <= 0) invoicesRedirect("Invoice dan nominal wajib diisi");

  const { error } = await supabase
    .from("invoices")
    .update({
      title,
      subtotal,
      discount,
      tax,
      amount,
      due_date: dueDate,
      notes,
      payment_method: paymentMethod,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) invoicesRedirect(error.message);

  revalidatePath("/admin/invoices");
  revalidatePath("/dashboard/invoices");
  if (projectId) {
    revalidatePath(`/admin/projects/${projectId}`);
    revalidatePath(`/dashboard/projects/${projectId}`);
  }
  invoicesRedirect("Invoice berhasil diperbarui");
}

export async function deleteInvoice(formData: FormData) {
  const { supabase } = await ensureAdmin();
  const id = getString(formData, "id");

  if (!id) invoicesRedirect("ID invoice tidak ditemukan");

  const { error } = await supabase.from("invoices").delete().eq("id", id);
  if (error) invoicesRedirect(error.message);

  revalidatePath("/admin/invoices");
  revalidatePath("/dashboard/invoices");
  invoicesRedirect("Invoice berhasil dihapus");
}
