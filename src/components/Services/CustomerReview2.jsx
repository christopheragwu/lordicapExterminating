import React, { useRef, useEffect, useState } from "react";
import { FaStar, FaQuoteLeft, FaUserCircle } from "react-icons/fa";
import { motion, useAnimation } from "framer-motion";

const reviews = [
  {
    name: "Sarah M.",
    text: "Amazing service! They came the same day and solved our pest issue quickly. Highly recommend.",
    rating: 5,
  },
  {
    name: "John D.",
    text: "Professional, polite, and effective. Haven’t seen a single pest since treatment.",
    rating: 5,
  },
  {
    name: "Emily R.",
    text: "Eco-friendly treatments that are safe for my pets. Great peace of mind.",
    rating: 4,
  },
  {
    name: "Mike T.",
    text: "Affordable, reliable, and very responsive. Excellent customer service all around.",
    rating: 5,
  },
];

const CustomerReviews2 = () => {
  const containerRef = useRef(null);
  const controls = useAnimation();
  const [width, setWidth] = useState(0);

  // Measure total width of review track
  useEffect(() => {
    if (containerRef.current) {
      setWidth(containerRef.current.scrollWidth / 2); // since we duplicate
    }
  }, []);

  // Infinite loop logic
  useEffect(() => {
    if (width > 0) {
      const animate = async () => {
        while (true) {
          await controls.start({
            x: -width,
            transition: { duration: width / 90, ease: "linear" }, // 🚀 faster speed
          });
          controls.set({ x: 0 }); // snap back instantly
        }
      };
      animate();
    }
  }, [width, controls]);

  return (
    <section
      id="reviews"
      className="relative py-20 mb-20 bg-gradient-to-r from-green-900 to-emerald-700 text-white overflow-hidden"
    >
      {/* Section header */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold">
          What Our Customers Say
        </h2>
        <p className="mt-3 text-gray-200 text-base max-w-xl mx-auto">
          Real experiences from families and businesses we’ve helped stay
          pest-free.
        </p>
      </div>

      {/* Infinite scrolling reviews */}
      <div className="overflow-hidden relative">
        <motion.div
          ref={containerRef}
          className="flex gap-6"
          animate={controls}
        >
          {[...reviews, ...reviews].map((review, i) => (
            <div
              key={i}
              className="flex-none w-80 sm:w-96 bg-white/10 border border-white/20 backdrop-blur-lg rounded-2xl shadow-lg p-6"
            >
              {/* Quote Icon */}
              <FaQuoteLeft className="text-emerald-300 text-2xl mb-4" />

              {/* Review Text */}
              <p className="text-gray-100 text-sm leading-relaxed mb-4">
                {review.text}
              </p>

              {/* Reviewer + stars */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FaUserCircle className="text-gray-200 text-xl" />
                  <span className="text-sm font-medium text-white">
                    {review.name}
                  </span>
                </div>
                <div className="flex text-yellow-400">
                  {Array.from({ length: review.rating }, (_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CustomerReviews2;
