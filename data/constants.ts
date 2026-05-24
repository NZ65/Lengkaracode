import type { ProjectStatus, ServiceItem } from "@/types";

export const publicNav = [
  { label: "Cara Kerja", href: "#how-it-works" },
  { label: "Layanan", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Preview", href: "#preview" },
  { label: "Paket", href: "#pricing" },
];

export const services: ServiceItem[] = [
  {
    title: "Website UMKM",
    description: "Profil usaha, katalog produk, landing page, menu digital, domain, dan hosting.",
    icon: "🌐",
  },
  {
    title: "Web Admin",
    description: "Sistem kasir, laundry, stok barang, booking, invoice, dan laporan usaha.",
    icon: "🧩",
  },
  {
    title: "Digital Assets",
    description: "Desain poster, video pendek, foto stock, template visual, dan aset promosi.",
    icon: "📸",
  },
];

export const projectStatuses: ProjectStatus[] = [
  "pending",
  "approved",
  "in_progress",
  "waiting_review",
  "revision",
  "completed",
  "cancelled",
];

export const clientNav = [
  { label: "Dashboard", href: "/dashboard", icon: "⌂" },
  { label: "My Projects", href: "/dashboard/projects", icon: "▦" },
  { label: "Request Project", href: "/dashboard/request-project", icon: "+" },
  { label: "Invoices", href: "/dashboard/invoices", icon: "◴" },
  { label: "Files", href: "/dashboard/files", icon: "⇩" },
  { label: "Messages", href: "/dashboard/messages", icon: "✉" },
  { label: "Notifications", href: "/dashboard/notifications", icon: "🔔" },
  { label: "Profile", href: "/dashboard/profile", icon: "◉" },
];

export const mobileClientNav = [
  { label: "Home", href: "/dashboard", icon: "⌂" },
  { label: "Projects", href: "/dashboard/projects", icon: "▦" },
  { label: "Request", href: "/dashboard/request-project", icon: "+" },
  { label: "Files", href: "/dashboard/files", icon: "⇩" },
  { label: "Profile", href: "/dashboard/profile", icon: "◉" },
];

export const adminNav = [
  { label: "Dashboard", href: "/admin", icon: "⌂" },
  { label: "Clients / Users", href: "/admin/clients", icon: "☻" },
  { label: "Projects / Requests", href: "/admin/projects", icon: "▦" },
  { label: "Invoices", href: "/admin/invoices", icon: "◴" },
  { label: "Files / Assets", href: "/admin/files", icon: "⇩" },
  { label: "Messages", href: "/admin/messages", icon: "✉" },
  { label: "Notifications", href: "/admin/notifications", icon: "🔔" },
  { label: "Services", href: "/admin/services", icon: "✦" },
  { label: "Packages", href: "/admin/packages", icon: "◈" },
  { label: "Portfolio", href: "/admin/portfolio", icon: "◇" },
  { label: "Settings", href: "/admin/settings", icon: "⚙" },
  { label: "Production", href: "/admin/production-checklist", icon: "✓" },
];

export const pricingPlans = [
  {
    name: "Starter Web",
    price: "Mulai Rp300K",
    description: "Website sederhana untuk profil usaha atau promosi layanan.",
    features: ["1 halaman", "Responsive", "Tombol WhatsApp", "Domain & hosting optional"],
  },
  {
    name: "Digital UMKM",
    price: "Mulai Rp750K",
    description: "Paket website plus aset promosi untuk bisnis kecil.",
    features: ["Website multi-section", "Desain banner", "Video pendek", "Setup online"],
  },
  {
    name: "Custom Admin",
    price: "Custom",
    description: "Web admin untuk laundry, kasir, stok, booking, invoice, atau laporan.",
    features: ["Login admin", "Database", "Client portal", "Custom fitur"],
  },
];

export const sampleUpdates = [
  {
    title: "Brief diterima",
    body: "Kebutuhan project sudah masuk ke sistem dan siap direview admin.",
    type: "note",
    time: "09:30",
  },
  {
    title: "Desain homepage dimulai",
    body: "Tahap visual awal sedang dibuat berdasarkan referensi client.",
    type: "status",
    time: "11:15",
  },
  {
    title: "Preview siap direview",
    body: "File preview akan muncul di menu Files setelah admin upload.",
    type: "file",
    time: "14:20",
  },
];
