/**
 * Form submission helpers.
 *
 * There is no backend in this project yet. Forms POST to an external endpoint
 * configured through environment variables (e.g. Formspree, Web3Forms, Basin,
 * or a custom API route). If the variable is not set, submission reports
 * `not-configured` and the UI offers phone / WhatsApp alternatives instead of
 * pretending the message was sent. See README.md → "Form integration".
 */

export const ENQUIRY_ENDPOINT = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ?? "";
export const CAREERS_ENDPOINT = process.env.NEXT_PUBLIC_CAREERS_ENDPOINT ?? "";

export type SubmitResult = { ok: true } | { ok: false; reason: "not-configured" | "network" | "server" };

export async function submitForm(endpoint: string, data: FormData): Promise<SubmitResult> {
  if (!endpoint) return { ok: false, reason: "not-configured" };
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    return res.ok ? { ok: true } : { ok: false, reason: "server" };
  } catch {
    return { ok: false, reason: "network" };
  }
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts Indian and international formats: digits, spaces, +, -, parentheses; 8–15 digits
export function isValidPhone(v: string) {
  const digits = v.replace(/\D/g, "");
  return /^[+\d][\d\s\-()]*$/.test(v.trim()) && digits.length >= 8 && digits.length <= 15;
}

export const RESUME_MAX_BYTES = 5 * 1024 * 1024;
export const RESUME_TYPES: Record<string, string> = {
  "application/pdf": "PDF",
  "application/msword": "DOC",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "DOCX",
};
export const RESUME_EXT = [".pdf", ".doc", ".docx"];
