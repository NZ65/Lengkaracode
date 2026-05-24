"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { FadeInView, StaggerContainer, StaggerItem } from "@/components/ui/Motion";

interface PricingPlan {
  id?: string;
  name: string;
  description: string;
  price_label?: string | null;
  price?: string;
  features: string[] | string | null;
  badge?: string | null;
  cta_label?: string | null;
  is_highlighted?: boolean | null;
}

function parseFeatures(features: PricingPlan["features"]) {
  if (Array.isArray(features)) return features;
  return String(features ?? "")
    .split("\n")
    .map((feature) => feature.trim())
    .filter(Boolean);
}

export function PricingClient({ plans }: { plans: PricingPlan[] }) {
  return (
    <section id="pricing" className="relative py-20 overflow-hidden">
      <motion.div
        className="absolute left-1/3 bottom-0 size-96 rounded-full bg-gradient-to-t from-accent-mint/15 to-space-200/10 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-space relative">
        <FadeInView>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-black uppercase tracking-[0.3em] text-space-500">Paket</p>
              <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">
                Paket bisa diatur langsung dari <span className="gradient-text">admin panel.</span>
              </h2>
            </div>
            <p className="max-w-md text-slate-600">Tampilkan harga mulai dari, fitur paket, badge rekomendasi, dan call-to-action tanpa edit kode landing page.</p>
          </div>
        </FadeInView>

        <StaggerContainer className="mt-12 grid gap-5 md:grid-cols-3">
          {plans.map((plan, index) => {
            const features = parseFeatures(plan.features);
            const highlighted = Boolean(plan.is_highlighted) || index === 1;

            return (
              <StaggerItem key={plan.id ?? plan.name}>
                <motion.div
                  className={`soft-card relative rounded-app p-7 h-full flex flex-col ${highlighted ? "ring-4 ring-space-200" : ""}`}
                  whileHover={{
                    scale: 1.03,
                    y: -8,
                    transition: { duration: 0.3, ease: "easeOut" },
                  }}
                >
                  {/* Glow effect for highlighted */}
                  {highlighted && (
                    <motion.div
                      className="absolute -inset-1 rounded-app bg-gradient-to-br from-space-400/20 to-accent-purple/20 blur-xl -z-10"
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}

                  {plan.badge ? (
                    <motion.span
                      className="absolute right-6 top-6 rounded-full bg-gradient-to-r from-space-500 to-accent-purple px-3 py-1 text-xs font-black text-white shadow-floating"
                      initial={{ scale: 0, rotate: -10 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5, type: "spring" }}
                      animate={{ y: [0, -3, 0] }}
                    >
                      {plan.badge}
                    </motion.span>
                  ) : null}

                  <h3 className="pr-24 text-2xl font-black text-slate-950">{plan.name}</h3>
                  <p className="mt-3 text-slate-600">{plan.description}</p>

                  <motion.p
                    className="mt-6 text-3xl font-black text-space-600"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring" }}
                  >
                    {plan.price_label ?? plan.price}
                  </motion.p>

                  <ul className="mt-6 space-y-3 text-sm text-slate-600 flex-1">
                    {features.map((feature, i) => (
                      <motion.li
                        key={feature}
                        className="flex gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + i * 0.08 }}
                      >
                        <motion.span
                          className="text-space-500"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                        >
                          &#x2713;
                        </motion.span>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="mt-7">
                    <Button href="/register" variant={highlighted ? "primary" : "secondary"} className="w-full">
                      {plan.cta_label ?? "Mulai Project"}
                    </Button>
                  </motion.div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
