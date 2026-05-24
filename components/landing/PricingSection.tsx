import { pricingPlans } from "@/data/constants";
import { createClient } from "@/lib/supabase/server";
import { PricingClient } from "./PricingClient";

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

  return <PricingClient plans={plans} />;
}
