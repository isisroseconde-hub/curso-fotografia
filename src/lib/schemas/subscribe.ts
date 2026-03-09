import { z } from 'zod';

export const subscribeSchema = z.object({
  email: z.string().email('Insira um email válido'),
  source: z.enum(['hero-cta', 'footer-cta']),
});

export type SubscribeInput = z.infer<typeof subscribeSchema>;
