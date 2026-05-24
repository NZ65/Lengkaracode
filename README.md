# LengkaraCode Web App v10

Base project untuk **LengkaraCode**: website publik, client portal, mobile PWA style, admin panel desktop-only, project updates, invoice, file R2, messages, profile/settings, Services/Portfolio CRUD, Packages/Pricing CRUD, invoice management, Notification Center, dan production readiness tools.

## Stack

- Next.js + React + TypeScript
- Tailwind CSS
- Supabase Auth + PostgreSQL
- Cloudflare R2 untuk file besar
- Resend untuk email notification optional
- Fonnte untuk WhatsApp notification optional
- Vercel untuk deploy

## Jalankan Lokal

```bash
npm install
cp .env.example .env.local
npm run check:env
npm run dev
```

Setelah env, schema, dan admin role siap, buka:

```txt
http://localhost:3000
/admin/production-checklist
/api/health
```

## Fitur Utama

- Landing page soft modern dengan layanan, portfolio, dan pricing dinamis.
- Login/register dengan email/password.
- Google OAuth helper via Supabase.
- Register menyimpan nomor WhatsApp client.
- Dashboard client responsive + mobile app-like.
- Admin panel desktop-only dengan guard role admin.
- Request project.
- Project status + timeline updates.
- Invoice management: create/edit/delete, status pembayaran, due date, payment reference, dan tampilan client.
- Upload/download file via Cloudflare R2.
- Messages client-admin per project.
- Client profile untuk data bisnis dan WhatsApp.
- Admin settings untuk brand, kontak, domain, hosting, dan maintenance.
- Admin Services CRUD.
- Admin Portfolio CRUD.
- Admin Packages/Pricing CRUD.
- Notification Center client/admin.
- Helper email notification via Resend.
- Helper WhatsApp notification via Fonnte.
- Health check API dan environment checker script untuk production readiness.

## Database

Jalankan SQL di Supabase SQL Editor:

```txt
supabase/schema.sql
```

Setelah akun admin dibuat, ganti email di file ini lalu jalankan:

```txt
supabase/admin-setup.sql
```

Supabase dipakai untuk Auth + Database. Cloudflare R2 dipakai untuk file besar seperti brief, video, desain, ZIP/source code, dan asset client.

## v10 - Production Setup & Testing

Versi ini menambahkan readiness layer:

- Package/version dinaikkan ke `1.0.0`.
- Admin layout sekarang memvalidasi role `admin` sebelum membuka admin panel.
- Login redirect otomatis: admin ke `/admin`, client ke `/dashboard`.
- OAuth callback lebih aman dengan sanitasi `next` path.
- Halaman `/admin/production-checklist` untuk cek env dan langkah test.
- Endpoint `/api/health` untuk sanity check deploy.
- Script `npm run check:env` untuk validasi `.env.local`.
- SQL `supabase/admin-setup.sql` untuk promosi akun admin.
- Dokumentasi production, local testing, dan deployment checklist.

Baca detail:

- `docs/V10_PRODUCTION_SETUP.md`
- `docs/LOCAL_TESTING.md`
- `docs/DEPLOYMENT_CHECKLIST.md`

## v9 - Notifications

Versi ini menambahkan Notification Center untuk client/admin dan groundwork multi-channel:

- In-app notification via Supabase table `notifications`.
- Email notification helper via Resend env.
- WhatsApp notification helper via Fonnte env.
- Admin manual notification page.
- Automatic notifications for project update, invoice, file upload, and admin message.

Baca detailnya di `docs/NOTIFICATIONS.md`.

## v8 - Invoice Management

- `/admin/invoices` untuk membuat, edit, hapus, dan update status invoice.
- `/dashboard/invoices` untuk client melihat tagihan project.
- Field invoice: title, subtotal, discount, tax, payment method, payment reference, paid at, updated at.
- Status invoice: draft, sent, paid, cancelled.
- Overdue dihitung otomatis dari due date.
- Timeline project mendapatkan update saat invoice diterbitkan atau status invoice berubah.

## v7 - Pricing / Packages CRUD

- `/admin/packages` untuk tambah, edit, aktif/nonaktif, highlight, dan hapus paket.
- Landing page `PricingSection` membaca paket aktif dari Supabase.
- Request project client punya pilihan paket opsional.
- Database menambahkan tabel `pricing_packages`.
- Tabel `projects` mendapat kolom `package_id` opsional.

## v6 - Services & Portfolio CRUD

- `/admin/services` untuk tambah, edit, aktif/nonaktif, dan hapus layanan.
- `/admin/portfolio` untuk tambah, edit, publish/draft, dan hapus portfolio.
- Landing page `ServicesSection` membaca layanan aktif dari Supabase.
- Landing page `PortfolioSection` membaca portfolio published dari Supabase.
- Starter seed data layanan dan portfolio tersedia di `supabase/schema.sql`.
