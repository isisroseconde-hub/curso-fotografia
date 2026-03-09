import ScrollAnimation from '@/components/ui/ScrollAnimation';
import EmailForm from '@/components/ui/EmailForm';

export default function CTASection() {
  return (
    <section id="cta-final" className="bg-brand-black py-20 px-6">
      <div className="mx-auto max-w-3xl text-center">
        <ScrollAnimation>
          <h2 className="font-playfair text-3xl md:text-4xl text-brand-white mb-4">
            Garanta sua vaga
          </h2>
          <p className="text-brand-white/70 mb-8">
            Insira seu email e seja o primeiro a saber quando o curso abrir.
          </p>
        </ScrollAnimation>
        <ScrollAnimation delay={0.2}>
          <div className="flex justify-center">
            <EmailForm source="footer-cta" />
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
