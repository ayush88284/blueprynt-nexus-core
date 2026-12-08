import { useState } from "react";
import { ArrowRight, Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import PageHero from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/primitives";
import { contactFormSchema, type ContactFormData } from "@/components/FormValidation";
import { Field, fieldClass } from "@/components/FormField";
import { contact, services } from "@/data/site";
import { submitContact } from "@/lib/leads";
import { cn } from "@/lib/utils";

const empty: ContactFormData = { name: "", email: "", company: "", phone: "", service: "", message: "" };

const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>(empty);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let data: ContactFormData;
    try {
      data = contactFormSchema.parse(formData);
      setErrors({});
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Partial<ContactFormData> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) fieldErrors[err.path[0] as keyof ContactFormData] = err.message;
        });
        setErrors(fieldErrors);
      }
      return;
    }
    setSending(true);
    try {
      await submitContact({ ...(data as Required<ContactFormData>), source_page: "/contact" });
      setSent(true);
      setFormData(empty);
      toast.success("Message sent", { description: "A strategist will get back to you within one business day." });
    } catch {
      toast.error("Couldn't send your message", { description: `Please try again, or email us at ${contact.email}.` });
    } finally {
      setSending(false);
    }
  };

  const info = [
    { icon: Mail, title: "Email", lines: [contact.email, contact.partnershipsEmail], href: `mailto:${contact.email}` },
    { icon: Phone, title: "Phone", lines: contact.phones, href: `tel:${contact.phones[0].replace(/\s/g, "")}` },
    { icon: MapPin, title: "Office", lines: [contact.city] },
    { icon: Clock, title: "Hours", lines: contact.hours },
  ];

  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Let's start with *a* *conversation.*"
        description="Tell us what you're building. A strategist will get back to you within one business day."
      />

      <section className="theme-light py-20 md:py-28">
        <div className="container mx-auto grid gap-10 px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="grid min-w-0 content-start gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {info.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="flex h-full gap-4 rounded-2xl bg-card p-5 sm:gap-5 sm:p-6">
                  <item.icon className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.5} />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{item.title}</p>
                    {item.lines.map((l) =>
                      item.title === "Phone" ? (
                        <a key={l} href={`tel:${l.replace(/\s/g, "")}`} className="mt-1.5 block text-base [overflow-wrap:anywhere] hover:text-primary sm:text-lg">
                          {l}
                        </a>
                      ) : item.title === "Email" ? (
                        <a key={l} href={`mailto:${l}`} className="mt-1.5 block text-base [overflow-wrap:anywhere] hover:text-primary sm:text-lg">
                          {l}
                        </a>
                      ) : (
                        <p key={l} className="mt-1.5 text-lg">
                          {l}
                        </p>
                      ),
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="rounded-[1.25rem] border border-border bg-background p-5 sm:p-7 md:p-10" noValidate>
              <h2 className="font-display text-3xl font-light tracking-[-0.03em] md:text-4xl">Send us a message</h2>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <Field label="Full name *" error={errors.name}>
                  <input name="name" value={formData.name} onChange={handleInputChange} placeholder="Your name" className={fieldClass} autoComplete="name" />
                </Field>
                <Field label="Email *" error={errors.email}>
                  <input name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="you@company.com" className={fieldClass} autoComplete="email" />
                </Field>
                <Field label="Company *" error={errors.company}>
                  <input name="company" value={formData.company} onChange={handleInputChange} placeholder="Company name" className={fieldClass} autoComplete="organization" />
                </Field>
                <Field label="Phone *" error={errors.phone}>
                  <input name="phone" type="tel" inputMode="tel" value={formData.phone} onChange={handleInputChange} placeholder="+91" className={fieldClass} autoComplete="tel" />
                </Field>
              </div>
              <div className="mt-6">
                <p className="mb-3 text-sm text-foreground/75">What do you need? *</p>
                <div className="flex flex-wrap gap-2">
                  {[...services.map((s) => s.title), "Not sure yet"].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setFormData((p) => ({ ...p, service: s }))}
                      className={cn(
                        "rounded-full border px-4 py-2 text-sm transition-colors",
                        formData.service === s ? "border-foreground bg-foreground text-background" : "border-border text-foreground/75 hover:border-foreground/40",
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {errors.service && <span className="mt-1.5 block text-sm text-red-600">{errors.service}</span>}
              </div>
              <div className="mt-6">
                <Field label="Message *" error={errors.message}>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your goals, timeline and budget…"
                    className={cn(fieldClass, "resize-none")}
                  />
                </Field>
              </div>
              <button
                type="submit"
                disabled={sending}
                className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {sent ? "Sent. Send another?" : sending ? "Sending…" : "Send message"}
                {!sending && <ArrowRight className="h-4 w-4" />}
              </button>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                By submitting you agree to our <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a>.
              </p>
            </form>
          </Reveal>
        </div>
      </section>
    </main>
  );
};

export default Contact;
