import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // ✅ import Link
import {
  FaBug,
  FaWarehouse,
  FaHome,
  FaLeaf,
  FaShieldAlt,
  FaPaw,
} from "react-icons/fa";

// Example assets (replace with actual from /assets)
import ResidentialImg from "../../assets/Residential-Img.webp";
import CommercialImg from "../../assets/Commercial-Img.webp";
import WildlifeImg from "../../assets/WildLifeImg.jpg";

const services = [
  {
    title: "Residential Pest Control",
    desc: "Protect your family and home with eco-friendly, safe, and effective treatments. From rodents to termites, we make sure your home stays pest-free and secure.",
    highlights: [
      "Kid & pet-safe treatments",
      "Fast same-day response",
      "Protection from rodents, ants, bed bugs & more",
    ],
    icon: <FaHome className="text-emerald-600 text-2xl" />,
    image: ResidentialImg,
  },
  {
    title: "Commercial Pest Control",
    desc: "Keep your business pest-free with tailored treatment plans. Whether it’s restaurants, offices, or warehouses, our discreet solutions protect your reputation and bottom line.",
    highlights: [
      "Discreet & reliable service",
      "Industry-specific compliance",
      "Long-term monitoring & prevention",
    ],
    icon: <FaWarehouse className="text-emerald-600 text-2xl" />,
    image: CommercialImg,
  },
  {
    title: "Wildlife Control",
    desc: "Safe, humane removal of raccoons, squirrels, birds, and more. We protect your property while respecting the balance of local wildlife.",
    highlights: [
      "Humane trapping & relocation",
      "Damage prevention solutions",
      "24/7 emergency response",
    ],
    icon: <FaPaw className="text-emerald-600 text-2xl" />,
    image: WildlifeImg,
  },
];

const OurServices = () => {
  return (
    <section id="services" className="bg-gray-50 text-gray-800">
      {/* Hero */}
      <div className="relative bg-gradient-to-r from-green-900 via-emerald-800 to-green-700 text-white pt-40 pb-24">
        <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-5xl font-extrabold"
          >
            Our Pest Control Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-gray-100"
          >
            Eco-friendly solutions designed to protect homes, businesses, and
            communities across New York.
          </motion.p>
        </div>
      </div>

      {/* Service Panels */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            className={`flex flex-col lg:flex-row items-center gap-12 ${
              i % 2 !== 0 ? "lg:flex-row-reverse" : ""
            }`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.2 }}
          >
            {/* Image */}
            <div className="w-full lg:w-1/2 overflow-hidden rounded-2xl shadow-lg">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-80 object-cover"
              />
            </div>

            {/* Content */}
            <div className="w-full lg:w-1/2">
              <div className="flex items-center gap-3">
                {service.icon}
                <h2 className="text-2xl font-bold text-green-900">
                  {service.title}
                </h2>
              </div>
              <p className="mt-4 text-gray-700 leading-relaxed">
                {service.desc}
              </p>
              <ul className="mt-5 space-y-2">
                {service.highlights.map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <FaBug className="text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                {/* ✅ Changed to Link */}
                <Link
                  to="/quote"
                  className="inline-block rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow hover:shadow-lg hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                >
                  Get a Free Quote
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default OurServices;
