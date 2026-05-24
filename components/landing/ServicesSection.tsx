import { services as fallbackServices } from "@/data/constants";
import { createClient } from "@/lib/supabase/server";
import { ServicesClient } from "./ServicesClient";

export async function ServicesSection() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("services")
    .select("id,title,description,icon,category,price_label,sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false })
    .limit(6);

  const services = data?.length
    ? data.map((service) => ({
        title: service.title,
        description: service.description,
        icon: service.icon ?? "✦",
        category: service.category ?? "Digital Service",
        price_label: service.price_label ?? "",
      }))
    : fallbackServices.map((service) => ({ ...service, category: "LengkaraCode", price_label: "" }));

  return <ServicesClient services={services} />;
}
