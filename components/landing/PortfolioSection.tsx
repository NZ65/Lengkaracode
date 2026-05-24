import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/server";
import { PortfolioClient } from "./PortfolioClient";

const fallbackItems = [
  {
    title: "Laundry Admin Dashboard",
    description: "Konsep dashboard untuk tracking order, status cucian, nota, dan laporan harian.",
    category: "Web Admin",
    client_name: "Demo Project",
    image_url: "",
    project_url: "",
    tags: "Laundry, Admin, Dashboard",
  },
  {
    title: "Menu Digital UMKM",
    description: "Website katalog produk dengan tombol order WhatsApp untuk usaha makanan dan minuman.",
    category: "Website UMKM",
    client_name: "Demo Project",
    image_url: "",
    project_url: "",
    tags: "Website, UMKM, WhatsApp",
  },
  {
    title: "Digital Asset Pack",
    description: "Aset visual untuk promosi online: poster, thumbnail, video pendek, dan foto produk.",
    category: "Digital Assets",
    client_name: "Demo Project",
    image_url: "",
    project_url: "",
    tags: "Design, Video, Assets",
  },
];

export async function PortfolioSection() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("portfolio_items")
    .select("id,title,description,category,client_name,image_url,project_url,tags,sort_order")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false })
    .limit(6);

  const items = data?.length ? data : fallbackItems;

  return <PortfolioClient items={items} />;
}
