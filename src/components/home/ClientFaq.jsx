import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Are your treatments safe for pets and kids?",
    a: "Absolutely. We use eco-friendly formulas approved for households with children and animals, ensuring safety without compromising effectiveness.",
  },
  {
    q: "How quickly can you respond to a call?",
    a: "In most service areas, we offer same-day or next-day appointments. In urgent cases, we aim to dispatch as quickly as possible.",
  },
  {
    q: "Do you offer guarantees or follow-ups?",
    a: "Yes — all our services come with a satisfaction guarantee. If pests return within our guaranteed period, we’ll come back at no extra cost.",
  },
  {
    q: "Which areas do you cover?",
    a: "We serve New York and surrounding areas. If you’re unsure your area is covered, just call or use our online tool and we’ll check.",
  },
  {
    q: "Is Lordicap licensed and insured?",
    a: "Yes. Lordicap is fully licensed and insured — giving you peace of mind that every job meets professional and legal standards.",
  },
];

const ClientFaq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  const chevronVariants = {
    closed: { rotate: 0 },
    open: { rotate: 180 },
  };

  const answerVariants = {
    hidden: { height: 0, opacity: 0, y: -5 },
    visible: { height: "auto", opacity: 1, y: 0 },
  };

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-700">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Get quick answers to the things most customers ask us about.
          </p>
        </motion.div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden hover:shadow-md transition"
            >
              {/* Question button */}
              <button
                onClick={() => toggle(i)}
                className="w-full flex justify-between items-center px-6 py-4 text-left focus:outline-none focus:ring-2 focus:ring-emerald-400"
              >
                <span className="text-lg font-semibold text-gray-900">
                  {faq.q}
                </span>

                <motion.span
                  className="ml-4 text-emerald-600"
                  initial="closed"
                  animate={openIndex === i ? "open" : "closed"}
                  variants={chevronVariants}
                  transition={{ duration: 0.3 }}
                >
                  ▼
                </motion.span>
              </button>

              {/* Answer */}
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="content"
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={answerVariants}
                    transition={{ duration: 0.3 }}
                    className="px-6 pt-2 pb-5 text-gray-700 text-base leading-relaxed" // added pt-2 for breathing room
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientFaq;
