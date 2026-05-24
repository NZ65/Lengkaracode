-- LengkaraCode v10 admin setup
-- 1) Register dulu akun admin lewat /register atau Supabase Auth UI.
-- 2) Ganti email di bawah dengan email akun admin kamu.
-- 3) Jalankan di Supabase SQL Editor setelah supabase/schema.sql selesai.

update public.profiles
set role = 'admin', updated_at = now()
where email = 'admin@lengkaracode.com';

-- Cek hasilnya. Harus muncul role = admin.
select id, full_name, email, phone, role, created_at
from public.profiles
where email = 'admin@lengkaracode.com';
