import { CheckCircle2, AlertTriangle, Info, Phone } from "lucide-react";
import { company, telLink, whatsappLink } from "@/lib/data/company";
import { WhatsAppIcon } from "./icons";

export type FormState = "idle" | "submitting" | "success" | "error" | "not-configured";

type Props = {
  state: FormState;
  successTitle: string;
  successBody: string;
  whatsappMessage?: string;
  onReset?: () => void;
};

/** Honest, accessible status messaging for forms. */
export function FormStatus({ state, successTitle, successBody, whatsappMessage, onReset }: Props) {
  if (state === "idle" || state === "submitting") return <div aria-live="polite" className="sr-only" />;

  if (state === "success") {
    return (
      <div role="status" aria-live="polite" className="flex gap-3 rounded-[2px] border border-green/25 bg-mint p-5">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green" aria-hidden />
        <div>
          <p className="font-semibold text-navy-deep">{successTitle}</p>
          <p className="mt-1 text-sm text-muted">{successBody}</p>
          {onReset && (
            <button type="button" onClick={onReset} className="mt-3 text-sm font-semibold text-green-deep underline underline-offset-4">
              Send another
            </button>
          )}
        </div>
      </div>
    );
  }

  const notConfigured = state === "not-configured";
  return (
    <div
      role="alert"
      className="flex gap-3 rounded-[2px] border border-gold/40 bg-[#fbf7ee] p-5"
    >
      {notConfigured ? (
        <Info className="mt-0.5 size-5 shrink-0 text-[#9a7a35]" aria-hidden />
      ) : (
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-[#b3361f]" aria-hidden />
      )}
      <div>
        <p className="font-semibold text-navy-deep">
          {notConfigured ? "Online submissions are not yet active" : "We couldn't send your message"}
        </p>
        <p className="mt-1 text-sm text-muted">
          {notConfigured
            ? "Your details have not been sent. Please reach us directly — we'd be glad to help."
            : "Please check your connection and try again, or reach us directly."}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={telLink}
            className="inline-flex h-10 items-center gap-2 rounded-[2px] bg-navy px-4 text-sm font-semibold text-white hover:bg-navy-deep"
          >
            <Phone className="size-4" aria-hidden /> {company.phone.display}
          </a>
          {company.whatsapp.enabled && (
            <a
              href={whatsappLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-[2px] bg-green-deep px-4 text-sm font-semibold text-white hover:bg-green-deep"
            >
              <WhatsAppIcon className="size-4" /> Send via WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
