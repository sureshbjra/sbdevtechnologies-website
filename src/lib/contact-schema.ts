import { z } from "zod";

export const projectTypes = ["Web app", "Mobile app", "Dashboard / SaaS", "Real-time / GPS", "AI feature", "Other"] as const;
export const budgets = ["Under $5k", "$5k to $15k", "$15k to $40k", "$40k+", "Not sure yet"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.email("Please enter a valid email").max(200),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  projectType: z.enum(projectTypes),
  budget: z.enum(budgets),
  message: z.string().trim().min(20, "Tell us a little more (at least 20 characters)").max(5000),
  // Honeypot: real visitors never fill this hidden field.
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
