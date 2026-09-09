import type { VercelRequest, VercelResponse } from '@vercel/node';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  message: z.string().min(20).max(5000),
  subject: z.string().optional(), // honeypot
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  if (parsed.data.subject) return res.status(200).json({ ok: true }); // honeypot
  const { name, email, message } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? 'quayedavid245@gmail.com';
  const from = process.env.CONTACT_FROM_EMAIL ?? 'onboarding@resend.dev';

  if (!apiKey) {
    console.log('Contact form submission (no RESEND_API_KEY):', { name, email, message });
    return res.status(200).json({ ok: true, dev: true });
  }

  const { Resend } = await import('resend');
  const resend = new Resend(apiKey);
  await resend.emails.send({
    from, to, subject: `Portfolio contact from ${name}`, replyTo: email,
    text: `From: ${name} <${email}>\n\n${message}`,
  });
  return res.status(200).json({ ok: true });
}
