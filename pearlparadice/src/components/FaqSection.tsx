import React, { useState } from 'react';
import { HOTEL_FAQS } from '@/utils/seo';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 overflow-x-clip bg-white py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-12">
        <SectionHeader
          label="Quick Answers"
          title="Frequently Asked Questions"
          subtitle="Helpful details for planning your beach holiday or Jagannath Temple visit in Puri."
        />

        <div className="divide-y divide-zinc-200 border-y border-zinc-200">
          {HOTEL_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-answer-${index}`;
            return (
              <Reveal key={faq.question} variant="up" delay={(index % 3) * 80}>
                <div>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group"
                  >
                    <span className="font-serif text-lg sm:text-xl text-zinc-900 group-hover:text-amber-700 transition-colors leading-snug">
                      {faq.question}
                    </span>
                    <span
                      className={`shrink-0 w-9 h-9 border border-zinc-200 flex items-center justify-center text-zinc-600 transition-transform duration-300 ${
                        isOpen ? 'rotate-45 border-amber-500 text-amber-600' : ''
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                  <div
                    id={panelId}
                    hidden={!isOpen}
                    className="pb-6 pr-2 sm:pr-10 text-sm sm:text-base text-zinc-600 leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
