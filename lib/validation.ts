import { getCountries, getCountryCallingCode, parsePhoneNumberFromString } from "libphonenumber-js/min";
import { z } from "zod";
import { services } from "./services";

export const inquiryServiceOptions = [
  ...services.map(({ slug, title }) => ({ slug, title })),
  { slug: "other", title: "Other / Not Sure Yet" },
];

const legacySlugs = new Map([
  ["Software Development", "custom-software-development"],
  ["Web Development", "web-development"],
  ["App Development", "mobile-app-development"],
  ["Logo & Brand Design", "ui-ux-brand-design"],
  ["Content Writing", "seo-digital-marketing"],
  ["Seo", "seo-digital-marketing"],
]);

const serviceValues = new Map(inquiryServiceOptions.flatMap(({ slug, title }) => [[slug, slug], [title, slug]]));
const callingCodes = new Set(getCountries().map((country) => `+${getCountryCallingCode(country)}`));

export const inquiryLimits = { name: 100, email: 254, phone: 40, message: 4000 } as const;

export const ContactFormValidation = z.object({
  name: z.string().trim()
    .min(1, "Please enter your full name.")
    .max(inquiryLimits.name, "Please use 100 characters or fewer for your name.")
    .regex(/^[^\p{Cc}\p{Zl}\p{Zp}]+$/u, "Please enter your name on one line."),
  email: z.string().trim()
    .max(inquiryLimits.email, "Please enter an email address up to 254 characters.")
    .email("Please enter a valid email address."),
  phone: z.string().trim().max(inquiryLimits.phone, "Please enter a valid phone number.").optional()
    .transform((value, context) => {
      if (!value || callingCodes.has(value.replace(/\s/g, ""))) return "";
      const number = parsePhoneNumberFromString(value, { defaultCountry: "BD", extract: false });
      if (!number?.isValid() || number.ext) {
        context.addIssue({ code: "custom", message: "Please enter a valid phone number." });
        return z.NEVER;
      }
      return number.number;
    }),
  service: z.string("Please select a service.").trim().max(100, "Please select a service.")
    .transform((value, context) => {
      const slug = serviceValues.get(value) ?? legacySlugs.get(value);
      if (slug) return slug;
      context.addIssue({ code: "custom", message: "Please select a service." });
      return z.NEVER;
    }),
  message: z.string().trim()
    .min(1, "Please tell us about your project.")
    .max(inquiryLimits.message, "Please use 4,000 characters or fewer for your project details."),
});

export type InquiryInput = z.input<typeof ContactFormValidation>;
export type Inquiry = z.output<typeof ContactFormValidation>;
