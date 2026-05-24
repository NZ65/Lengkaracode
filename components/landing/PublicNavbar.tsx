"use client";

import { Logo } from "@/components/brand/Logo";
import { publicNav } from "@/data/constants";
import { Button } from "@/components/ui/Button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";

export function PublicNavbar() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0.6, 0.95]);
  const blur = useTransform(scrollY, [0, 100], [12, 20]);
  const borderOpacity = useTransform(scrollY, [0, 100], [0, 0.7]);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      className="sticky top-0 z-50"
      style={{
        backdropFilter: useTransform(blur, (v) => `blur(${v}px)`),
        borderBottom: useTransform(borderOpacity, (v) => `1px solid rgba(255,255,255,${v})`),
        backgroundColor: useTransform(bgOpacity, (v) => `rgba(238,243,255,${v})`),
      }}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="container-space flex h-20 items-center justify-between gap-5">
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Logo />
        </motion.div>

        <nav className="hidden items-center gap-1 lg:flex">
          {publicNav.map((item, index) => (
            <motion.a
              key={item.href}
              href={item.href}
              className="relative rounded-2xl px-4 py-2 text-sm font-semibold text-slate-600 transition hover:text-space-700"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.span
                className="absolute inset-0 rounded-2xl bg-white/70"
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
              />
              <span className="relative">{item.label}</span>
            </motion.a>
          ))}
        </nav>

        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Button href="/login" variant="ghost" className="hidden sm:inline-flex">Login</Button>
          <Button href="/register">Daftar</Button>

          <motion.button
            className="grid size-10 place-items-center rounded-xl bg-white/60 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <motion.span
              animate={{ rotate: mobileOpen ? 45 : 0 }}
              className="text-lg"
            >
              {mobileOpen ? "✕" : "☰"}
            </motion.span>
          </motion.button>
        </motion.div>
      </div>

      {/* Mobile menu */}
      <motion.div
        className="overflow-hidden lg:hidden"
        initial={false}
        animate={{ height: mobileOpen ? "auto" : 0, opacity: mobileOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <nav className="container-space flex flex-col gap-1 pb-4">
          {publicNav.map((item, index) => (
            <motion.a
              key={item.href}
              href={item.href}
              className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-white/70 hover:text-space-700"
              initial={{ x: -20, opacity: 0 }}
              animate={mobileOpen ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </motion.a>
          ))}
        </nav>
      </motion.div>
    </motion.header>
  );
}
