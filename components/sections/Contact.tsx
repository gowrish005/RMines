"use client";

import { useState, type FormEvent } from "react";
import { company, telLink, whatsappLink } from "@/lib/data/company";
import { intros } from "@/lib/data/story";
import { SheetStrip, SheetTitle } from "@/components/ui/SheetStrip";
import { services } from "@/lib/data/services";
import { ENQUIRY_ENDPOINT, EMAIL_RE, isValidPhone, submitForm } from "@/lib/forms";
import { FormField, describedBy } from "@/components/ui/FormField";
import { FormStatus, type FormState } from "@/components/ui/FormStatus";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";

type Errors = Partial<Record<"name" | "company" | "email" | "phone" | "service" | "message", string>>;

function validate(fd: FormData): Errors {
  const e: Errors = {};
  const get = (k: string) => String(fd.get(k) ?? "").trim();
  if (get("name").length < 2) e.name = "Please enter your full name.";
  if (get("company").length < 2) e.company = "Please enter your company name.";
  if (!EMAIL_RE.test(get("email"))) e.email = "Please enter a valid business email address.";
  if (!isValidPhone(get("phone"))) e.phone = "Please enter a valid phone number, including country code if outside India.";
  if (!get("service")) e.service = "Please choose the service you need.";
  if (get("message").length < 10) e.message = "Please tell us a little about your requirement (10+ characters).";
  return e;
}

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<FormState>("idle");
  const [waMessage, setWaMessage] = useState<string>();

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    if (fd.get("website")) return; // honeypot
    const errs = validate(fd);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      form.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
      return;
    }
    setWaMessage(
      `Hello RMines,\n\nName: ${fd.get("name")}\nCompany: ${fd.get("company")}\nService: ${fd.get("service")}\n\n${fd.get("message")}`,
    );
    setState("submitting");
    fd.append("_subject", `New business enquiry — ${fd.get("company")}`);
    fd.append("form", "business-enquiry");
    const res = await submitForm(ENQUIRY_ENDPOINT, fd);
    if (res.ok) {
      setState("success");
      form.reset();
    } else setState(res.reason === "not-configured" ? "not-configured" : "error");
  }

  const field = (k: keyof Errors) => ({
    id: `contact-${k}`,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": describedBy(`contact-${k}`, errors[k]),
    className: "input-field",
    onChange: () => errors[k] && setErrors((p) => ({ ...p, [k]: undefined })),
  });

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative bg-offwhite">
      <div className="container-x">
        <SheetStrip id="contact" />
        <SheetTitle id="contact-title" lines={intros.contact.title} className="mt-10 max-w-3xl" />
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{intros.contact.body}</p>

        <div className="mt-12 border border-navy/25 bg-white outline-1 outline-offset-[6px] outline-navy/15 lg:grid lg:grid-cols-12">
          {/* Direct routes */}
          <div className="relative bg-navy-deep p-8 text-white sm:p-10 lg:col-span-5">
            <div aria-hidden className="hatch-rock pointer-events-none absolute inset-0 text-white/5" />
            <p className="annot relative text-gold">Direct</p>
            <dl className="relative mt-5 border-t border-white/15">
              <div className="border-b border-white/15 py-4">
                <dt className="annot text-white/50">Location</dt>
                <dd className="mt-1">{company.headquarters}</dd>
              </div>
              <div className="border-b border-white/15 py-4">
                <dt className="annot text-white/50">Call us</dt>
                <dd className="mt-1">
                  <a href={telLink} className="font-display text-xl underline decoration-gold underline-offset-[5px] hover:decoration-white">
                    {company.phone.display}
                  </a>
                </dd>
              </div>
              <div className="border-b border-white/15 py-4">
                <dt className="annot text-white/50">Website</dt>
                <dd className="mt-1">
                  <a href={company.siteUrl} className="underline decoration-white/30 underline-offset-[5px] hover:decoration-white">
                    {company.websiteLabel}
                  </a>
                </dd>
              </div>
              {company.responseCommitment.enabled && (
                <div className="border-b border-white/15 py-4">
                  <dt className="annot text-white/50">Response</dt>
                  <dd className="mt-1 text-white/80">{company.responseCommitment.text}</dd>
                </div>
              )}
            </dl>

            {company.whatsapp.enabled && (
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-8 flex h-12 items-center justify-center gap-2.5 rounded-[2px] bg-green-deep px-6 font-semibold text-white transition-colors hover:bg-green sm:inline-flex"
              >
                <WhatsAppIcon className="size-5" /> Chat on WhatsApp
              </a>
            )}
            <a
              href="#careers"
              className="relative mt-8 block text-sm text-white/70 underline decoration-white/30 underline-offset-[5px] hover:text-white"
            >
              Looking for a job? Submit your resume instead.
            </a>
          </div>

          {/* Form */}
          <div className="p-6 sm:p-10 lg:col-span-7">
            <p className="annot text-gold-deep">Enquiry</p>
            <h3 className="mt-2 font-display text-2xl font-medium text-navy-deep">Business enquiry</h3>
            <p className="mt-2 text-sm text-muted">Tell us about your hiring needs. Fields marked * are required.</p>

            <form noValidate onSubmit={onSubmit} className="relative mt-8 grid gap-5 sm:grid-cols-2" aria-describedby="contact-status">
              {/* Honeypot */}
              <div aria-hidden className="absolute -left-[9999px]">
                <label>
                  Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <FormField id="contact-name" label="Full name" required error={errors.name}>
                <input type="text" autoComplete="name" {...field("name")} />
              </FormField>
              <FormField id="contact-company" label="Company name" required error={errors.company}>
                <input type="text" autoComplete="organization" {...field("company")} />
              </FormField>
              <FormField id="contact-email" label="Business email" required error={errors.email}>
                <input type="email" autoComplete="email" inputMode="email" {...field("email")} />
              </FormField>
              <FormField id="contact-phone" label="Phone number" required error={errors.phone}>
                <input type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" {...field("phone")} />
              </FormField>
              <FormField id="contact-service" label="Service required" required error={errors.service} className="sm:col-span-2">
                <select defaultValue="" {...field("service")}>
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Not sure yet">Not sure yet — let&apos;s talk</option>
                </select>
              </FormField>
              <FormField id="contact-message" label="Message" required error={errors.message} className="sm:col-span-2">
                <textarea
                  rows={5}
                  placeholder="Roles, number of positions, location, timelines…"
                  {...field("message")}
                  className="input-field resize-y"
                />
              </FormField>

              <div id="contact-status" className="sm:col-span-2">
                <FormStatus
                  state={state}
                  successTitle="Thank you — your enquiry has been received."
                  successBody="A member of the RMines team will be in touch shortly."
                  whatsappMessage={waMessage}
                  onReset={() => setState("idle")}
                />
              </div>

              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-subtle">We use your details only to respond to your enquiry.</p>
                <Button type="submit" size="lg" disabled={state === "submitting"} aria-busy={state === "submitting"}>
                  {state === "submitting" ? "Sending…" : "Send enquiry"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
