import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaPhone, FaClipboardList } from "react-icons/fa";
import emailjs from "@emailjs/browser";

const pestOptions = {
  "Rodent Pests": [
    "House Mouse",
    "Norway Rat (Brown Rat)",
    "Deer Mouse",
    "Others",
  ],
  "Ant Pests": [
    "Carpenter Ant",
    "Odorous House Ant",
    "Pavement Ant",
    "Pharaoh Ant",
    "Little Black Ant",
    "Others",
  ],
  "Cockroach Pests": [
    "German Cockroach",
    "American Cockroach",
    "Oriental Cockroach",
    "Brown-Banded Cockroach",
    "Others",
  ],
  "Bedbug / Blood-Feeders": ["Bed Bug", "Flea", "Tick", "Mosquito", "Others"],
  "Stinging Insects": [
    "Yellow Jacket",
    "Paper Wasp",
    "Hornet",
    "Honeybee",
    "Carpenter Bee",
    "Others",
  ],
  "Wood Destroyers": [
    "Eastern Subterranean Termite",
    "Powderpost Beetle",
    "Old House Borer",
    "Others",
  ],
  "Seasonal Invaders": [
    "Stink Bug",
    "Box Elder Bug",
    "Asian Lady Beetle",
    "Silverfish",
    "Earwig",
    "Millipede / Centipede",
    "Others",
  ],
  "Spider Pests": [
    "Common House Spider",
    "Black Widow",
    "Brown Recluse",
    "Others",
  ],
  "Invasive Pests": [
    "Spotted Lanternfly",
    "Emerald Ash Borer",
    "Gypsy Moth Caterpillar",
    "Japanese Beetle",
    "Aphid",
    "Bagworm",
    "Others",
  ],
  "Wildlife Pests": [
    "Squirrel",
    "Raccoon",
    "Opossum",
    "Pigeon",
    "Bat",
    "Others",
  ],
  Others: ["Others"],
};

const GetMyQuote = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [category, setCategory] = useState("");
  const [pest, setPest] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_xduutfh", // Your service ID
        "template_p3puvpw", // Your template ID
        formRef.current, // Your form ref
        "cqhkrA5mu9p8RaT5N" // Your public key
      )
      .then(
        () => {
          setStatusMessage("✅ Your request has been sent successfully!");
          setLoading(false);
          formRef.current.reset();
          setCategory("");
          setPest("");
        },
        () => {
          setStatusMessage("❌ Something went wrong. Please try again.");
          setLoading(false);
        }
      );
  };

  return (
    <section id="quote" className="bg-gray-50 text-gray-800">
      <div className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white shadow-xl rounded-3xl p-10 border border-gray-100"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-green-900">
              Get Your Free Quote
            </h2>
            <p className="mt-2 text-gray-600">
              Tell us about your pest issue and we’ll get back to you quickly.
            </p>
          </div>

          <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
            {/* Grid layout for inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-600" />
                <input
                  type="text"
                  name="user_name"
                  required
                  placeholder="Full Name"
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                />
              </div>

              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-600" />
                <input
                  type="email"
                  name="user_email"
                  required
                  placeholder="Email Address"
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                />
              </div>

              <div className="relative md:col-span-2">
                <FaPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-600" />
                <input
                  type="tel"
                  name="user_phone"
                  required
                  placeholder="Phone Number"
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                />
              </div>
            </div>

            <div className="relative">
              <FaClipboardList className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-600" />
              <select
                name="pest_category"
                required
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setPest("");
                }}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
              >
                <option value="">Select Pest Category</option>
                {Object.keys(pestOptions).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {category && (
              <div className="relative">
                <select
                  name="service_type"
                  required
                  value={pest}
                  onChange={(e) => setPest(e.target.value)}
                  className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                >
                  <option value="">Select Specific Pest</option>
                  {pestOptions[category].map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <textarea
                name="message"
                rows="4"
                required
                placeholder="Tell us about your pest issue"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-emerald-600 to-green-700 text-white font-semibold py-4 rounded-xl shadow-md hover:from-emerald-700 hover:to-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Sending..." : "Request Quote"}
            </button>
          </form>

          {statusMessage && (
            <p className="mt-6 text-center text-sm font-medium text-gray-700">
              {statusMessage}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default GetMyQuote;
