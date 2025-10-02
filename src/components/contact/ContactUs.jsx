import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import emailjs from "@emailjs/browser";

const ContactUs = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_xduutfh", // replace with EmailJS service ID
        "template_x41bqcg", // replace with EmailJS template ID
        formRef.current,
        "cqhkrA5mu9p8RaT5N" // replace with your EmailJS public key
      )
      .then(
        (result) => {
          console.log(result.text);
          setStatusMessage("✅ Your message has been sent!");
          setLoading(false);
          formRef.current.reset();
        },
        (error) => {
          console.error(error.text);
          setStatusMessage("❌ Failed to send. Please try again.");
          setLoading(false);
        }
      );
  };

  return (
    <section id="contact" className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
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
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-gray-100 leading-relaxed"
          >
            Contact Lordicap Exterminating today for reliable pest control
            services. We're here to protect your home, business, and peace of
            mind.
          </motion.p>
        </div>
      </div>

      {/* Contact Info + Form */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16">
        {/* Contact Details */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-green-900">
            Contact Information
          </h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            We're always ready to help. Reach out through any of the channels
            below and a member of our team will get back to you quickly.
          </p>
          <ul className="mt-8 space-y-6">
            <li className="flex items-start gap-4">
              <FaPhoneAlt className="text-emerald-600 text-xl mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900">Phone</h3>
                <a
                  href="tel:8556947200"
                  className="text-gray-700 hover:underline font-medium"
                >
                  855-694-7200
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <FaEnvelope className="text-emerald-600 text-xl mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900">Email</h3>
                <a
                  href="mailto:info@lordicap.com"
                  className="text-gray-700 hover:underline font-medium"
                >
                  info@lordicapexterminating.com
                </a>
              </div>
            </li>
          </ul>
        </motion.div>

        {/* Modern Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white shadow-2xl rounded-2xl p-10 border border-gray-100"
        >
          <h2 className="text-2xl font-bold text-green-900 mb-6">
            Send Us a Message
          </h2>
          <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
            {/* Full Name */}
            <div className="relative">
              <input
                type="text"
                name="user_name"
                required
                className="peer w-full px-4 pt-5 pb-2 border border-gray-300 rounded-xl bg-gray-50 text-gray-800 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 placeholder-transparent transition"
                placeholder=" "
              />
              <label className="absolute left-4 top-2.5 text-gray-500 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-emerald-600 peer-focus:text-sm">
                Full Name
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                name="user_email"
                required
                className="peer w-full px-4 pt-5 pb-2 border border-gray-300 rounded-xl bg-gray-50 text-gray-800 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 placeholder-transparent transition"
                placeholder=" "
              />
              <label className="absolute left-4 top-2.5 text-gray-500 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-emerald-600 peer-focus:text-sm">
                Email Address
              </label>
            </div>

            {/* Phone */}
            <div className="relative">
              <input
                type="tel"
                name="user_phone"
                required
                className="peer w-full px-4 pt-5 pb-2 border border-gray-300 rounded-xl bg-gray-50 text-gray-800 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 placeholder-transparent transition"
                placeholder=" "
              />
              <label className="absolute left-4 top-2.5 text-gray-500 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-emerald-600 peer-focus:text-sm">
                Phone Number
              </label>
            </div>

            {/* Message */}
            <div className="relative">
              <textarea
                name="message"
                rows="4"
                required
                className="peer w-full px-4 pt-5 pb-2 border border-gray-300 rounded-xl bg-gray-50 text-gray-800 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 placeholder-transparent transition"
                placeholder=" "
              ></textarea>
              <label className="absolute left-4 top-2.5 text-gray-500 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-emerald-600 peer-focus:text-sm">
                Message
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:bg-emerald-500 transition focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {statusMessage && (
            <p className="mt-4 text-center text-sm text-gray-700">
              {statusMessage}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ContactUs;
