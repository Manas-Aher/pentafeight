import { useState } from 'react';
import { motion } from 'framer-motion';

const defaultFaqs = [
  {
    question: 'What industries do you serve?',
    answer: 'We serve various industries including pharmaceuticals, chemicals, energy, packaging, textiles, and more, offering tailored logistics solutions for each.',
  },
  {
    question: 'How do you handle temperature-sensitive shipments?',
    answer: 'We provide temperature-controlled solutions to ensure the safe transport of sensitive goods, especially for the pharmaceutical industry.',
  },
  {
    question: 'What sets your logistics apart?',
    answer: 'We offer customized, transparent solutions with competitive rates and a deep understanding of industry-specific needs.',
  },
  {
    question: 'How do you ensure compliance with regulations?',
    answer: 'We comply with international guidelines, working closely with authorities to ensure smooth and legal shipments.',
  },
];

const FAQSection = ({
  faqs = defaultFaqs,
  title = 'Frequently Asked',
  accentTitle = 'Questions',
  description = 'Find answers to common industry questions, ensuring clarity on our services, processes, and solutions.',
  className = '',
}) => {
  const [openFAQIndices, setOpenFAQIndices] = useState([]);

  const toggleFAQ = (index) => {
    setOpenFAQIndices((currentIndices) =>
      currentIndices.includes(index)
        ? currentIndices.filter((item) => item !== index)
        : [...currentIndices, index]
    );
  };

  return (
    <section
      className={`grid grid-cols-1 items-start gap-8 md:gap-12 lg:grid-cols-2 ${className}`}
      style={{
        fontFamily:
          'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      }}
    >
      <div className="flex flex-col text-left">
        <h1 className="mb-6 text-[30px] leading-tight tracking-tight text-black sm:text-[36px]">
          {title} <span className="text-[#808080]">{accentTitle}</span>
        </h1>
        <p className="mb-6 text-sm leading-relaxed text-[#808080] md:text-[15px]">
          {description}
        </p>
      </div>

      <div className="w-full border-t border-gray-200">
        {faqs.map((faq, index) => {
          const isOpen = openFAQIndices.includes(index);

          return (
            <div key={faq.question} className="border-b border-gray-200 py-4">
              <button
                type="button"
                className="flex w-full items-center justify-between py-2 text-left font-medium text-black transition-colors hover:text-[#f06c30] focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className="pr-3 text-[15px] font-semibold tracking-wide text-black md:text-[16px]">
                  {faq.question}
                </span>
                <motion.svg
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="ml-4 h-5 w-5 flex-shrink-0 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </button>
              <motion.div
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <p className="pb-4 pt-1 leading-relaxed text-[#4B5563]">
                  {faq.answer}
                </p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQSection;
