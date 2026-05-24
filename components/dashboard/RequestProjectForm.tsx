import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { createProject } from "@/app/dashboard/request-project/actions";

type PackageOption = {
  id: string;
  name: string;
  price_label?: string | null;
};

export function RequestProjectForm({ packages = [] }: { packages?: PackageOption[] }) {
  const packageOptions = [
    { label: "Belum pilih paket / konsultasi dulu", value: "" },
    ...packages.map((plan) => ({
      label: `${plan.name}${plan.price_label ? ` - ${plan.price_label}` : ""}`,
      value: plan.id,
    })),
  ];

  return (
    <form action={createProject} className="soft-card grid gap-5 rounded-app p-6">
      <Input label="Nama Project" name="title" placeholder="Contoh: Website Laundry Maju" required />
      <div className="grid gap-5 md:grid-cols-2">
        <Select
          label="Jenis Project"
          name="type"
          options={[
            { label: "Website UMKM", value: "website" },
            { label: "Web Admin", value: "web_admin" },
            { label: "Digital Assets", value: "digital_assets" },
            { label: "Lainnya", value: "other" },
          ]}
        />
        <Select label="Paket Opsional" name="package_id" options={packageOptions} />
      </div>
      <Textarea
        label="Deskripsi Kebutuhan"
        name="description"
        placeholder="Jelaskan kebutuhan, fitur, referensi desain, domain/hosting, dan tujuan project."
        required
      />
      <div className="grid gap-5 md:grid-cols-2">
        <Input label="Budget Opsional" name="budget" type="number" placeholder="Contoh: 750000" />
        <Input label="Deadline Opsional" name="deadline" type="date" />
      </div>
      <Button type="submit">Kirim Request</Button>
    </form>
  );
}
