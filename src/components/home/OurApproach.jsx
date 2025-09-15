import React from "react";
import { motion, useReducedMotion } from "framer-motion";

// === Icons ===
const IconSearch = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
    />
  </svg>
);

const IconShield = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
    />
  </svg>
);

const IconCheck = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 13l4 4L19 7"
    />
  </svg>
);

const steps = [
  {
    step: "Step 1",
    title: "Inspection",
    desc: "We begin with a detailed property inspection to identify pests, entry points, and risk factors.",
    icon: <IconSearch />,
  },
  {
    step: "Step 2",
    title: "Treatment",
    desc: "We apply eco-friendly, family-safe treatments to eliminate pests effectively and responsibly.",
    icon: <IconShield />,
  },
  {
    step: "Step 3",
    title: "Protection",
    desc: "We set up monitoring and preventive measures to keep your space pest-free long term.",
    icon: <IconCheck />,
  },
  {
    step: "Step 4",
    title: "Follow-up",
    desc: "Our team ensures lasting results with follow-up visits and continuous customer support.",
    icon: <IconCheck />,
  },
];

const OurApproach = () => {
  const prefersReducedMotion = useReducedMotion();
  const fadeUp = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 30 },
    show: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <section id="approach" className="py-24 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Our Approach
          </h2>
          <p className="mt-4 text-gray-600 text-base sm:text-lg">
            A simple, proven process designed to give you complete peace of
            mind.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              custom={i}
              className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition transform hover:-translate-y-1 p-6 flex flex-col"
            >
              {/* Icon + Step */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                  {step.icon}
                </div>
                <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wide">
                  {step.step}
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-4 text-lg font-bold text-gray-900">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-gray-600 text-sm sm:text-base leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurApproach;
