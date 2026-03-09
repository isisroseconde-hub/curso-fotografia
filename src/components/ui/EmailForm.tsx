'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { subscribeSchema, type SubscribeInput } from '@/lib/schemas/subscribe';
import Button from '@/components/ui/Button';

interface EmailFormProps {
  source: 'hero-cta' | 'footer-cta';
}

export default function EmailForm({ source }: EmailFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SubscribeInput>({
    resolver: zodResolver(subscribeSchema),
    defaultValues: { source },
  });

  async function onSubmit(data: SubscribeInput) {
    setStatus('loading');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok) {
        setStatus('success');
        setMessage('Pronto! Você está na lista VIP');
      } else {
        setStatus('error');
        setMessage(json.message || 'Erro, tente novamente');
      }
    } catch {
      setStatus('error');
      setMessage('Erro de conexão, tente novamente');
    }
  }

  if (status === 'success') {
    return (
      <p className="text-brand-gold font-semibold text-lg">{message}</p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <div className="flex-1">
        <label htmlFor={`email-${source}`} className="sr-only">Email</label>
        <input
          id={`email-${source}`}
          type="email"
          placeholder="seu@email.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? `email-error-${source}` : undefined}
          className="w-full rounded-full bg-brand-dark border border-brand-white/20 px-5 py-3 text-brand-white placeholder:text-brand-white/40 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
          {...register('email')}
        />
        {errors.email && (
          <p id={`email-error-${source}`} className="mt-1 text-sm text-red-400">{errors.email.message}</p>
        )}
      </div>
      <Button type="submit" loading={status === 'loading'}>
        Quero Participar
      </Button>
      {status === 'error' && (
        <p className="text-sm text-red-400 sm:col-span-2">{message}</p>
      )}
    </form>
  );
}
