import Image from 'next/image';
import ScrollAnimation from '@/components/ui/ScrollAnimation';
import { INSTRUCTOR } from '@/lib/constants/content';

export default function InstructorSection() {
  return (
    <section id="instrutor" className="bg-brand-dark py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimation>
          <h2 className="font-playfair text-3xl md:text-4xl text-center text-brand-white mb-12">
            Seu Instrutor
          </h2>
        </ScrollAnimation>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <ScrollAnimation className="shrink-0">
            <div className="relative h-64 w-64 overflow-hidden rounded-full">
              <Image
                src={INSTRUCTOR.photo}
                alt={INSTRUCTOR.name}
                fill
                className="object-cover"
                loading="lazy"
                sizes="256px"
              />
            </div>
          </ScrollAnimation>
          <ScrollAnimation delay={0.2}>
            <h3 className="font-playfair text-2xl text-brand-gold">{INSTRUCTOR.name}</h3>
            <p className="mt-4 text-brand-white/80 leading-relaxed">{INSTRUCTOR.bio}</p>
            <ul className="mt-6 space-y-2">
              {INSTRUCTOR.credentials.map((cred) => (
                <li key={cred} className="flex items-center gap-2 text-brand-white/70">
                  <span className="text-brand-gold">&#10003;</span>
                  {cred}
                </li>
              ))}
            </ul>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
