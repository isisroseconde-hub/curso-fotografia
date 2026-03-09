import type { Module } from '@/lib/types';

export default function ModuleCard({ number, title, description }: Module) {
  return (
    <div className="rounded-lg border border-brand-white/10 bg-brand-dark p-6">
      <span className="font-playfair text-3xl font-bold text-brand-gold">
        {String(number).padStart(2, '0')}
      </span>
      <h3 className="mt-3 font-playfair text-xl text-brand-white">{title}</h3>
      <p className="mt-2 text-brand-white/60">{description}</p>
    </div>
  );
}
