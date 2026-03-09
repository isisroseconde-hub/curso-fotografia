'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollAnimation from '@/components/ui/ScrollAnimation';
import { FAQ_ITEMS } from '@/lib/constants/content';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  function handleKeyDown(e: React.KeyboardEvent, index: number) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = index + 1 < FAQ_ITEMS.length ? index + 1 : 0;
      (document.getElementById(`faq-question-${next}`) as HTMLElement)?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = index - 1 >= 0 ? index - 1 : FAQ_ITEMS.length - 1;
      (document.getElementById(`faq-question-${prev}`) as HTMLElement)?.focus();
    }
  }

  return (
    <section id="faq" className="bg-brand-dark py-20 px-6">
      <div className="mx-auto max-w-3xl">
        <ScrollAnimation>
          <h2 className="font-playfair text-3xl md:text-4xl text-center text-brand-white mb-12">
            Perguntas Frequentes
          </h2>
        </ScrollAnimation>
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, i) => (
            <ScrollAnimation key={item.question} delay={i * 0.05}>
              <div className="rounded-lg border border-brand-white/10 bg-brand-black">
                <button
                  id={`faq-question-${i}`}
                  onClick={() => toggle(i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  aria-expanded={openIndex === i}
                  aria-controls={`faq-answer-${i}`}
                  className="flex w-full items-center justify-between p-5 text-left"
                >
                  <span className="font-semibold text-brand-white">{item.question}</span>
                  <span className={`text-brand-gold transition-transform ${openIndex === i ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      role="region"
                      aria-labelledby={`faq-question-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-brand-white/70">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
