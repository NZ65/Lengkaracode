"use client";

import { sampleUpdates } from "@/data/constants";
import { StatusBadge } from "@/components/ui/Badge";
import { motion } from "framer-motion";
import { FadeInView, StaggerContainer, StaggerItem, scaleIn } from "@/components/ui/Motion";

export function PreviewSection() {
  return (
    <section id="preview" className="relative py-20 overflow-hidden">
      <motion.div
        className="absolute left-1/2 top-0 -translate-x-1/2 size-[600px] rounded-full bg-gradient-to-br from-space-200/30 to-accent-blue/10 blur-3xl"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-space relative">
        <FadeInView>
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-space-500">Preview Sistem</p>
            <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">
              Client tahu progress, admin mudah <span className="gradient-text">mengelola.</span>
            </h2>
            <p className="mt-4 text-slate-600">Tampilan desktop dibuat seperti SaaS dashboard, sedangkan mobile terasa seperti aplikasi PWA.</p>
          </div>
        </FadeInView>

        <FadeInView variants={scaleIn}>
          <motion.div
            className="overflow-hidden rounded-[2.2rem] border border-white/80 bg-white shadow-soft"
            whileHover={{ boxShadow: "0 40px 100px rgba(91, 95, 239, 0.15)" }}
            transition={{ duration: 0.4 }}
          >
            <div className="grid lg:grid-cols-[260px_1fr_320px]">
              {/* Sidebar */}
              <aside className="hidden bg-gradient-to-b from-space-700 to-space-900 p-6 text-white lg:block">
                <motion.div
                  className="text-2xl font-black"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  LengkaraCode
                </motion.div>
                <nav className="mt-12 space-y-3 text-sm font-semibold text-white/70">
                  {[
                    "Dashboard",
                    "Projects",
                    "Updates",
                    "Invoices",
                    "Files",
                    "Settings",
                  ].map((item, index) => (
                    <motion.div
                      key={item}
                      className={`rounded-2xl px-4 py-3 ${index === 0 ? "bg-white text-space-700 shadow-sm" : "hover:bg-white/10"}`}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + index * 0.08 }}
                      whileHover={index !== 0 ? { x: 4, backgroundColor: "rgba(255,255,255,0.1)" } : undefined}
                    >
                      {item}
                    </motion.div>
                  ))}
                </nav>
              </aside>

              {/* Main content */}
              <main className="bg-space-50 p-5 md:p-8">
                <motion.div
                  className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <div>
                    <p className="text-sm font-bold text-slate-500">Client Dashboard</p>
                    <h3 className="text-3xl font-black text-slate-950">Hi, Client &#x1F44B;</h3>
                  </div>
                  <div className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-500 shadow-sm">Search project...</div>
                </motion.div>

                <motion.div
                  className="rounded-app bg-white p-6 shadow-sm"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  whileHover={{ boxShadow: "0 20px 50px rgba(91, 95, 239, 0.1)" }}
                >
                  <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                    <div>
                      <p className="text-sm font-bold text-space-500">Website UMKM</p>
                      <h4 className="mt-2 text-3xl font-black text-slate-950">Landing page + katalog produk</h4>
                      <p className="mt-3 max-w-xl text-slate-500">Progress sedang berjalan. Admin akan mengirim preview desain dan file melalui dashboard.</p>
                    </div>
                    <motion.div
                      className="grid size-28 place-items-center rounded-full bg-gradient-to-br from-space-100 to-space-200 text-3xl font-black text-space-600"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      72%
                    </motion.div>
                  </div>
                </motion.div>

                <div className="mt-5 grid gap-5 md:grid-cols-3">
                  {[
                    { label: "Project", value: "2", bg: "bg-blue-50" },
                    { label: "Invoice", value: "1", bg: "bg-pink-50" },
                    { label: "Files", value: "4", bg: "bg-teal-50" },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      className={`rounded-app ${stat.bg} p-5`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                      whileHover={{ scale: 1.03, y: -4 }}
                    >
                      <p className="text-sm font-bold text-slate-500">{stat.label}</p>
                      <motion.p
                        className="mt-2 text-3xl font-black"
                        initial={{ scale: 0.5 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1 + i * 0.1, type: "spring" }}
                      >
                        {stat.value}
                      </motion.p>
                    </motion.div>
                  ))}
                </div>
              </main>

              {/* Right sidebar */}
              <aside className="bg-white p-5 md:p-8">
                <motion.div
                  className="flex items-center justify-between"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                >
                  <h4 className="text-xl font-black text-slate-950">Latest Updates</h4>
                  <StatusBadge status="in_progress" />
                </motion.div>
                <div className="mt-6 space-y-4">
                  {sampleUpdates.map((update, i) => (
                    <motion.div
                      key={update.title}
                      className="rounded-3xl border border-slate-100 bg-slate-50 p-4"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 + i * 0.12 }}
                      whileHover={{ scale: 1.02, borderColor: "rgba(91, 95, 239, 0.2)" }}
                    >
                      <p className="text-xs font-bold text-space-500">{update.time}</p>
                      <p className="mt-1 font-black text-slate-950">{update.title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-500">{update.body}</p>
                    </motion.div>
                  ))}
                </div>
              </aside>
            </div>
          </motion.div>
        </FadeInView>
      </div>
    </section>
  );
}
