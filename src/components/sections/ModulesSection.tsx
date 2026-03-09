import ScrollAnimation from '@/components/ui/ScrollAnimation';
import ModuleCard from '@/components/ui/ModuleCard';
import { MODULES } from '@/lib/constants/content';

export default function ModulesSection() {
  return (
    <section id="modulos" className="bg-brand-black py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimation>
          <h2 className="font-playfair text-3xl md:text-4xl text-center text-brand-white mb-12">
            O que você vai aprender
          </h2>
        </ScrollAnimation>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MODULES.map((mod, i) => (
            <ScrollAnimation key={mod.number} delay={i * 0.1}>
              <ModuleCard {...mod} />
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
