import { pricingPlans } from "@/data/constants";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/server";

type PublicPlan = {
  id?: string;
  name: string;
  description: string;
  price_label?: string | null;
  price?: string;
  features: string[] | string | null;
  badge?: string | null;
  cta_label?: string | null;
  is_highlighted?: boolean | null;
};

function parseFeatures(features: PublicPlan["features"]) {
  if (Array.isArray(features)) return features;

  return String(features ?? "")
    .split("\n")
    .map((feature) => feature.trim())
    .filter(Boolean);
}

export async function PricingSection() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("pricing_packages")
    .select("id,name,description,price_label,features,badge,cta_label,sort_order,is_highlighted")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false })
    .limit(6);

  const plans: PublicPlan[] = data?.length
    ? data.map((plan) => ({ ...plan, features: plan.features ?? "" }))
    : pricingPlans.map((plan, index) => ({
        ...plan,
        price_label: plan.price,
        badge: index === 1 ? "Best Choice" : null,
        cta_label: "Mulai Project",
        is_highlighted: index === 1,
      }));

  return (
    <section id="pricing" className="py-20">
      <div className="container-space">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-space-500">Paket</p>
            <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">Paket bisa diatur langsung dari admin panel.</h2>
          </div>
          <p className="max-w-md text-slate-600">Tampilkan harga mulai dari, fitur paket, badge rekomendasi, dan call-to-action tanpa edit kode landing page.</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {plans.map((plan, index) => {
            const features = parseFeatures(plan.features);
            const highlighted = Boolean(plan.is_highlighted) || index === 1;

            return (
              <div key={plan.id ?? plan.name} className={`soft-card relative rounded-app p-7 ${highlighted ? "ring-4 ring-space-200" : ""}`}>
                {plan.badge ? (
                  <span className="absolute right-6 top-6 rounded-full bg-space-500 px-3 py-1 text-xs font-black text-white shadow-sm">
                    {plan.badge}
                  </span>
                ) : null}
                <h3 className="pr-24 text-2xl font-black text-slate-950">{plan.name}</h3>
                <p className="mt-3 text-slate-600">{plan.description}</p>
                <p className="mt-6 text-3xl font-black text-space-600">{plan.price_label ?? plan.price}</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-600">
                  {features.map((feature) => (
                    <li key={feature} className="flex gap-3"><span className="text-space-500">✓</span>{feature}</li>
                  ))}
                </ul>
                <Button href="/register" variant={highlighted ? "primary" : "secondary"} className="mt-7 w-full">
                  {plan.cta_label ?? "Mulai Project"}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
