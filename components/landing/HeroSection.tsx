"use client";

import { LogoMark } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import { motion } from "framer-motion";
import { FloatingElement, GlowOrb, FadeInView, fadeInLeft, fadeInRight } from "@/components/ui/Motion";

function Particles() {
  return (
    <div className="particles-container">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: `-${Math.random() * 20}px`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${8 + Math.random() * 6}s`,
            width: `${2 + Math.random() * 4}px`,
            height: `${2 + Math.random() * 4}px`,
            background: i % 3 === 0
              ? "rgba(91, 95, 239, 0.5)"
              : i % 3 === 1
                ? "rgba(139, 92, 246, 0.4)"
                : "rgba(56, 189, 248, 0.4)",
          }}
        />
      ))}
    </div>
  );
}

function PhonePreview() {
  return (
    <FloatingElement duration={5} distance={10}>
      <motion.div
        className="mx-auto w-full max-w-[340px] rounded-[2.6rem] border-[10px] border-white bg-white p-4 shadow-soft"
        initial={{ opacity: 0, scale: 0.8, rotateY: 15 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="mx-auto mb-5 h-7 w-28 rounded-full bg-slate-950" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LogoMark className="size-11 rounded-full" />
            <div>
              <p className="text-xs text-slate-400">Hello, Client!</p>
              <p className="text-sm font-black text-slate-900">Project Portal</p>
            </div>
          </div>
          <div className="flex gap-2">
            <motion.span
              className="grid size-10 place-items-center rounded-2xl bg-slate-50"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              &#x2315;
            </motion.span>
            <motion.span
              className="grid size-10 place-items-center rounded-2xl bg-slate-50"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
              &#x25D4;
            </motion.span>
          </div>
        </div>

        <motion.div
          className="mt-5 overflow-hidden rounded-[1.8rem] bg-gradient-to-br from-space-400 to-accent-purple p-5 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold">Project Progress</p>
            <motion.span
              className="rounded-full bg-white/20 px-2 py-1 text-xs"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Live
            </motion.span>
          </div>
          <motion.p
            className="mt-4 text-5xl font-black"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.5, type: "spring" }}
          >
            72%
          </motion.p>
          <p className="mt-1 text-sm text-white/80">Website UMKM &bull; In Progress</p>
        </motion.div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          {[
            ["Projects", "2", "bg-blue-50"],
            ["Invoice", "1", "bg-pink-50"],
            ["Files", "4", "bg-teal-50"],
            ["Messages", "3", "bg-amber-50"],
          ].map(([label, value, bg], idx) => (
            <motion.div
              key={label}
              className={`rounded-[1.5rem] ${bg} p-4`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4 + idx * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <p className="text-xs font-semibold text-slate-500">{label}</p>
              <p className="mt-2 text-2xl font-black text-slate-950">{value}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-4 rounded-[1.5rem] bg-slate-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          <p className="text-xs font-bold text-slate-500">Latest Update</p>
          <p className="mt-1 text-sm font-bold text-slate-900">Desain homepage sedang dibuat</p>
        </motion.div>
      </motion.div>
    </FloatingElement>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-grid py-16 md:py-24">
      <Particles />

      <GlowOrb className="absolute -left-20 top-20 size-80 rounded-full bg-accent-pink/30 blur-3xl" delay={0} />
      <GlowOrb className="absolute right-0 top-16 size-96 rounded-full bg-accent-blue/25 blur-3xl" delay={1.5} />
      <GlowOrb className="absolute left-1/3 bottom-0 size-72 rounded-full bg-accent-purple/20 blur-3xl" delay={3} />

      {/* Animated geometric shapes */}
      <motion.div
        className="absolute left-10 top-40 size-16 rounded-2xl border-2 border-space-200/40 bg-white/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute right-20 bottom-32 size-12 rounded-full border-2 border-accent-blue/30 bg-accent-blue/10"
        animate={{ y: [-10, 10, -10], scale: [1, 1.2, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-1/4 top-20 size-8 rounded-lg bg-accent-pink/30"
        animate={{ rotate: [-10, 10, -10], y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-space relative grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <FadeInView variants={fadeInLeft}>
          <motion.div
            className="mb-6 inline-flex rounded-full border border-space-200 bg-white/70 px-4 py-2 text-sm font-bold text-space-700 shadow-sm"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(91, 95, 239, 0.15)" }}
          >
            <motion.span
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mr-2"
            >
              &#x2728;
            </motion.span>
            Client portal + web admin + digital assets
          </motion.div>

          <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl">
            <span>Kelola Project Website & Digital Asset dalam </span>
            <span className="gradient-text-animated">Satu Dashboard</span>
          </h1>

          <motion.p
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-600"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            LengkaraCode membantu bisnis kecil membuat website, web admin, desain, video, domain, hosting, dan aset digital. Client bisa request project, pantau progress, lihat invoice, dan download file hasil kerja.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
              <Button href="/register">Daftar Akun Client</Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
              <Button href="#preview" variant="secondary">Lihat Preview Sistem</Button>
            </motion.div>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            {(["pending", "in_progress", "waiting_review", "completed"] as const).map((status, i) => (
              <motion.div
                key={status}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.1, duration: 0.3 }}
                whileHover={{ y: -3, scale: 1.1 }}
              >
                <StatusBadge status={status} />
              </motion.div>
            ))}
          </motion.div>
        </FadeInView>

        <FadeInView variants={fadeInRight} delay={0.3}>
          <PhonePreview />
        </FadeInView>
      </div>
    </section>
  );
}
