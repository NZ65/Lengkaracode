import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { RequestProjectForm } from "@/components/dashboard/RequestProjectForm";
import { createClient } from "@/lib/supabase/server";

export default async function RequestProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  const { data: packages } = await supabase
    .from("pricing_packages")
    .select("id,name,price_label,sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <section>
      <DashboardHeader
        title="Request Project"
        subtitle="Isi brief singkat untuk website, web admin, atau digital assets."
      />
      {params.message ? (
        <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
          {params.message}
        </div>
      ) : null}
      <RequestProjectForm packages={packages ?? []} />
    </section>
  );
}
