import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const envLocalPath = path.join(root, ".env.local");
const envExamplePath = path.join(root, ".env.example");

function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};

  return fs
    .readFileSync(filePath, "utf8")
    .split(/\r?\n/)
    .reduce((acc, line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return acc;
      const index = trimmed.indexOf("=");
      if (index === -1) return acc;
      const key = trimmed.slice(0, index).trim();
      const rawValue = trimmed.slice(index + 1).trim();
      acc[key] = rawValue.replace(/^['"]|['"]$/g, "");
      return acc;
    }, {});
}

const fileEnv = parseEnvFile(envLocalPath);
const env = { ...parseEnvFile(envExamplePath), ...process.env, ...fileEnv };

const groups = [
  {
    name: "Core",
    required: true,
    keys: ["NEXT_PUBLIC_SITE_URL", "NEXT_PUBLIC_APP_VERSION"],
  },
  {
    name: "Supabase",
    required: true,
    keys: ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY"],
  },
  {
    name: "Cloudflare R2",
    required: true,
    keys: ["R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET_NAME"],
  },
  {
    name: "Email notification",
    required: false,
    keys: ["RESEND_API_KEY", "EMAIL_FROM"],
  },
  {
    name: "WhatsApp / Fonnte",
    required: false,
    keys: ["FONNTE_TOKEN", "FONNTE_API_URL"],
  },
  {
    name: "PWA Push",
    required: false,
    keys: ["NEXT_PUBLIC_VAPID_PUBLIC_KEY", "VAPID_PRIVATE_KEY"],
  },
];

function isConfigured(key) {
  const value = env[key];
  return Boolean(value && value.trim() && !value.includes("your-") && value !== "");
}

const missingRequired = [];

console.log("\nLengkaraCode v10 environment check\n");
console.log(fs.existsSync(envLocalPath) ? "Using .env.local" : "No .env.local found; using process env / .env.example fallback");

for (const group of groups) {
  console.log(`\n${group.name}${group.required ? " (required)" : " (optional)"}`);
  for (const key of group.keys) {
    const configured = isConfigured(key);
    const marker = configured ? "✓" : group.required ? "✗" : "○";
    console.log(`  ${marker} ${key}`);
    if (group.required && !configured) missingRequired.push(key);
  }
}

if (missingRequired.length > 0) {
  console.error("\nMissing required env values:");
  for (const key of missingRequired) console.error(`- ${key}`);
  console.error("\nFill .env.local, then run npm run check:env again.\n");
  process.exit(1);
}

console.log("\nRequired env looks ready for local core testing.\n");
