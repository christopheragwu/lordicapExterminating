import React from "react";
import AboutImg from "../../assets/aboutUsImg.webp";
import { motion } from "framer-motion";
import {
  FaLeaf,
  FaShieldAlt,
  FaHandshake,
  FaCheckCircle,
} from "react-icons/fa";

const AboutUs = () => {
  return (
    <section id="about" className="bg-gray-50 text-gray-800">
      {/* Hero / Intro */}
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
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-gray-100 leading-relaxed"
          >
            Professional pest control solutions in New York & surrounding areas.
            Reliable. Eco-friendly. Customer-first.
          </motion.p>
        </div>
      </div>

      {/* Brand Story */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-green-900">
              Who We Are
            </h2>
            <p className="mt-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              Lordicap Exterminating is a professional pest control company
              serving New York and surrounding areas. We specialize in
              eliminating all types of pests—rodents, bedbugs, termites, ants,
              roaches, and more—using reliable, eco-friendly solutions designed
              for lasting results. While our core expertise is pest management,
              we also provide safe and responsible wildlife control when needed.
              With licensed experience, quick response, and a customer-first
              approach, we stand for protection, trust, and peace of mind.
            </p>
          </motion.div>
          <motion.img
            src={AboutImg}
            alt="Lordicap Exterminating team"
            className="rounded-2xl shadow-lg object-cover h-80 w-full"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
        </div>
      </div>

      {/* Mission, Vision, Values */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Vision & Mission */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-green-900">
                Our Vision
              </h2>
              <p className="mt-4 text-gray-700 leading-relaxed">
                To be the leading pest control company known for protecting
                homes, businesses, and communities with effective, eco-friendly
                solutions. We aim to set the standard for professionalism,
                reliability, and long-term peace of mind in every service we
                provide.
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold text-green-900 mt-10">
                Our Mission
              </h2>
              <p className="mt-4 text-gray-700 leading-relaxed">
                At Lordicap Exterminating, our mission is to deliver fast, safe,
                and comprehensive pest control solutions that our customers can
                trust. From insects and rodents to wildlife concerns, we combine
                licensed expertise with eco-conscious methods to ensure every
                client enjoys a pest-free environment.
              </p>
            </div>

            {/* Core Values */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-green-900">
                Our Core Values
              </h2>
              <ul className="mt-6 space-y-6">
                {[
                  {
                    icon: <FaCheckCircle className="text-green-600" />,
                    title: "Reliability",
                    desc: "We respond quickly and deliver consistent results, giving peace of mind every time.",
                  },
                  {
                    icon: <FaShieldAlt className="text-green-600" />,
                    title: "Integrity",
                    desc: "We operate with honesty, transparency, and respect, building trust in every service.",
                  },
                  {
                    icon: <FaHandshake className="text-green-600" />,
                    title: "Professionalism",
                    desc: "Our licensed team upholds the highest standards of safety, knowledge, and care.",
                  },
                  {
                    icon: <FaLeaf className="text-green-600" />,
                    title: "Eco-Responsibility",
                    desc: "We use safe, effective, and environmentally friendly methods for people and the planet.",
                  },
                ].map((value, i) => (
                  <motion.li
                    key={i}
                    className="flex gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                  >
                    <div className="text-xl">{value.icon}</div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {value.title}
                      </h3>
                      <p className="text-gray-600 text-sm">{value.desc}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
