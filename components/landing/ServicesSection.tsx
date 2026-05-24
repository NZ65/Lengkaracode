import { services as fallbackServices } from "@/data/constants";
import { createClient } from "@/lib/supabase/server";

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

  return (
    <section id="services" className="py-20">
      <div className="container-space">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-space-500">Layanan</p>
            <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">Satu tempat untuk kebutuhan digital bisnis.</h2>
          </div>
          <p className="max-w-md text-slate-600">Fokus utama: website, web admin, desain, video pendek, domain, hosting, dan digital assets.</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => (
            <div key={`${service.title}-${index}`} className="soft-card rounded-app p-7">
              <div className={`grid size-14 place-items-center rounded-3xl text-2xl ${index % 3 === 0 ? "bg-blue-50" : index % 3 === 1 ? "bg-violet-50" : "bg-pink-50"}`}>
                {service.icon}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-space-50 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-space-600">{service.category}</span>
                {service.price_label ? <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-black text-slate-500">{service.price_label}</span> : null}
              </div>
              <h3 className="mt-4 text-2xl font-black text-slate-950">{service.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
