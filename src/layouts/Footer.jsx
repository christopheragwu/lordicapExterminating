import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", to: "/" },
    { name: "Services", to: "/services" },
    { name: "About Us", to: "/about" },
    { name: "Contact Us", to: "/contact" },
    { name: "Get My Quote", to: "/quote" },
  ];

  const services = [
    { name: "Residential Pest Control", to: "/services" },
    { name: "Commercial Pest Control", to: "/services" },
    { name: "Wildlife Control", to: "/services" },
    { name: "and More", to: "/services" },
    // { name: "Mosquito Reduction", to: "/services" },
  ];

  const areas = [
    "New York",
    "New Jersey and surounding areas",
    // "And Surounding Areas",
    // "Pennsylvania",
    // "Massachusetts",
    // "Connecticut",
  ];

  const SocialIcon = ({ type, className = "" }) => {
    if (type === "facebook")
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path
            fill="currentColor"
            d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.4V12h2.4V9.7c0-2.4 1.4-3.7 3.5-3.7 1 0 2 .18 2 .18v2.2h-1.1c-1.1 0-1.5.7-1.5 1.4V12h2.6l-.42 2.9h-2.2v7A10 10 0 0 0 22 12Z"
          />
        </svg>
      );
    if (type === "instagram")
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path
            fill="currentColor"
            d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 2a3.5 3.5 0 1 0 .001 7.001A3.5 3.5 0 0 0 12 9.5ZM18.5 6A1.5 1.5 0 1 1 17 7.5 1.5 1.5 0 0 1 18.5 6Z"
          />
        </svg>
      );
    if (type === "x")
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path
            fill="currentColor"
            d="M4 3h5.5l3.6 5 4.9-5H21l-6.7 6.9L22 21h-5.5l-4-5.7L7 21H3l7.7-8.1L4 3Zm3.3 2L19 19h-2.3L5 5h2.3Z"
          />
        </svg>
      );
    if (type === "youtube")
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path
            fill="currentColor"
            d="M23 12s0-3-.38-4.41a3.06 3.06 0 0 0-2.16-2.16C18.99 5 12 5 12 5s-6.99 0-8.46.43A3.06 3.06 0 0 0 1.38 7.6C1 9 1 12 1 12s0 3 .38 4.41a3.06 3.06 0 0 0 2.16 2.16C5.01 19 12 19 12 19s6.99 0 8.46-.43a3.06 3.06 0 0 0 2.16-2.16C23 15 23 12 23 12Zm-13 3.2v-6.4L16.5 12 10 15.2Z"
          />
        </svg>
      );
    return null;
  };

  return (
    <footer className="bg-slate-950 text-slate-200">
      {/* Top trust/CTA band */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center gap-3 md:gap-6 justify-between">
          <p className="text-sm md:text-base text-slate-300">
            Safe, family-friendly pest control. If pests return, we do too.
          </p>
          <div className="flex items-center gap-3">
            <Link
              to="/quote"
              className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              Get My Quote
            </Link>
            <a
              href="tel:8556947200"
              className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
            >
              Call 855-694-7200
            </a>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand / promise */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-extrabold tracking-tight text-white">
              Lordicap{" "}
              <span className="text-slate-300 font-semibold">
                Exterminating
              </span>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              We eliminate pests with targeted, low-odor treatments and
              proactive prevention plans—so your home stays comfortable,
              healthy, and pest-free.
            </p>

            {/* Badges row */}
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span className="rounded-full border border-white/10 px-3 py-1">
                Licensed & Insured
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1">
                Same-Day Service
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1">
                100% Satisfaction
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1">
                Eco-Conscious Options
              </span>
            </div>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-4">
              {[
                { type: "facebook", href: "#" },
                { type: "instagram", href: "#" },
                { type: "x", href: "#" },
                { type: "youtube", href: "#" },
              ].map((s) => (
                <a
                  key={s.type}
                  href={s.href}
                  aria-label={s.type}
                  className="p-2 rounded-md bg-white/5 hover:bg-white/10 transition"
                >
                  <SocialIcon
                    type={s.type}
                    className="h-5 w-5 text-slate-300"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((l) => (
                <li key={l.name}>
                  <Link
                    to={l.to}
                    className="text-sm text-slate-400 hover:text-emerald-300"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
              {/* <li>
                <Link
                  to="/reviews"
                  className="text-sm text-slate-400 hover:text-emerald-300"
                >
                  Reviews
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-sm text-slate-400 hover:text-emerald-300"
                >
                  FAQs
                </Link>
              </li> */}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2">
              {services.map((s) => (
                <li key={s.name}>
                  <Link
                    to={s.to}
                    className="text-sm text-slate-400 hover:text-emerald-300"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Areas */}
          <div>
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>
                <a href="tel:8556947200" className="hover:text-emerald-300">
                  855-694-7200
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@lordicap.com"
                  className="hover:text-emerald-300"
                >
                  info@lordicapexterminating.com
                </a>
              </li>
              {/* <li>Mon-Sat: 8:00-18:00</li> */}
              <li>United States</li>
            </ul>

            <h3 className="mt-6 text-sm font-semibold text-white">
              Service Areas
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-slate-400">
              {areas.map((a) => (
                <li key={a} className="hover:text-emerald-300">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6">
            {/* <p className="text-sm text-slate-400 md:col-span-2">
              Get seasonal pest tips and exclusive offers. No spam, ever.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex w-full max-w-md items-center"
            >
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 rounded-l-md bg-white/5 px-3 py-2 text-sm text-slate-200 placeholder-slate-500 outline-none ring-1 ring-white/10 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="rounded-r-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              >
                Subscribe
              </button>
            </form> */}
          </div>
        </div>

        {/* Legal */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} Lordicap Exterminating. All rights reserved.</p>
          {/* <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-slate-300">
              Terms
            </Link>
            <Link to="/license" className="hover:text-slate-300">
              Licenses
            </Link>
          </div> */}
        </div>
      </div>
    </footer>
  );
}
