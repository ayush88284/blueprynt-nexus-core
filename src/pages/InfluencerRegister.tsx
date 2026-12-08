import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import PageHero from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/primitives";
import { Field, fieldClass } from "@/components/FormField";
import { contact } from "@/data/site";
import { submitCreatorApplication } from "@/lib/leads";
import { cn } from "@/lib/utils";

const platforms = ["Instagram", "YouTube", "LinkedIn", "X (Twitter)", "Moj / Josh", "Other"];
const followerBands = ["1K – 10K", "10K – 50K", "50K – 100K", "100K – 500K", "500K – 1M", "1M+"];
const nicheOptions = ["Fashion", "Beauty", "Tech", "Finance", "Food", "Travel", "Fitness", "Lifestyle", "Gaming", "Real Estate", "Parenting", "Comedy", "Education", "Auto"];

const schema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().min(10, "Please enter a valid phone number").max(15).regex(/^[0-9+\s()-]+$/, "Please enter a valid phone number"),
  city: z.string().trim().min(2, "Please enter your city").max(100),
  primaryPlatform: z.string().min(1, "Pick your main platform"),
  handle: z.string().trim().min(2, "Please enter your handle").max(100),
  profileUrl: z.string().trim().url("Please enter a full link, e.g. https://instagram.com/you").max(255).or(z.literal("")),
  followers: z.string().min(1, "Pick your follower range"),
  niches: z.array(z.string()).min(1, "Pick at least one niche"),
  languages: z.string().trim().max(200),
  rateCard: z.string().trim().max(200),
  about: z.string().trim().max(2000),
  consent: z.literal(true, { errorMap: () => ({ message: "Please agree so we can contact you about campaigns" }) }),
});

type Form = z.input<typeof schema>;
type Errors = Partial<Record<keyof Form, string>>;

const empty: Form = {
  fullName: "", email: "", phone: "", city: "", primaryPlatform: "", handle: "", profileUrl: "",
  followers: "", niches: [], languages: "", rateCard: "", about: "", consent: false as unknown as true,
};

const perks = [
  { title: "Paid campaigns with brands you'd pick", body: "Fashion, fintech, real estate, beauty, D2C and more. Matched to your audience, not just your follower count." },
  { title: "Clear briefs, fair rates, on-time payouts", body: "Agreed deliverables and rates up front. Payments tracked and released on schedule." },
  { title: "Production support when you need it", body: "AI editing, motion graphics and scripting help from the BLUEPRYNT studio so your content lands harder." },
  { title: "Long-term partnerships", body: "Creators who perform get first call on repeat and always-on programmes." },
];

const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      "rounded-full border px-4 py-2 text-sm transition-colors",
      active ? "border-foreground bg-foreground text-background" : "border-border text-foreground/75 hover:border-foreground/40",
    )}
  >
    {children}
  </button>
);

