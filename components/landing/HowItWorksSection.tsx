"use client";

import { motion } from "framer-motion";
import { FadeInView, StaggerContainer, StaggerItem, fadeInUp } from "@/components/ui/Motion";

const steps = [
  { title: "Daftar Akun", description: "Client membuat akun dengan Google atau email, lalu isi nomor WhatsApp untuk kontak project.", icon: "01" },
  { title: "Request Project", description: "Isi kebutuhan website, web admin, desain, video, domain, hosting, atau aset digital.", icon: "02" },
  { title: "Pantau Progress", description: "Lihat update project, status, catatan admin, invoice, dan file dari dashboard.", icon: "03" },
  { title: "Terima Hasil", description: "Download file hasil kerja, beri revisi, dan lanjut komunikasi dari portal.", icon: "04" },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-20 overflow-hidden">
      {/* Background decoration */}
      <motion.div
        className="absolute -right-32 top-1/2 size-96 rounded-full bg-gradient-to-br from-space-100 to-accent-blue/10 blur-3xl"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-space relative">
        <FadeInView>
          <div className="max-w-2xl">
            <motion.p
              className="text-sm font-black uppercase tracking-[0.3em] text-space-500"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Cara Kerja
            </motion.p>
            <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">
              Sistemnya jelas dari request sampai project <span className="gradient-text">selesai.</span>
            </h2>
            <p className="mt-4 text-slate-600">Halaman depan menjelaskan sistem, dashboard client dipakai untuk request dan tracking project.</p>
          </div>
        </FadeInView>

        <StaggerContainer className="mt-12 grid gap-5 md:grid-cols-4">
          {steps.map((step, index) => (
            <StaggerItem key={step.title}>
              <motion.div
                className="soft-card relative rounded-app p-6 group cursor-default"
                whileHover={{
                  scale: 1.02,
                  y: -8,
                  transition: { duration: 0.3 },
                }}
              >
                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className="absolute -right-3 top-1/2 hidden h-0.5 w-6 bg-gradient-to-r from-space-300 to-transparent md:block" />
                )}

                <motion.div
                  className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-space-500 to-accent-purple text-lg font-black text-white shadow-floating"
                  whileHover={{ rotate: [0, -5, 5, 0], scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                >
                  {step.icon}
                </motion.div>

                <h3 className="mt-6 text-xl font-black text-slate-950 group-hover:text-space-600 transition-colors">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>

                {/* Shimmer effect on hover */}
                <div className="absolute inset-0 rounded-app overflow-hidden pointer-events-none">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full"
                    whileHover={{ x: "200%" }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
