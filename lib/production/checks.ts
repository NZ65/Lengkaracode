export type ProductionCheckStatus = "ready" | "missing" | "optional";

export interface ProductionCheckItem {
  key: string;
  label: string;
  group: "core" | "supabase" | "storage" | "email" | "whatsapp" | "pwa";
  required: boolean;
  configured: boolean;
  status: ProductionCheckStatus;
  hint: string;
}

const checks: Array<Omit<ProductionCheckItem, "configured" | "status">> = [
  {
    key: "NEXT_PUBLIC_SITE_URL",
    label: "Site URL",
    group: "core",
    required: true,
    hint: "Isi dengan URL lokal atau domain production, contoh: http://localhost:3000 atau https://lengkaracode.com.",
  },
  {
    key: "NEXT_PUBLIC_SUPABASE_URL",
    label: "Supabase URL",
    group: "supabase",
    required: true,
    hint: "Ambil dari Supabase Project Settings > API.",
  },
  {
    key: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    label: "Supabase anon key",
    group: "supabase",
    required: true,
    hint: "Anon public key untuk Supabase client/server auth.",
  },
  {
    key: "R2_ACCOUNT_ID",
    label: "Cloudflare R2 account ID",
    group: "storage",
    required: true,
    hint: "Diperlukan untuk upload/download file project ke R2.",
  },
  {
    key: "R2_ACCESS_KEY_ID",
    label: "Cloudflare R2 access key",
    group: "storage",
    required: true,
    hint: "Gunakan R2 API token/key khusus bucket LengkaraCode.",
  },
  {
    key: "R2_SECRET_ACCESS_KEY",
    label: "Cloudflare R2 secret key",
    group: "storage",
    required: true,
    hint: "Secret key R2. Jangan expose ke browser.",
  },
  {
    key: "R2_BUCKET_NAME",
    label: "Cloudflare R2 bucket",
    group: "storage",
    required: true,
    hint: "Nama bucket utama untuk client files, video, ZIP, desain, dan digital assets.",
  },
  {
    key: "R2_PUBLIC_BASE_URL",
    label: "Cloudflare R2 public/custom domain",
    group: "storage",
    required: false,
    hint: "Opsional. Pakai kalau bucket punya custom domain publik untuk asset tertentu.",
  },
  {
    key: "RESEND_API_KEY",
    label: "Resend API key",
    group: "email",
    required: false,
    hint: "Opsional untuk MVP. Aktifkan saat email invoice/status/update mau dikirim otomatis.",
  },
  {
    key: "EMAIL_FROM",
    label: "Email sender",
    group: "email",
    required: false,
    hint: "Contoh: LengkaraCode <noreply@domain.com>. Domain harus verified di provider email.",
  },
  {
    key: "FONNTE_TOKEN",
    label: "Fonnte token",
    group: "whatsapp",
    required: false,
    hint: "Opsional untuk WhatsApp notification setelah flow in-app/email stabil.",
  },
  {
    key: "FONNTE_API_URL",
    label: "Fonnte API URL",
    group: "whatsapp",
    required: false,
    hint: "Default: https://api.fonnte.com/send.",
  },
  {
    key: "NEXT_PUBLIC_VAPID_PUBLIC_KEY",
    label: "PWA push public key",
    group: "pwa",
    required: false,
    hint: "Opsional untuk web push browser notification di versi berikutnya.",
  },
  {
    key: "VAPID_PRIVATE_KEY",
    label: "PWA push private key",
    group: "pwa",
    required: false,
    hint: "Opsional. Jangan expose ke browser.",
  },
];

function isConfigured(key: string) {
  const value = process.env[key];
  return Boolean(value && value.trim() && !value.includes("your-") && value !== "");
}

export function getProductionChecks(): ProductionCheckItem[] {
  return checks.map((check) => {
    const configured = isConfigured(check.key);
    const status: ProductionCheckStatus = configured ? "ready" : check.required ? "missing" : "optional";
    return { ...check, configured, status };
  });
}

export function getProductionSummary() {
  const items = getProductionChecks();
  const required = items.filter((item) => item.required);
  const missingRequired = required.filter((item) => !item.configured);
  const optionalConfigured = items.filter((item) => !item.required && item.configured);

  return {
    appVersion: process.env.NEXT_PUBLIC_APP_VERSION ?? "1.0.0",
    requiredReady: required.length - missingRequired.length,
    requiredTotal: required.length,
    missingRequired: missingRequired.map((item) => item.key),
    optionalConfigured: optionalConfigured.map((item) => item.key),
    readyForCoreTest: missingRequired.length === 0,
  };
}
