const steps = [
  { title: "Daftar Akun", description: "Client membuat akun dengan Google atau email, lalu isi nomor WhatsApp untuk kontak project." },
  { title: "Request Project", description: "Isi kebutuhan website, web admin, desain, video, domain, hosting, atau aset digital." },
  { title: "Pantau Progress", description: "Lihat update project, status, catatan admin, invoice, dan file dari dashboard." },
  { title: "Terima Hasil", description: "Download file hasil kerja, beri revisi, dan lanjut komunikasi dari portal." },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20">
      <div className="container-space">
        <div className="max-w-2xl">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-space-500">Cara Kerja</p>
          <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">Sistemnya jelas dari request sampai project selesai.</h2>
          <p className="mt-4 text-slate-600">Halaman depan menjelaskan sistem, dashboard client dipakai untuk request dan tracking project.</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="soft-card rounded-app p-6">
              <div className="grid size-12 place-items-center rounded-2xl bg-space-500 text-lg font-black text-white shadow-floating">{index + 1}</div>
              <h3 className="mt-6 text-xl font-black text-slate-950">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
