import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { register } from "./actions";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center bg-grid px-4 py-10">
      <form action={register} className="soft-card w-full max-w-md rounded-app p-8">
        <Logo className="mb-8" />

        <h1 className="text-3xl font-black text-slate-950">Daftar Akun</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">Buat akun untuk request project dan pantau progress lewat dashboard.</p>

        {params.message ? (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
            {params.message}
          </div>
        ) : null}

        <div className="mt-7 grid gap-4">
          <Input label="Nama Lengkap" name="full_name" placeholder="Nama kamu" required />
          <Input label="Nomor WhatsApp" name="phone" type="tel" placeholder="08xxxxxxxxxx" required />
          <Input label="Email" name="email" type="email" placeholder="nama@email.com" required />
          <Input label="Password" name="password" type="password" placeholder="Minimal 6 karakter" required />
        </div>

        <Button type="submit" className="mt-7 w-full">
          Buat Akun
        </Button>

        <p className="mt-6 text-center text-sm text-slate-500">
          Sudah punya akun? <Link href="/login" className="font-bold text-space-600">Login</Link>
        </p>
      </form>
    </main>
  );
}
