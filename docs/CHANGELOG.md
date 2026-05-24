# Changelog

## v10 - Production Setup & Testing

- Bumped project package to `lengkaracode-web-v10-production` version `1.0.0`.
- Added admin role guard in admin layout so only `profiles.role = admin` can access `/admin`.
- Added post-login redirect helper: admins go to `/admin`, clients go to `/dashboard`.
- Hardened OAuth callback with safe internal `next` path handling.
- Added `/admin/production-checklist` for env/config readiness review.
- Added `/api/health` endpoint that reports safe readiness status without exposing secrets.
- Added `npm run check:env` script for `.env.local` validation.
- Added `supabase/admin-setup.sql` for promoting a registered user to admin.
- Added production, local testing, and deployment docs.

## v8 - Invoice Management

- Mengaktifkan halaman `/admin/invoices` untuk membuat, mengedit, menghapus, dan update status invoice.
- Client bisa melihat invoice di `/dashboard/invoices` lengkap dengan status, due date, total, metode pembayaran, dan catatan.
- Invoice sekarang mendukung title, subtotal, discount, tax, payment method, payment reference, paid at, dan updated at.
- Menambahkan summary card total sent/waiting, paid, dan overdue.
- Menambahkan update timeline otomatis saat invoice dibuat atau statusnya berubah.
- Menambahkan index invoice untuk client/project/status.

## v7 - Pricing / Packages CRUD

- Menambahkan halaman `/admin/packages` untuk create, update, toggle active, highlight, dan delete paket harga.
- Menambahkan server actions untuk pricing packages.
- Landing page `PricingSection` sekarang mengambil paket aktif dari Supabase.
- Request project client sekarang punya pilihan paket opsional.
- Database ditambah tabel `pricing_packages`.
- Database `projects` ditambah kolom opsional `package_id`.
- Admin sidebar ditambah menu Packages.

## v6 - Services & Portfolio CRUD

- Menambahkan halaman `/admin/services` dengan create, update, toggle active, dan delete.
- Menambahkan halaman `/admin/portfolio` dengan create, update, publish/draft, dan delete.
- Menambahkan server actions untuk services dan portfolio.
- Landing page services sekarang mengambil data aktif dari Supabase.
- Menambahkan `PortfolioSection` di landing page.
- Database services ditambah `icon`, `category`, dan `sort_order`.
- Database portfolio ditambah `category`, `client_name`, `tags`, dan `sort_order`.
- Starter seed data layanan dan portfolio ditambahkan di `supabase/schema.sql`.

## v5 - Profile & Settings

- Client profile sudah aktif untuk update nama, WhatsApp, nama bisnis, jenis bisnis, alamat/area, dan catatan kebutuhan.
- Admin settings sudah aktif untuk identitas brand, kontak, domain, hosting, dan catatan maintenance.
- Admin Clients sekarang menampilkan daftar client beserta data bisnis dan WhatsApp.
- Database ditambah kolom profile bisnis dan tabel `site_settings`.
- Bug kecil import `Link` di halaman auth dirapikan.

## v4 - Messages Center

- Menambahkan halaman `/dashboard/messages` untuk client.
- Menambahkan halaman `/admin/messages` untuk admin.
- Menambahkan component `MessageThread`.
- Menambahkan server actions `sendClientMessage` dan `sendAdminMessage`.
- Menambahkan message card di detail project client.
- Menambahkan message card di detail project admin.
- Menambahkan menu Messages di admin sidebar.

## v3 - R2 File System

- Admin upload file hasil kerja ke R2.
- Client download file dari akun.
- Client upload brief/revisi.
- Metadata file disimpan di Supabase.

## v2 - Project Management

- Project detail untuk client/admin.
- Status project, timeline, invoice dasar.

## v1 - Base

- Landing page, auth pages, client dashboard, admin panel, Supabase base, PWA base.


## v9 - Notification Center + Email/Fonnte groundwork

- Added `notifications` table and RLS policies.
- Added client notification center at `/dashboard/notifications`.
- Added admin notification center at `/admin/notifications`.
- Added notification summary card to client dashboard.
- Added manual admin notification form with optional email and WhatsApp/Fonnte send.
- Added helper modules for in-app, email, and Fonnte WhatsApp notifications.
- Added automatic notification triggers for project status, project updates, invoices, file uploads, and admin messages.
- Added documentation in `docs/NOTIFICATIONS.md`.
