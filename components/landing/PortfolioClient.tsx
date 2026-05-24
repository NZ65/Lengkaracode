"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { FadeInView, StaggerContainer, StaggerItem } from "@/components/ui/Motion";

interface PortfolioItem {
  title: string;
  description: string;
  category?: string | null;
  client_name?: string | null;
  image_url?: string | null;
  project_url?: string | null;
  tags?: string | null;
}

function tagsToArray(tags?: string | null) {
  return String(tags ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 4);
}

export function PortfolioClient({ items }: { items: PortfolioItem[] }) {
  return (
    <section id="portfolio" className="relative py-20 overflow-hidden">
      <motion.div
        className="absolute right-0 top-1/3 size-72 rounded-full bg-accent-pink/15 blur-3xl"
        animate={{ scale: [1, 1.2, 1], x: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-space relative">
        <FadeInView>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.3em] text-space-500">Portfolio</p>
              <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">
                Showcase project dan konsep <span className="gradient-text">digital.</span>
              </h2>
            </div>
            <p className="max-w-md text-slate-600">Admin bisa mengatur portfolio dari panel. Item yang dipublish akan muncul otomatis di halaman depan.</p>
          </div>
        </FadeInView>

        <StaggerContainer className="mt-12 grid gap-5 lg:grid-cols-3">
          {items.map((item, index) => (
            <StaggerItem key={`${item.title}-${index}`}>
              <motion.article
                className="soft-card overflow-hidden rounded-app p-0 group h-full flex flex-col"
                whileHover={{
                  scale: 1.02,
                  y: -8,
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
              >
                <div className="relative h-52 bg-gradient-to-br from-space-100 via-violet-100 to-pink-100 p-4 overflow-hidden">
                  {/* Animated gradient overlay on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-space-400/20 to-accent-purple/20 opacity-0"
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  />

                  {item.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.image_url} alt={item.title} className="h-full w-full rounded-3xl object-cover shadow-sm transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="grid h-full place-items-center rounded-3xl bg-white/60 p-6 text-center">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="text-5xl">{index === 0 ? "\uD83E\uDDFA" : index === 1 ? "\uD83C\uDF10" : "\uD83D\uDCF8"}</p>
                        <p className="mt-4 text-sm font-black uppercase tracking-[0.24em] text-space-500">LengkaraCode</p>
                      </motion.div>
                    </div>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-2">
                    <motion.span
                      className="rounded-full bg-space-50 px-3 py-1 text-xs font-black text-space-700"
                      whileHover={{ scale: 1.1 }}
                    >
                      {item.category ?? "Project"}
                    </motion.span>
                    {item.client_name ? (
                      <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-black text-slate-500">{item.client_name}</span>
                    ) : null}
                  </div>
                  <h3 className="mt-5 text-2xl font-black text-slate-950 group-hover:text-space-600 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="mt-3 min-h-20 leading-7 text-slate-600 flex-1">{item.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {tagsToArray(item.tags).map((tag) => (
                      <motion.span
                        key={tag}
                        className="rounded-full border border-slate-100 px-3 py-1 text-xs font-bold text-slate-500"
                        whileHover={{ scale: 1.1, borderColor: "rgba(91, 95, 239, 0.3)" }}
                      >
                        #{tag}
                      </motion.span>
                    ))}
                  </div>
                  {item.project_url ? (
                    <motion.div whileHover={{ scale: 1.02 }} className="mt-6">
                      <Button href={item.project_url} variant="soft" className="w-full">
                        Lihat Project
                      </Button>
                    </motion.div>
                  ) : null}
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
