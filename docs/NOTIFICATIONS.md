# LengkaraCode Notification System

Versi v9 menambahkan dasar notification system multi-channel.

## Channel

1. **In-app notification**
   - Disimpan di tabel `notifications`.
   - Client melihat di `/dashboard/notifications`.
   - Admin melihat/mengirim manual di `/admin/notifications`.

2. **Email notification**
   - Helper: `lib/notifications/email.ts`.
   - Provider default disiapkan untuk Resend.
   - Isi `.env.local`:

```env
RESEND_API_KEY=""
EMAIL_FROM="LengkaraCode <noreply@your-domain.com>"
```

3. **WhatsApp notification via Fonnte**
   - Helper: `lib/notifications/fonnte.ts`.
   - Isi `.env.local`:

```env
FONNTE_TOKEN=""
FONNTE_API_URL="https://api.fonnte.com/send"
```

4. **Web push / PWA notification**
   - Belum diaktifkan penuh di v9.
   - Struktur PWA sudah ada di `public/manifest.json` dan `public/sw.js`.
   - Tahap berikutnya bisa tambah VAPID key, subscription table, dan push sender.

## Trigger otomatis yang sudah disiapkan

- Admin update status project → notification ke client.
- Admin tambah progress/update project → notification ke client.
- Admin buat/update invoice → notification ke client.
- Admin upload file ke project → notification ke client.
- Admin kirim pesan ke client → notification ke client.

## Catatan MVP

- In-app selalu aktif.
- Email/WhatsApp akan otomatis skip kalau token/env belum diisi.
- Untuk WhatsApp, nomor client diambil dari `profiles.phone`.
- Untuk keamanan, file tetap di Cloudflare R2 dan data notification di Supabase.
