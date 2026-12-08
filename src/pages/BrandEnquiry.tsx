import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import PillLink from "@/components/PillLink";
import { Chip, Field, fieldClass } from "@/components/FormField";
import { brandEnquirySchema, type BrandEnquiryFormData } from "@/components/FormValidation";
import { contact } from "@/data/site";
import { submitBrandEnquiry } from "@/lib/leads";
import { cn } from "@/lib/utils";

type FieldKey = keyof BrandEnquiryFormData;
type Errors = Partial<Record<FieldKey, string>>;

const empty: BrandEnquiryFormData = {
  fullName: "", position: "", email: "", phone: "", companyName: "", website: "",
  services: [], goals: "", budget: "", timeline: "",
  industry: "", companySize: "", challenges: "", currentMarketing: "", additionalInfo: "", hearAboutUs: "",
};

const steps: { title: string; blurb: string; fields: FieldKey[] }[] = [
  { title: "You & your company", blurb: "So we know who to reply to.", fields: ["fullName", "position", "email", "phone", "companyName", "website"] },
  { title: "The project", blurb: "What you need and what success looks like.", fields: ["services", "goals", "budget", "timeline"] },
  { title: "Context", blurb: "All optional. Skip anything, we'll cover it on the call.", fields: ["industry", "companySize", "challenges", "currentMarketing", "additionalInfo", "hearAboutUs"] },
];

const serviceOptions = [
  "AI Video Creation", "Influencer Marketing", "Performance Marketing & Ads", "SEO/AEO",
  "Websites & Landing Pages", "Automation & AI Agents", "Full Marketing Stack", "Not sure yet",
];
const budgetRanges = ["₹50K - ₹2L", "₹2L - ₹5L", "₹5L - ₹10L", "₹10L - ₹25L", "₹25L+", "Not sure yet"];
const timelines = ["ASAP", "1-2 weeks", "1 month", "2-3 months", "3-6 months", "6+ months", "Not sure yet"];
const industries = [
  "E-commerce", "SaaS", "FinTech", "HealthTech", "EdTech", "Real Estate",
  "Fashion & Beauty", "Food & Beverage", "Travel & Hospitality", "Other",
];
const companySizes = ["Startup (1-10)", "Small (11-50)", "Medium (51-200)", "Large (201-1000)", "Enterprise (1000+)"];
const sources = ["Google Search", "Social Media", "Referral", "LinkedIn", "Event/Conference", "Other"];

const Select = ({ name, value, onChange, options, placeholder }: {
  name: FieldKey; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; options: string[]; placeholder: string;
}) => (
  <select name={name} value={value} onChange={onChange} className={fieldClass}>
    <option value="">{placeholder}</option>
    {options.map((o) => (
      <option key={o} value={o}>{o}</option>
    ))}
  </select>
);

