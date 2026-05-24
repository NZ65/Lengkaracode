# LengkaraCode Deployment Checklist

## Vercel

- Import repository ke Vercel.
- Set Framework Preset: Next.js.
- Isi Environment Variables:
  - `NEXT_PUBLIC_SITE_URL`
  - `NEXT_PUBLIC_APP_VERSION`
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `R2_ACCOUNT_ID`
  - `R2_ACCESS_KEY_ID`
  - `R2_SECRET_ACCESS_KEY`
  - `R2_BUCKET_NAME`
  - `R2_PUBLIC_BASE_URL` jika dipakai
  - `RESEND_API_KEY` jika email aktif
  - `EMAIL_FROM` jika email aktif
  - `FONNTE_TOKEN` jika WhatsApp aktif
  - `FONNTE_API_URL`

## Supabase

- Jalankan `supabase/schema.sql`.
- Register akun admin.
- Jalankan `supabase/admin-setup.sql` setelah mengganti email admin.
- Aktifkan Google Provider jika Google login dipakai.
- Set Site URL ke domain production.
- Tambahkan redirect URL callback.

## Cloudflare R2

- Bucket sudah dibuat.
- R2 API key punya permission yang sesuai.
- CORS sudah diatur.
- Custom public domain optional sudah diarahkan jika digunakan.

## Setelah deploy

- Buka `/api/health`.
- Login admin dan buka `/admin/production-checklist`.
- Test client register/login.
- Test request project.
- Test admin update project.
- Test file upload/download.
- Test invoice.
- Test notification center.
