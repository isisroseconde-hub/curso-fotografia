import { describe, it, expect } from 'vitest';
import { subscribeSchema } from '@/lib/schemas/subscribe';

describe('subscribeSchema', () => {
  it('aceita email válido com source hero-cta', () => {
    const result = subscribeSchema.safeParse({ email: 'test@example.com', source: 'hero-cta' });
    expect(result.success).toBe(true);
  });

  it('aceita email válido com source footer-cta', () => {
    const result = subscribeSchema.safeParse({ email: 'test@example.com', source: 'footer-cta' });
    expect(result.success).toBe(true);
  });

  it('rejeita email inválido', () => {
    const result = subscribeSchema.safeParse({ email: 'not-an-email', source: 'hero-cta' });
    expect(result.success).toBe(false);
  });

  it('rejeita email vazio', () => {
    const result = subscribeSchema.safeParse({ email: '', source: 'hero-cta' });
    expect(result.success).toBe(false);
  });

  it('rejeita source inválido', () => {
    const result = subscribeSchema.safeParse({ email: 'test@example.com', source: 'invalid' });
    expect(result.success).toBe(false);
  });
});
