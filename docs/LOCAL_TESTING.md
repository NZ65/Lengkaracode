# LengkaraCode Local Testing Plan

Gunakan checklist ini setelah schema Supabase dan env selesai.

## Auth dan role

- Register akun client dari `/register`.
- Register akun admin dari `/register`.
- Jalankan `supabase/admin-setup.sql` untuk akun admin.
- Login sebagai client harus masuk ke `/dashboard`.
- Login sebagai admin harus masuk ke `/admin`.
- Akses `/admin` dengan akun client harus dilempar ke `/dashboard`.

## Client flow

- Buka dashboard client.
- Request project baru.
- Lihat project di `/dashboard/projects`.
- Buka detail project.
- Kirim pesan ke admin.
- Upload file brief/revisi jika R2 sudah aktif.
- Lihat invoice di `/dashboard/invoices` setelah admin membuat invoice.
- Lihat notification di `/dashboard/notifications`.

## Admin flow

- Buka `/admin`.
- Buka `/admin/projects` dan cek request client.
- Buka detail project.
- Update status project.
- Tambah project update.
- Upload file ke project.
- Buat invoice.
- Balas pesan client.
- Kirim notification manual dari `/admin/notifications`.

## Storage flow

- Pastikan env R2 sudah diisi.
- Pastikan CORS R2 sudah dipasang.
- Upload file dari admin.
- Cek metadata file masuk ke tabel `project_files`.
- Download file dari akun client.

## Notification flow

- Project status update membuat notification client.
- Project update membuat notification client.
- Invoice baru membuat notification client.
- File upload membuat notification client.
- Admin message membuat notification client.
- Mark as read dan mark all as read bekerja di client notification center.

## Production sanity check

- Buka `/api/health`.
- Buka `/admin/production-checklist`.
- Jalankan `npm run check:env`.
- Jalankan `npm run typecheck`.
- Jalankan `npm run build`.
