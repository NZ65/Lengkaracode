"use client";

import { motion } from "framer-motion";
import { FadeInView, StaggerContainer, StaggerItem } from "@/components/ui/Motion";

interface ServiceData {
  title: string;
  description: string;
  icon: string;
  category: string;
  price_label: string;
}

export function ServicesClient({ services }: { services: ServiceData[] }) {
  return (
    <section id="services" className="relative py-20 overflow-hidden">
      <motion.div
        className="absolute -left-40 top-20 size-80 rounded-full bg-accent-purple/10 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-space relative">
        <FadeInView>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.3em] text-space-500">Layanan</p>
              <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">
                Satu tempat untuk kebutuhan <span className="gradient-text">digital bisnis.</span>
              </h2>
            </div>
            <p className="max-w-md text-slate-600">Fokus utama: website, web admin, desain, video pendek, domain, hosting, dan digital assets.</p>
          </div>
        </FadeInView>

        <StaggerContainer className="mt-12 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => (
            <StaggerItem key={`${service.title}-${index}`}>
              <motion.div
                className="soft-card rounded-app p-7 group cursor-default h-full"
                whileHover={{
                  scale: 1.02,
                  y: -6,
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
              >
                <motion.div
                  className={`grid size-16 place-items-center rounded-3xl text-3xl ${index % 3 === 0 ? "bg-blue-50" : index % 3 === 1 ? "bg-violet-50" : "bg-pink-50"}`}
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                  transition={{ duration: 0.5 }}
                >
                  {service.icon}
                </motion.div>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <motion.span
                    className="rounded-full bg-space-50 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-space-600"
                    whileHover={{ scale: 1.05 }}
                  >
                    {service.category}
                  </motion.span>
                  {service.price_label ? (
                    <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-black text-slate-500">
                      {service.price_label}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-4 text-2xl font-black text-slate-950 group-hover:text-space-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