const BrandEnquiry = () => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<BrandEnquiryFormData>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isLast = step === steps.length - 1;

  // Move focus to the new step's heading so keyboard and screen reader users land in the right place.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const onText = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const toggleService = (s: string) =>
    setForm((f) => ({ ...f, services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s] }));

  const errorsFor = (fields: FieldKey[]) => {
    const result = brandEnquirySchema.safeParse(form);
    const found: Errors = {};
    if (!result.success) {
      result.error.errors.forEach((err) => {
        const key = err.path[0] as FieldKey;
        if (fields.includes(key) && !found[key]) found[key] = err.message;
      });
    }
    return found;
  };

  const validate = (i: number) => {
    const found = errorsFor(steps[i].fields);
    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const next = () => {
    if (validate(step)) setStep((s) => s + 1);
  };

  const back = () => {
    setErrors({});
    setStep((s) => s - 1);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLast) return next();
    // Re-check every step; jump back to the first one with a problem.
    for (let i = 0; i < steps.length; i++) {
      if (!validate(i)) return setStep(i);
    }
    const d = brandEnquirySchema.parse(form);
    setSending(true);
    try {
      // Optional answers are stored as empty strings; the table columns are NOT NULL.
      await submitBrandEnquiry({
        full_name: d.fullName,
        position: d.position,
        email: d.email,
        phone: d.phone,
        company_name: d.companyName,
        website: d.website || null,
        services: d.services,
        goals: d.goals,
        budget: d.budget,
        timeline: d.timeline,
        industry: d.industry,
        company_size: d.companySize,
        challenges: d.challenges,
        current_marketing: d.currentMarketing,
        additional_info: d.additionalInfo || null,
        hear_about_us: d.hearAboutUs,
      });
      setDone(true);
      window.scrollTo({ top: 0 });
    } catch {
      toast.error("Couldn't submit your enquiry", { description: `Please try again, or email us at ${contact.email}.` });
    } finally {
      setSending(false);
    }
  };

  const errorList = Object.values(errors);

  return (
    <main>
      {/* Compact header so the first field sits in the initial viewport. */}
      <section className="paint paint-ink relative overflow-hidden pb-12 pt-36 text-[#f5f3ee] md:pb-14 md:pt-40">
        <div className="container relative z-10 mx-auto px-6">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">Brand enquiry</p>
          <h1 className="max-w-4xl font-display text-[clamp(2.5rem,6vw,4.75rem)] font-light leading-[0.98] tracking-[-0.05em]">
            Start your BLUEPRYNT
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            Three short steps. A strategist replies within one business day.
          </p>
        </div>
      </section>

      <section className="theme-light py-10 md:py-16">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-3xl">
            {done ? (
              <div className="rounded-[1.25rem] border border-border bg-background p-7 sm:p-10 md:p-14">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">Enquiry received</p>
                <h2 className="mt-5 font-display text-4xl font-light tracking-[-0.035em] md:text-5xl">
                  Thanks, {form.fullName.trim().split(" ")[0]}.
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Your BLUEPRYNT is in motion. A strategist will reply to {form.email.trim()} within one business day to set up a
                  call. Have a brief or deck? Just attach it to your reply.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PillLink to="/work">See the work</PillLink>
                  <PillLink to="/" variant="ghost">Back to home</PillLink>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="rounded-[1.25rem] border border-border bg-background p-5 sm:p-7 md:p-10">
                {/* Progress */}
                <ol className="flex items-center gap-2" aria-label="Progress">
                  {steps.map((s, i) => (
                    <Fragment key={s.title}>
                      <li
                        className={cn(
                          "flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]",
                          i <= step ? "text-foreground" : "text-muted-foreground",
                        )}
                        aria-current={i === step ? "step" : undefined}
                      >
                        <span
                          className={cn(
                            "flex h-6 w-6 items-center justify-center rounded-full border text-[10px]",
                            i <= step ? "border-foreground bg-foreground text-background" : "border-border",
                          )}
                        >
                          {i + 1}
                        </span>
                        <span className={cn(i !== step && "hidden sm:inline")}>{s.title}</span>
                      </li>
                      {i < steps.length - 1 && <li aria-hidden className={cn("h-px flex-1", i < step ? "bg-foreground" : "bg-border")} />}
                    </Fragment>
                  ))}
                </ol>

                <h2 ref={headingRef} tabIndex={-1} className="mt-8 font-display text-3xl font-light tracking-[-0.03em] outline-none md:text-4xl">
                  {steps[step].title}
                </h2>
                <p className="mt-2 text-muted-foreground">
                  {steps[step].blurb}
                  {step < 2 && <span className="text-foreground/60"> Fields marked * are required.</span>}
                </p>

                {step === 0 && (
                  <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Field label="Full name *" error={errors.fullName}>
                      <input name="fullName" value={form.fullName} onChange={onText} className={fieldClass} autoComplete="name" required aria-invalid={!!errors.fullName} />
                    </Field>
                    <Field label="Role" error={errors.position}>
                      <input name="position" value={form.position} onChange={onText} placeholder="e.g. Head of Marketing" className={fieldClass} autoComplete="organization-title" />
                    </Field>
                    <Field label="Work email *" error={errors.email}>
                      <input name="email" type="email" value={form.email} onChange={onText} className={fieldClass} autoComplete="email" required aria-invalid={!!errors.email} />
                    </Field>
                    <Field label="Phone / WhatsApp" error={errors.phone}>
                      <input name="phone" type="tel" inputMode="tel" value={form.phone} onChange={onText} placeholder="+91 98765 43210" className={fieldClass} autoComplete="tel" aria-invalid={!!errors.phone} />
                    </Field>
                    <Field label="Company *" error={errors.companyName}>
                      <input name="companyName" value={form.companyName} onChange={onText} className={fieldClass} autoComplete="organization" required aria-invalid={!!errors.companyName} />
                    </Field>
                    <Field label="Website" error={errors.website}>
                      <input name="website" type="url" inputMode="url" value={form.website} onChange={onText} placeholder="https://" className={fieldClass} autoComplete="url" aria-invalid={!!errors.website} />
                    </Field>
                  </div>
                )}

                {step === 1 && (
                  <div className="mt-8 space-y-6">
                    <div role="group" aria-labelledby="services-label">
                      <p id="services-label" className="mb-3 text-sm text-foreground/75">Services * (pick all that fit)</p>
                      <div className="flex flex-wrap gap-2">
                        {serviceOptions.map((s) => (
                          <Chip key={s} active={form.services.includes(s)} onClick={() => toggleService(s)}>
                            {s}
                          </Chip>
                        ))}
                      </div>
                      {errors.services && <span className="mt-1.5 block text-sm text-red-600">{errors.services}</span>}
                    </div>
                    <Field label="What do you want to achieve? *" error={errors.goals}>
                      <textarea
                        name="goals"
                        rows={4}
                        value={form.goals}
                        onChange={onText}
                        placeholder="e.g. Launch a new product line, lower our CAC, get 50 creator videos a month…"
                        className={cn(fieldClass, "resize-none")}
                        required
                        aria-invalid={!!errors.goals}
                      />
                    </Field>
                    <div className="grid gap-5 md:grid-cols-2">
                      <Field label="Budget">
                        <Select name="budget" value={form.budget} onChange={onText} options={budgetRanges} placeholder="Select a range" />
                      </Field>
                      <Field label="Timeline">
                        <Select name="timeline" value={form.timeline} onChange={onText} options={timelines} placeholder="Select a timeline" />
                      </Field>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="mt-8 space-y-5">
                    <div className="grid gap-5 md:grid-cols-2">
                      <Field label="Industry">
                        <Select name="industry" value={form.industry} onChange={onText} options={industries} placeholder="Select your industry" />
                      </Field>
                      <Field label="Company size">
                        <Select name="companySize" value={form.companySize} onChange={onText} options={companySizes} placeholder="Select company size" />
                      </Field>
                    </div>
                    <Field label="Biggest marketing challenge right now" error={errors.challenges}>
                      <textarea name="challenges" rows={3} value={form.challenges} onChange={onText} className={cn(fieldClass, "resize-none")} />
                    </Field>
                    <Field label="What are you doing today?" error={errors.currentMarketing}>
                      <textarea name="currentMarketing" rows={3} value={form.currentMarketing} onChange={onText} placeholder="Channels, tools, agencies, in-house team…" className={cn(fieldClass, "resize-none")} />
                    </Field>
                    <Field label="Anything else?" error={errors.additionalInfo}>
                      <textarea name="additionalInfo" rows={3} value={form.additionalInfo} onChange={onText} className={cn(fieldClass, "resize-none")} />
                    </Field>
                    <Field label="How did you hear about us?">
                      <Select name="hearAboutUs" value={form.hearAboutUs} onChange={onText} options={sources} placeholder="Select an option" />
                    </Field>
                    <p className="text-sm text-muted-foreground">Have a brief or deck? Attach it when you reply to our email.</p>
                  </div>
                )}

                {errorList.length > 1 && (
                  <div role="alert" className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700">
                    Please check the {errorList.length} highlighted fields.
                  </div>
                )}

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
                  {step > 0 ? (
                    <button type="button" onClick={back} className="inline-flex items-center gap-2 text-sm text-foreground/70 transition-colors hover:text-foreground">
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                      </>
                    ) : isLast ? (
                      <>
                        Submit enquiry <ArrowRight className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Continue <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default BrandEnquiry;
