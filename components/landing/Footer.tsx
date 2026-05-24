"use client";

import { motion } from "framer-motion";
import { FadeInView } from "@/components/ui/Motion";

export function Footer() {
  return (
    <FadeInView>
      <footer className="relative overflow-hidden border-t border-white/80 py-10">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-space-100/0 via-space-100/50 to-space-100/0"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <div className="container-space relative flex flex-col justify-between gap-4 text-sm text-slate-500 md:flex-row">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            &copy; {new Date().getFullYear()} LengkaraCode. All rights reserved.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {["Web", "Web Admin", "Design", "Video", "Domain", "Hosting", "Digital Assets"].map((item, i) => (
              <motion.span
                key={item}
                whileHover={{ color: "#5B5FEF", scale: 1.05 }}
                className="cursor-default"
              >
                {item}{i < 6 ? " \u2022" : ""}
              </motion.span>
            ))}
          </motion.p>
        </div>
      </footer>
    </FadeInView>
  );
}
