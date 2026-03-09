import Image from 'next/image';
import type { Testimonial } from '@/lib/types';

export default function TestimonialCard({ name, text, rating, photo }: Testimonial) {
  return (
    <div className="relative min-w-[280px] rounded-lg border border-brand-white/10 bg-brand-dark p-6">
      <span className="absolute top-3 right-3 rounded-full bg-brand-gold/10 px-2 py-0.5 text-xs text-brand-gold">
        Em breve
      </span>
      <div className="flex items-center gap-3">
        <div className="relative h-12 w-12 overflow-hidden rounded-full">
          <Image src={photo} alt={name} fill className="object-cover" sizes="48px" />
        </div>
        <div>
          <p className="font-semibold text-brand-white">{name}</p>
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={i < rating ? 'text-brand-gold' : 'text-brand-white/20'}>
                &#9733;
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-4 text-brand-white/70 italic">&ldquo;{text}&rdquo;</p>
    </div>
  );
}
