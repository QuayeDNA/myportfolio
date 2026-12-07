import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Enter a valid email"),
  message: z.string().min(20, "Message must be at least 20 characters").max(5000),
  subject: z.string().optional(), // honeypot
});

export type ContactFormData = z.infer<typeof contactSchema>;
