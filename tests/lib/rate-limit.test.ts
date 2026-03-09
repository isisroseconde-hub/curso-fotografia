import { describe, it, expect } from 'vitest';
import { rateLimit } from '@/lib/utils/rate-limit';

describe('rateLimit', () => {
  it('permite até 5 requests', () => {
    const ip = 'test-ip-' + Date.now();
    for (let i = 0; i < 5; i++) {
      expect(rateLimit(ip)).toBe(true);
    }
  });

  it('bloqueia o 6º request', () => {
    const ip = 'test-ip-block-' + Date.now();
    for (let i = 0; i < 5; i++) {
      rateLimit(ip);
    }
    expect(rateLimit(ip)).toBe(false);
  });

  it('permite requests de IPs diferentes', () => {
    const ts = Date.now();
    expect(rateLimit(`ip-a-${ts}`)).toBe(true);
    expect(rateLimit(`ip-b-${ts}`)).toBe(true);
  });
});
