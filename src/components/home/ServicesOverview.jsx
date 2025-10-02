import React from "react";
import { motion, useReducedMotion } from "framer-motion";

// ✅ Import your local images
import ResidentialImg from "../../assets/Residential-Img.webp";
import CommercialImg from "../../assets/Commercial-Img.webp";

const getFadeVariants = (prefersReducedMotion) => ({
  hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 25 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: prefersReducedMotion ? 0 : 0.6,
      delay: prefersReducedMotion ? 0 : i * 0.15,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
});

const ServicesOverview = () => {
  const prefersReducedMotion = useReducedMotion();
  const fade = getFadeVariants(prefersReducedMotion);

  const services = [
    {
      title: "Residential Pest Control",
      desc: "Protect your family and home with eco-friendly, safe, and effective treatments. From rodents to termites, we make sure your home stays pest-free and secure.",
      image: ResidentialImg,
      highlights: [
        "Kid & pet-safe treatments",
        "Fast same-day response",
        "Protection from rodents, ants, bed bugs & more",
      ],
    },
    {
      title: "Commercial Pest Control",
      desc: "Keep your business pest-free with tailored treatment plans. Whether it’s restaurants, offices, or warehouses, our discreet solutions protect your reputation and bottom line.",
      image: CommercialImg,
      highlights: [
        "Discreet & reliable service",
        "Industry-specific compliance",
        "Long-term monitoring & prevention",
      ],
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <motion.div
          className="text-center max-w-2xl mx-auto"
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Our Services
          </h2>
          <p className="mt-3 text-gray-600 text-sm sm:text-base">
            We offer specialized pest control solutions for both homeowners and
            businesses, with eco-friendly treatments that deliver lasting
            protection.
          </p>
        </motion.div>

        {/* Service Panels */}
        <div className="mt-16 space-y-20">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className={`flex flex-col lg:flex-row ${
                i % 2 !== 0 ? "lg:flex-row-reverse" : ""
              } items-center gap-12`}
              variants={fade}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              custom={i}
            >
              {/* Image */}
              <motion.div
                className="w-full lg:w-1/2 overflow-hidden rounded-2xl shadow-lg"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-72 sm:h-96 object-cover"
                />
              </motion.div>

              {/* Content */}
              <motion.div
                className="w-full lg:w-1/2"
                variants={fade}
                custom={i + 1}
              >
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                  {service.title}
                </h3>
                <p className="mt-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                  {service.desc}
                </p>

                {/* Highlights */}
                <motion.ul
                  className="mt-5 space-y-2 text-sm text-gray-700"
                  variants={{
                    hidden: {},
                    show: {
                      transition: {
                        staggerChildren: prefersReducedMotion ? 0 : 0.15,
                      },
                    },
                  }}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                >
                  {service.highlights.map((item, j) => (
                    <motion.li
                      key={item}
                      className="flex items-center gap-2"
                      variants={fade}
                      custom={j}
                    >
                      <span className="text-emerald-600 font-bold">✓</span>
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>

                <div className="mt-7">
                  <a
                    href="#quote"
                    className="inline-block rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow hover:shadow-lg hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                  >
                    Get a Free Quote
                  </a>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
