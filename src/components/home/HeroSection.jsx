import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import HeroBg from "../../assets/Hero-bg.png";

// Motion variants
const getFadeVariants = (prefersReducedMotion) => ({
  hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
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

// Phone icon
const IconPhone = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
    <path
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.09 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.66 2.63a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.45-1.21a2 2 0 0 1 2.1-.45c.85.32 1.73.54 2.63.66A2 2 0 0 1 22 16.92z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Hero = ({
  phone = "855-694-7200",
  quoteHref = "/quote", // ✅ now a route instead of "#quote"
  serviceArea = "Serving New York & Surrounding Areas",
  headline = "Fast, Eco-Friendly Pest Control",
  subcopy = "Trusted experts removing rodents, bedbugs, termites, ants, roaches, and more — with safe, eco-friendly treatments. Quick response and guaranteed results.",
  headerOffset = 100,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const fade = getFadeVariants(prefersReducedMotion);

  return (
    <section
      id="home"
      className="relative isolate flex items-center"
      style={{
        scrollMarginTop: headerOffset,
        minHeight: `calc(100vh - ${headerOffset}px)`,
      }}
    >
      {/* Background image */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${HeroBg})` }}
      />
      {/* Dark overlay */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/60 to-black/40"
      />

      {/* Content */}
      <div className="relative w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl sm:max-w-3xl py-20 sm:py-28 lg:py-36">
          {/* Eyebrow */}
          <motion.p
            variants={fade}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {serviceArea}
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={fade}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-4 text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
          >
            {headline}
            <span className="block text-emerald-300 mt-2">
              Protection You Can Trust
            </span>
          </motion.h1>

          {/* Subcopy */}
          <motion.p
            variants={fade}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-5 text-base sm:text-lg text-white/90 max-w-xl"
          >
            {subcopy}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6"
          >
            {/* ✅ Changed to Link */}
            <Link
              to={quoteHref}
              className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-base font-semibold text-white shadow-lg hover:bg-emerald-500 transition focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              Get My Quote
            </Link>

            {/* phone stays <a> */}
            <a
              href={`tel:${phone.replace(/\D/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-400/70 bg-white/10 px-6 py-3 text-base font-semibold text-white hover:bg-white/20 transition focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              <IconPhone className="text-emerald-300" />
              {phone}
            </a>
          </motion.div>

          {/* Highlights */}
          <motion.ul
            variants={fade}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-white/90 text-sm"
          >
            <li className="flex items-center gap-2">✅ Licensed & Insured</li>
            <li className="flex items-center gap-2">
              🌿 Eco-Friendly Treatments
            </li>
            <li className="flex items-center gap-2">⚡ Fast Response Times</li>
          </motion.ul>
        </div>
      </div>
    </section>
  );
};

export default Hero;
