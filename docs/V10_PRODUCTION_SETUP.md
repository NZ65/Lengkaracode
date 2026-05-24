# LengkaraCode v10 - Production Setup

v10 fokus ke readiness: environment check, admin role guard, health API, Supabase setup, R2 storage setup, dan test plan sebelum deploy.

## 1. Setup lokal

```bash
npm install
cp .env.example .env.local
npm run check:env
npm run dev
```

Isi `.env.local` minimal:

```env
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_APP_VERSION="1.0.0"
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
R2_ACCOUNT_ID="your-cloudflare-account-id"
R2_ACCESS_KEY_ID="your-r2-access-key-id"
R2_SECRET_ACCESS_KEY="your-r2-secret-access-key"
R2_BUCKET_NAME="lengkaracode-client-files"
```

Email, Fonnte, dan web push boleh kosong saat MVP.

## 2. Supabase setup

1. Buat project Supabase.
2. Copy `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` ke `.env.local`.
3. Buka Supabase SQL Editor.
4. Jalankan seluruh isi `supabase/schema.sql`.
5. Register akun admin dari `/register`.
6. Edit email di `supabase/admin-setup.sql`.
7. Jalankan `supabase/admin-setup.sql` untuk mengubah role akun menjadi `admin`.

## 3. Google OAuth setup

Di Supabase:

1. Buka Authentication > Providers > Google.
2. Enable Google provider.
3. Isi Google Client ID dan Client Secret.
4. Tambahkan redirect URL Supabase ke Google Cloud Console.
5. Tambahkan site URL app:
   - Local: `http://localhost:3000`
   - Production: domain Vercel/custom domain.

Callback app sudah tersedia di:

```txt
/auth/callback
```

Setelah login, akun admin otomatis diarahkan ke `/admin`, sedangkan client diarahkan ke `/dashboard`.

## 4. Cloudflare R2 setup

1. Buat bucket R2, contoh: `lengkaracode-client-files`.
2. Buat R2 API token/key dengan akses bucket tersebut.
3. Isi env R2 di `.env.local` dan Vercel Environment Variables.
4. Pasang CORS dari `docs/R2_CORS.md`.
5. Test upload dari admin project detail atau menu admin files.
6. Test download dari dashboard client.

## 5. Email dan WhatsApp notification

In-app notification aktif lewat tabel `notifications`.

Email via Resend opsional:

```env
RESEND_API_KEY=""
EMAIL_FROM="LengkaraCode <noreply@your-domain.com>"
```

WhatsApp via Fonnte opsional:

```env
FONNTE_TOKEN=""
FONNTE_API_URL="https://api.fonnte.com/send"
```

Jika env kosong, helper notification akan skip channel tersebut dan tetap menyimpan in-app notification.

## 6. Production checklist page

Setelah login sebagai admin, buka:

```txt
/admin/production-checklist
```

Halaman ini menampilkan status env inti, Supabase, R2, email, Fonnte, PWA push, serta command test cepat.

## 7. Health check

Endpoint:

```txt
/api/health
```

Endpoint ini mengembalikan status boolean konfigurasi tanpa membocorkan secret value.

## 8. Sebelum deploy

Jalankan:

```bash
npm run check:env
npm run typecheck
npm run build
```

Lalu deploy ke Vercel dan isi Environment Variables yang sama seperti `.env.local`.
