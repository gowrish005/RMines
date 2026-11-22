"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { MapPin, Phone, Globe, Clock } from "lucide-react";
import { company, telLink, whatsappLink } from "@/lib/data/company";
import { services } from "@/lib/data/services";
import { ENQUIRY_ENDPOINT, EMAIL_RE, isValidPhone, submitForm } from "@/lib/forms";
import { FormField, describedBy } from "@/components/ui/FormField";
import { FormStatus, type FormState } from "@/components/ui/FormStatus";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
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
        <div className="overflow-hidden rounded-[2rem] bg-white shadow-lift lg:grid lg:grid-cols-12">
          {/* Info panel */}
          <div className="relative isolate overflow-hidden bg-navy-deep p-8 text-white sm:p-12 lg:col-span-5">
            <Image
              src="/images/about/contact-towers.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="-z-10 object-cover opacity-20"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-deep via-navy-deep/90 to-green-deep/60" />
            <Reveal>
              <p className="eyebrow text-gold">Contact</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 id="contact-title" className="display-md mt-5 text-white">
                Let&apos;s build the talent behind your next success.
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 leading-relaxed text-white/70">
                Whether you need one specialist or an entire team, RMines brings the expertise and commitment to help
                your organization move forward.
              </p>
            </Reveal>

            <ul className="mt-10 space-y-5">
              <li className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <MapPin className="size-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs tracking-[0.14em] text-white/50 uppercase">Location</span>
                  {company.headquarters}
                </span>
              </li>
              <li>
                <a href={telLink} className="group flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-green">
                    <Phone className="size-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs tracking-[0.14em] text-white/50 uppercase">Call us</span>
                    <span className="underline-offset-4 group-hover:underline">{company.phone.display}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={company.siteUrl} className="group flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-green">
                    <Globe className="size-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs tracking-[0.14em] text-white/50 uppercase">Website</span>
                    <span className="underline-offset-4 group-hover:underline">{company.websiteLabel}</span>
                  </span>
                </a>
              </li>
              {company.responseCommitment.enabled && (
                <li className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <Clock className="size-4" aria-hidden />
                  </span>
                  <span className="text-white/80">{company.responseCommitment.text}</span>
                </li>
              )}
            </ul>

            {company.whatsapp.enabled && (
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 flex h-13 items-center justify-center gap-2.5 rounded-full bg-green px-6 font-semibold text-white transition-colors hover:bg-green-bright sm:inline-flex"
              >
                <WhatsAppIcon className="size-5" /> Chat on WhatsApp
              </a>
            )}
          </div>

          {/* Form */}
          <div className="p-6 sm:p-12 lg:col-span-7">
            <h3 className="font-display text-2xl font-medium text-navy-deep">Business enquiry</h3>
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
