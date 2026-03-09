import ScrollAnimation from '@/components/ui/ScrollAnimation';
import { PROBLEMS } from '@/lib/constants/content';

export default function ProblemSection() {
  return (
    <section id="problema" className="bg-brand-black py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimation>
          <h2 className="font-playfair text-3xl md:text-4xl text-center text-brand-white mb-12">
            Você se identifica?
          </h2>
        </ScrollAnimation>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROBLEMS.map((item, i) => (
            <ScrollAnimation key={item.title} delay={i * 0.1}>
              <div className="rounded-lg border border-brand-white/10 bg-brand-dark p-6">
                <h3 className="font-playfair text-xl text-brand-white mb-2">{item.title}</h3>
                <p className="text-brand-white/60">{item.description}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