const InfluencerRegister = () => {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }));
  const onText = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(e.target.name as keyof Form, e.target.value as never);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Errors = {};
      parsed.error.errors.forEach((er) => {
        const k = er.path[0] as keyof Form;
        if (k && !errs[k]) errs[k] = er.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    const d = parsed.data;
    setSending(true);
    try {
      await submitCreatorApplication({
        full_name: d.fullName,
        email: d.email.toLowerCase(),
        phone: d.phone,
        city: d.city,
        primary_platform: d.primaryPlatform,
        handle: d.handle,
        profile_url: d.profileUrl || null,
        followers: d.followers,
        niches: d.niches,
        languages: d.languages || null,
        rate_card: d.rateCard || null,
        about: d.about || null,
      });
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      toast.error("Couldn't submit your application", { description: `Please try again, or email us at ${contact.email}.` });
    } finally {
      setSending(false);
    }
  };

  return (
    <main>
      <PageHero
        paint="paint-plum"
        eyebrow="For creators"
        title="Create with brands *you* *actually* *love.*"
        description="Join the BLUEPRYNT creator network for paid campaigns with India's most exciting brands. Matched to your audience, briefed clearly, paid on time."
      />

      <section className="theme-light py-20 md:py-28">
        <div className="container mx-auto grid gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Why creators join</p>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {perks.map((p) => (
                <div key={p.title} className="py-6">
                  <h3 className="font-display text-xl font-normal tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              ))}
            </div>
          </div>

          <Reveal>
            {done ? (
              <div className="rounded-[1.25rem] border border-border bg-background p-7 sm:p-10 md:p-14">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">Application received</p>
                <h2 className="mt-5 font-display text-4xl font-light tracking-[-0.035em] md:text-5xl">Thanks, {form.fullName.split(" ")[0] || "creator"}.</h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
                  Our creator team reviews every profile. If there's a fit with a live or upcoming campaign, we'll reach out on email or WhatsApp.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="rounded-[1.25rem] border border-border bg-background p-5 sm:p-7 md:p-10">
                <h2 className="font-display text-3xl font-light tracking-[-0.03em] md:text-4xl">Creator registration</h2>

                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">About you</p>
                <div className="mt-4 grid gap-5 md:grid-cols-2">
                  <Field label="Full name *" error={errors.fullName}>
                    <input name="fullName" value={form.fullName} onChange={onText} className={fieldClass} autoComplete="name" />
                  </Field>
                  <Field label="Email *" error={errors.email}>
                    <input name="email" type="email" value={form.email} onChange={onText} className={fieldClass} autoComplete="email" />
                  </Field>
                  <Field label="Phone / WhatsApp *" error={errors.phone}>
                    <input name="phone" type="tel" inputMode="tel" value={form.phone} onChange={onText} placeholder="+91" className={fieldClass} autoComplete="tel" />
                  </Field>
                  <Field label="City *" error={errors.city}>
                    <input name="city" value={form.city} onChange={onText} className={fieldClass} autoComplete="address-level2" />
                  </Field>
                </div>

                <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Your channel</p>
                <div className="mt-4">
                  <p className="mb-3 text-sm text-foreground/75">Primary platform *</p>
                  <div className="flex flex-wrap gap-2">
                    {platforms.map((p) => (
                      <Chip key={p} active={form.primaryPlatform === p} onClick={() => set("primaryPlatform", p)}>
                        {p}
                      </Chip>
                    ))}
                  </div>
                  {errors.primaryPlatform && <span className="mt-1.5 block text-sm text-red-600">{errors.primaryPlatform}</span>}
                </div>
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <Field label="Handle *" error={errors.handle}>
                    <input name="handle" value={form.handle} onChange={onText} placeholder="@yourhandle" className={fieldClass} />
                  </Field>
                  <Field label="Profile link" error={errors.profileUrl}>
                    <input name="profileUrl" type="url" inputMode="url" value={form.profileUrl} onChange={onText} placeholder="https://" className={fieldClass} />
                  </Field>
                </div>
                <div className="mt-5">
                  <p className="mb-3 text-sm text-foreground/75">Followers *</p>
                  <div className="flex flex-wrap gap-2">
                    {followerBands.map((b) => (
                      <Chip key={b} active={form.followers === b} onClick={() => set("followers", b)}>
                        {b}
                      </Chip>
                    ))}
                  </div>
                  {errors.followers && <span className="mt-1.5 block text-sm text-red-600">{errors.followers}</span>}
                </div>
                <div className="mt-5">
                  <p className="mb-3 text-sm text-foreground/75">Niches * (pick all that fit)</p>
                  <div className="flex flex-wrap gap-2">
                    {nicheOptions.map((n) => (
                      <Chip
                        key={n}
                        active={form.niches.includes(n)}
                        onClick={() => set("niches", form.niches.includes(n) ? form.niches.filter((x) => x !== n) : [...form.niches, n])}
                      >
                        {n}
                      </Chip>
                    ))}
                  </div>
                  {errors.niches && <span className="mt-1.5 block text-sm text-red-600">{errors.niches}</span>}
                </div>

                <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Working together</p>
                <div className="mt-4 grid gap-5 md:grid-cols-2">
                  <Field label="Languages you create in" error={errors.languages}>
                    <input name="languages" value={form.languages} onChange={onText} placeholder="Hindi, English, Marathi…" className={fieldClass} />
                  </Field>
                  <Field label="Indicative rate per reel / video" error={errors.rateCard}>
                    <input name="rateCard" value={form.rateCard} onChange={onText} placeholder="₹" className={fieldClass} />
                  </Field>
                </div>
                <div className="mt-5">
                  <Field label="Anything else we should know?" error={errors.about}>
                    <textarea name="about" rows={4} value={form.about} onChange={onText} placeholder="Past brand collaborations, audience details, content style…" className={cn(fieldClass, "resize-none")} />
                  </Field>
                </div>

                <label className="mt-6 flex items-start gap-3 text-sm text-foreground/80">
                  <input
                    type="checkbox"
                    checked={form.consent === true}
                    onChange={(e) => set("consent", e.target.checked as true)}
                    className="mt-0.5 h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span>
                    I agree that BLUEPRYNT may store these details and contact me about campaigns, as described in the{" "}
                    <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a>.
                  </span>
                </label>
                {errors.consent && <span className="mt-1.5 block text-sm text-red-600">{errors.consent}</span>}

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  {sending ? "Submitting…" : "Submit application"}
                  {!sending && <ArrowRight className="h-4 w-4" />}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </main>
  );
};

export default InfluencerRegister;
