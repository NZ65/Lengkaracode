import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { login, loginWithGoogle } from "./actions";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string; redirect?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center bg-grid px-4 py-10">
      <div className="soft-card w-full max-w-md rounded-app p-8">
        <Logo className="mb-8" />

        <h1 className="text-3xl font-black text-slate-950">Login</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">Masuk ke client portal atau admin panel.</p>

        {params.message ? (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
            {params.message}
          </div>
        ) : null}

        <form action={loginWithGoogle}>
          <Button type="submit" variant="secondary" className="mt-7 w-full">
            Login dengan Google
          </Button>
        </form>

        <div className="mt-3 rounded-2xl bg-green-50 p-4 text-sm leading-6 text-green-700">
          <strong>WhatsApp:</strong> untuk MVP, nomor WhatsApp dipakai sebagai kontak client. Login OTP WhatsApp bisa ditambahkan di tahap berikutnya.
        </div>

        <div className="my-6 flex items-center gap-3 text-xs font-bold text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          atau login dengan email
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <form action={login}>
          <input type="hidden" name="redirect" value={params.redirect ?? "/dashboard"} />

          <div className="grid gap-4">
            <Input label="Email" name="email" type="email" placeholder="nama@email.com" required />
            <Input label="Password" name="password" type="password" placeholder="••••••••" required />
          </div>

          <Button type="submit" className="mt-7 w-full">
            Login
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Belum punya akun? <Link href="/register" className="font-bold text-space-600">Daftar</Link>
        </p>
      </div>
    </main>
  );
}
