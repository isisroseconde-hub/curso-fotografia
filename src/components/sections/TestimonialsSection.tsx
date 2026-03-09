import ScrollAnimation from '@/components/ui/ScrollAnimation';
import TestimonialCard from '@/components/ui/TestimonialCard';
import { TESTIMONIALS } from '@/lib/constants/content';

export default function TestimonialsSection() {
  return (
    <section className="bg-brand-black py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimation>
          <h2 className="font-playfair text-3xl md:text-4xl text-center text-brand-white mb-12">
            O que dizem nossos alunos
          </h2>
        </ScrollAnimation>
        <div className="flex gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">
          {TESTIMONIALS.map((t, i) => (
            <ScrollAnimation key={t.name} delay={i * 0.1}>
              <TestimonialCard {...t} />
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
