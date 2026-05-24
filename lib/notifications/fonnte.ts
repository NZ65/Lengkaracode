export interface FonnteMessageInput {
  target: string;
  message: string;
  url?: string;
  filename?: string;
}

export interface FonnteSendResult {
  ok: boolean;
  skipped?: boolean;
  status?: number;
  data?: unknown;
  error?: string;
}

function normalizeWhatsappNumber(value: string) {
  const digits = value.replace(/[^0-9]/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return digits;
}

export async function sendFonnteMessage(input: FonnteMessageInput): Promise<FonnteSendResult> {
  const token = process.env.FONNTE_TOKEN;
  const apiUrl = process.env.FONNTE_API_URL || "https://api.fonnte.com/send";
  const target = normalizeWhatsappNumber(input.target);

  if (!token || !target || !input.message) {
    return {
      ok: false,
      skipped: true,
      error: "Fonnte token, target, atau message belum lengkap.",
    };
  }

  const formData = new FormData();
  formData.set("target", target);
  formData.set("message", input.message);
  if (input.url) formData.set("url", input.url);
  if (input.filename) formData.set("filename", input.filename);

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Authorization: token,
      },
      body: formData,
      cache: "no-store",
    });

    const text = await response.text();
    let data: unknown = text;
    try {
      data = JSON.parse(text);
    } catch {
      // Fonnte may return text depending on configuration.
    }

    return {
      ok: response.ok,
      status: response.status,
      data,
      error: response.ok ? undefined : text,
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Gagal mengirim WhatsApp via Fonnte.",
    };
  }
}
