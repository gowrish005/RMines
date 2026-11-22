"use client";

import Image from "next/image";
import { useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from "react";
import { FileText, UploadCloud, X, Check } from "lucide-react";
import {
  CAREERS_ENDPOINT,
  EMAIL_RE,
  RESUME_EXT,
  RESUME_MAX_BYTES,
  RESUME_TYPES,
  isValidPhone,
  submitForm,
} from "@/lib/forms";
import { FormField, describedBy } from "@/components/ui/FormField";
import { FormStatus, type FormState } from "@/components/ui/FormStatus";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { industries } from "@/lib/data/industries";
import { cn } from "@/lib/utils";

type Key = "name" | "email" | "phone" | "role" | "experience" | "resume";
type Errors = Partial<Record<Key, string>>;

const experienceOptions = ["0–2 years", "2–5 years", "5–10 years", "10–15 years", "15+ years"];

function checkFile(f: File | null): string | undefined {
  if (!f) return "Please attach your resume.";
  const ext = f.name.slice(f.name.lastIndexOf(".")).toLowerCase();
  if (!RESUME_EXT.includes(ext) || (f.type && !RESUME_TYPES[f.type])) return "Please upload a PDF, DOC or DOCX file.";
  if (f.size > RESUME_MAX_BYTES) return "File is larger than 5 MB. Please upload a smaller file.";
  if (f.size === 0) return "This file appears to be empty.";
  return undefined;
}

const formatSize = (b: number) => (b < 1024 * 1024 ? `${Math.round(b / 1024)} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`);

export function Careers() {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<FormState>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const pick = (f: File | null) => {
    setFile(f);
    setErrors((p) => ({ ...p, resume: f ? checkFile(f) : undefined }));
  };

  const onFile = (e: ChangeEvent<HTMLInputElement>) => pick(e.target.files?.[0] ?? null);
  const onDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) pick(f);
  };
  const clearFile = () => {
    setFile(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    if (fd.get("website")) return;
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const e: Errors = {};
    if (get("name").length < 2) e.name = "Please enter your full name.";
    if (!EMAIL_RE.test(get("email"))) e.email = "Please enter a valid email address.";
    if (!isValidPhone(get("phone"))) e.phone = "Please enter a valid phone number.";
    if (get("role").length < 2) e.role = "Please tell us the role you're looking for.";
    if (!get("experience")) e.experience = "Please select your experience.";
    const fe = checkFile(file);
    if (fe) e.resume = fe;
    setErrors(e);
    if (Object.keys(e).length) {
      form.querySelector<HTMLElement>(`#career-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    fd.set("resume", file as File);
    fd.append("_subject", `Career application — ${get("role")}`);
    fd.append("form", "career-application");
    setState("submitting");
    const res = await submitForm(CAREERS_ENDPOINT, fd);
    if (res.ok) {
      setState("success");
      form.reset();
      clearFile();
    } else setState(res.reason === "not-configured" ? "not-configured" : "error");
  }

  const field = (k: Exclude<Key, "resume">) => ({
    id: `career-${k}`,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": describedBy(`career-${k}`, errors[k]),
    className: "input-field",
    onChange: () => errors[k] && setErrors((p) => ({ ...p, [k]: undefined })),
  });

  return (
    <section id="careers" aria-labelledby="careers-title" className="section-y relative bg-white">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-green-deep">Careers</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="careers-title" className="display-lg mt-5 text-navy-deep">
              Your next opportunity <span className="text-green">starts here.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              We believe in connecting exceptional people with opportunities that help them grow, contribute, and
              build meaningful careers.
            </p>
          </Reveal>

          <Reveal delay={0.18} className="relative mt-10 aspect-[16/11] overflow-hidden rounded-[var(--radius-media)] bg-mint">
            <Image
              src="/images/team/careers-collaboration.jpg"
              alt="Two professionals collaborating at a computer"
              fill
              sizes="(min-width: 1024px) 38vw, 92vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-4">
              {[
                "Share your profile once — our specialists match it to relevant mandates.",
                "Opportunities across construction, real estate, infrastructure, interiors, PMC and manufacturing.",
                "Roles in India and in our international markets.",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-navy">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-mint text-green-deep">
                    <Check className="size-3" aria-hidden />
                  </span>
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[2rem] border border-line bg-offwhite p-6 sm:p-10">
            <h3 className="font-display text-2xl font-medium text-navy-deep">Submit your resume</h3>
            <p className="mt-2 text-sm text-muted">
              We don&apos;t list live openings here — tell us what you&apos;re looking for and we&apos;ll reach out when a
              relevant role comes up.
            </p>

            <form noValidate onSubmit={onSubmit} className="relative mt-8 grid gap-5 sm:grid-cols-2" aria-describedby="career-status">
              <div aria-hidden className="absolute -left-[9999px]">
                <label>
                  Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <FormField id="career-name" label="Full name" required error={errors.name}>
                <input type="text" autoComplete="name" {...field("name")} />
              </FormField>
              <FormField id="career-email" label="Email" required error={errors.email}>
                <input type="email" autoComplete="email" inputMode="email" {...field("email")} />
              </FormField>
              <FormField id="career-phone" label="Phone" required error={errors.phone}>
                <input type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" {...field("phone")} />
              </FormField>
              <FormField id="career-experience" label="Experience" required error={errors.experience}>
                <select defaultValue="" {...field("experience")}>
                  <option value="" disabled>
                    Select experience
                  </option>
                  {experienceOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </FormField>
              <FormField
                id="career-role"
                label="Preferred role"
                required
                error={errors.role}
                className="sm:col-span-2"
              >
                <input type="text" list="career-industries" placeholder="e.g. Project Manager — Real Estate" {...field("role")} />
                <datalist id="career-industries">
                  {industries.map((i) => (
                    <option key={i.id} value={i.name} />
                  ))}
                </datalist>
              </FormField>

              {/* Resume upload */}
              <div className="sm:col-span-2">
                <p id="career-resume-label" className="mb-2 text-sm font-medium text-navy-deep">
                  Resume<span className="ml-0.5 text-green" aria-hidden>*</span>
                </p>
                {file && !errors.resume ? (
                  <div className="flex items-center gap-4 rounded-xl border border-green/30 bg-white p-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-mint text-green-deep">
                      <FileText className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-navy-deep">{file.name}</p>
                      <p className="text-xs text-subtle">{formatSize(file.size)} · ready to submit</p>
                    </div>
                    <button
                      type="button"
                      onClick={clearFile}
                      aria-label={`Remove ${file.name}`}
                      className="flex size-9 items-center justify-center rounded-full text-muted hover:bg-offwhite hover:text-navy-deep"
                    >
                      <X className="size-4" aria-hidden />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="career-resume"
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={onDrop}
                    className={cn(
                      "flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed bg-white px-6 py-8 text-center transition-colors focus-within:border-green focus-within:ring-4 focus-within:ring-green/10",
                      dragging ? "border-green bg-mint" : errors.resume ? "border-[#c2412d]" : "border-navy/20 hover:border-green",
                    )}
                  >
                    <UploadCloud className="size-7 text-green" aria-hidden />
                    <span className="mt-3 text-sm font-medium text-navy-deep">
                      <span className="text-green-deep underline underline-offset-4">Choose a file</span> or drag it here
                    </span>
                    <span className="mt-1 text-xs text-subtle">PDF, DOC or DOCX · max 5 MB</span>
                  </label>
                )}
                <input
                  ref={fileRef}
                  id="career-resume"
                  name="resume"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={onFile}
                  aria-labelledby="career-resume-label"
                  aria-invalid={errors.resume ? true : undefined}
                  aria-describedby={errors.resume ? "career-resume-error" : undefined}
                  className="sr-only"
                />
                {errors.resume && (
                  <p id="career-resume-error" role="alert" className="mt-1.5 text-[0.8rem] text-[#b3361f]">
                    {errors.resume}
                  </p>
                )}
              </div>

              <FormField id="career-message" label="Additional message" className="sm:col-span-2">
                <textarea
                  id="career-message"
                  name="message"
                  rows={4}
                  placeholder="Preferred locations, notice period, anything else we should know…"
                  className="input-field resize-y"
                />
              </FormField>

              <div id="career-status" className="sm:col-span-2">
                <FormStatus
                  state={state}
                  successTitle="Thank you — your profile has been received."
                  successBody="Our team will contact you when a suitable opportunity comes up."
                  whatsappMessage="Hello RMines, I would like to share my resume for career opportunities."
                  onReset={() => setState("idle")}
                />
              </div>

              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-subtle">Your information is used only for recruitment purposes.</p>
                <Button type="submit" size="lg" variant="navy" disabled={state === "submitting"} aria-busy={state === "submitting"}>
                  {state === "submitting" ? "Submitting…" : "Submit application"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
