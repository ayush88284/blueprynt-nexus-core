import { z } from "zod";

/** Letters in any script, plus spaces, hyphens, apostrophes and dots (O'Brien, Jean-Luc, अनन्या). */
export const personName = (label: string) =>
  z.string()
    .trim()
    .min(2, `${label} must be at least 2 characters`)
    .max(100, `${label} must be less than 100 characters`)
    .regex(/^\p{L}[\p{L}\p{M}\s'’.-]*$/u, `${label} can only contain letters, spaces, hyphens and apostrophes`);

/** Accepts any common formatting, validates the digit count, and stores e.g. "+919920274862". */
export const phoneNumber = z.string()
  .trim()
  .transform((v) => v.replace(/[\s().-]/g, ""))
  .pipe(z.string().regex(/^\+?\d{10,15}$/, "Please enter a valid phone number (10 to 15 digits)"));

// Contact Form Schema
export const contactFormSchema = z.object({
  name: personName("Name"),
  email: z.string()
    .trim()
    .email("Please enter a valid email address")
    .max(255, "Email must be less than 255 characters")
    .toLowerCase(),
  company: z.string()
    .min(2, "Company name must be at least 2 characters")
    .max(100, "Company name must be less than 100 characters"),
  phone: phoneNumber,
  service: z.string().min(1, "Please select a service"),
  message: z.string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be less than 2000 characters"),
});

// Brand Enquiry Schema
// Only what we need to reply is required; the rest is optional context.
const optionalText = (label: string) =>
  z.string().trim().max(2000, `${label} must be less than 2000 characters`);

export const brandEnquirySchema = z.object({
  // Step 1: You & your company
  fullName: personName("Full name"),
  position: z.string().trim().max(100, "Position must be less than 100 characters"),
  email: z.string()
    .trim()
    .email("Please enter a valid email address")
    .max(255, "Email must be less than 255 characters")
    .toLowerCase(),
  phone: phoneNumber.or(z.literal("")),
  companyName: z.string()
    .trim()
    .min(2, "Company name must be at least 2 characters")
    .max(100, "Company name must be less than 100 characters"),
  website: z.string()
    .trim()
    .url("Please enter a full website URL, e.g. https://yourbrand.com")
    .max(255, "Website URL must be less than 255 characters")
    .or(z.literal("")),

  // Step 2: The project
  services: z.array(z.string()).min(1, "Please select at least one service"),
  goals: z.string()
    .trim()
    .min(10, "Please tell us what you want to achieve (at least 10 characters)")
    .max(2000, "Goals must be less than 2000 characters"),
  budget: z.string(),
  timeline: z.string(),

  // Step 3: Context (all optional)
  industry: z.string(),
  companySize: z.string(),
  challenges: optionalText("Challenges"),
  currentMarketing: optionalText("Current marketing"),
  additionalInfo: optionalText("Additional information"),
  hearAboutUs: z.string(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type BrandEnquiryFormData = z.input<typeof brandEnquirySchema>;