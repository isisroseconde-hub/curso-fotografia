'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { HERO } from '@/lib/constants/content';
import EmailForm from '@/components/ui/EmailForm';

export default function HeroSection() {
  function scrollToCTA(e: React.MouseEvent) {
    e.preventDefault();
    document.getElementById('cta-final')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src="/images/hero-bg.jpg"
        alt="Fotografia profissional"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/60 to-transparent" />

      <motion.div
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <h1 className="font-playfair text-4xl font-bold leading-tight text-brand-white md:text-5xl lg:text-7xl">
          {HERO.headline}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-brand-white/80 md:text-xl">
          {HERO.subtitle}
        </p>
        <div className="mt-8 flex justify-center">
          <EmailForm source="hero-cta" />
        </div>
      </motion.div>
    </section>
  );
}
