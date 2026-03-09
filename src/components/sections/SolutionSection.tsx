import ScrollAnimation from '@/components/ui/ScrollAnimation';
import { SOLUTIONS } from '@/lib/constants/content';

export default function SolutionSection() {
  return (
    <section id="solucao" className="bg-brand-dark py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimation>
          <h2 className="font-playfair text-3xl md:text-4xl text-center text-brand-white mb-12">
            O que você vai conquistar
          </h2>
        </ScrollAnimation>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SOLUTIONS.map((item, i) => (
            <ScrollAnimation key={item.title} delay={i * 0.1}>
              <div className="rounded-lg border border-brand-gold/20 bg-brand-black p-6">
                <h3 className="font-playfair text-xl text-brand-gold mb-2">{item.title}</h3>
                <p className="text-brand-white/70">{item.description}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
