// src/components/WhyChooseUs.jsx

import React from "react";
import {
  ShieldCheckIcon,
  BoltIcon,
  UsersIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { motion } from "framer-motion";

const reasons = [
  {
    title: "Licensed & Experienced",
    description:
      "Our certified team brings years of expertise in pest and wildlife control, ensuring safe and effective results.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Fast & Reliable",
    description:
      "We respond quickly and work efficiently to protect your home or business from pests without delay.",
    icon: BoltIcon,
  },
  {
    title: "Eco-Friendly Solutions",
    description:
      "We use safe, environmentally friendly treatments that protect your family, pets, and the environment.",
    icon: SparklesIcon,
  },
  {
    title: "Customer-First Service",
    description:
      "Your peace of mind is our priority. We listen, customize solutions, and guarantee satisfaction.",
    icon: UsersIcon,
  },
];

// Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      type: "spring",
      stiffness: 80,
    },
  }),
};

const WhyChooseUs = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
        >
          Why Choose{" "}
          <span className="text-green-600">Lordicap Exterminating</span>?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-gray-600 max-w-2xl mx-auto mb-12"
        >
          We provide safe, eco-friendly pest control solutions across New York
          and surrounding areas. Our licensed experts deliver fast, reliable,
          and customer-focused services for lasting protection.
        </motion.p>

        {/* Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-lg transition duration-300"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
            >
              <div className="flex justify-center mb-4">
                <reason.icon className="h-12 w-12 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {reason.title}
              </h3>
              <p className="text-gray-600 text-sm">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
