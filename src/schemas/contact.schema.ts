import { z } from "zod";
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(100, "Use 100 characters or fewer."),
  email: z.email("Please enter a valid email address.").max(254),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter at least 3 characters.")
    .max(120, "Use 120 characters or fewer.")
    .refine((v) => !/[\r\n]/.test(v), "Enter the subject on one line."),
  message: z
    .string()
    .trim()
    .min(20, "Please enter at least 20 characters.")
    .max(5000, "Use 5,000 characters or fewer."),
  _gotcha: z.string().max(0, "Unable to submit this form."),
});
export type ContactValues = z.infer<typeof contactSchema>;
