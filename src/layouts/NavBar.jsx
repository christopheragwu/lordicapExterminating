import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const headerRef = useRef(null);
  const menuBtnRef = useRef(null);
  const [headerH, setHeaderH] = useState(0);

  useEffect(() => setMounted(true), []);

  // track mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767.98px)");
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // measure header height
  useEffect(() => {
    const measure = () => setHeaderH(headerRef.current?.offsetHeight || 0);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // lock body scroll for mobile
  useEffect(() => {
    const prev = document.body.style.overflow;
    if (isMobile && open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = prev || "";
    }
    return () => {
      document.body.style.overflow = prev || "";
    };
  }, [isMobile, open]);

  // ESC closes menus
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        if (menuBtnRef.current) menuBtnRef.current.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "Services", to: "/services" },
    { name: "About", to: "/about" },
    { name: "Contact", to: "/contact" },
  ];

  // icons
  const IconMenu = (p) => (
    <svg width="28" height="28" viewBox="0 0 24 24" {...p}>
      <path
        d="M3 6h18M3 12h18M3 18h18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );

  const IconClose = (p) => (
    <svg width="28" height="28" viewBox="0 0 24 24" {...p}>
      <path
        d="M6 6l12 12M18 6l-12 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );

  const IconPhone = (p) => (
    <svg width="18" height="18" viewBox="0 0 24 24" {...p}>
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

  const NavTextLink = ({ to, children }) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-3 py-2 text-[15px] font-medium ${
          isActive ? "text-emerald-700 font-semibold" : "text-slate-700"
        } hover:text-emerald-800`
      }
    >
      {children}
    </NavLink>
  );

  const closeMobile = () => setOpen(false);

  // fullscreen blur overlay
  const BlurOverlay = () =>
    mounted
      ? createPortal(
          <div
            onClick={closeMobile}
            aria-hidden
            className="fixed inset-0 md:hidden"
            style={{
              zIndex: 40,
              opacity: open ? 1 : 0,
              pointerEvents: open ? "auto" : "none",
              backgroundColor: open ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0)",
              backdropFilter: open ? "blur(16px) saturate(120%)" : "none",
              WebkitBackdropFilter: open ? "blur(16px) saturate(120%)" : "none",
              transition: "opacity 250ms ease, background-color 250ms ease",
            }}
          />,
          document.body
        )
      : null;

  const mainBarBg = "bg-white shadow-sm";

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div className="hidden sm:block bg-slate-950 text-slate-300 text-[11px] sm:text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-8 sm:h-9 flex items-center justify-between">
          <span className="truncate">
            Trusted Pest Control • Eco-Friendly • Serving New York & Surrounding
            Areas
          </span>
          {/* <span>Mon-Sat: 8:00-18:00</span> */}
        </div>
      </div>

      {/* Main bar */}
      <div className={`${mainBarBg} transition-all`}>
        <nav
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          aria-label="Primary"
        >
          <div className="relative flex h-14 sm:h-16 items-center justify-between">
            {/* Mobile brand */}
            <NavLink
              to="/"
              className="md:hidden whitespace-nowrap text-lg font-extrabold tracking-tight text-emerald-800"
            >
              Lordicap{" "}
              <span className="text-slate-700 font-semibold">
                Exterminating
              </span>
            </NavLink>

            {/* Desktop left */}
            <div className="flex-1 hidden sm:flex items-center gap-3">
              <NavLink
                to="/quote"
                className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                Get My Quote
              </NavLink>
              <a
                href="tel:8556947200"
                className="inline-flex items-center gap-2 text-[15px] font-medium text-slate-700 hover:text-emerald-800"
              >
                <IconPhone className="text-emerald-700" /> 855-694-7200
              </a>
            </div>

            {/* Desktop brand centered */}
            <NavLink
              to="/"
              className="hidden md:block absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-2xl font-extrabold tracking-tight text-emerald-800"
            >
              Lordicap{" "}
              <span className="text-slate-700 font-semibold">
                Exterminating
              </span>
            </NavLink>

            {/* Right cluster */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((l) => (
                <NavTextLink key={l.name} to={l.to}>
                  {l.name}
                </NavTextLink>
              ))}
            </div>

            {/* Mobile hamburger */}
            <button
              ref={menuBtnRef}
              className="md:hidden ml-3 inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-haspopup="true"
              onClick={() => setOpen((s) => !s)}
            >
              {open ? <IconClose /> : <IconMenu />}
              <span className="sr-only">Toggle menu</span>
            </button>
          </div>
        </nav>

        {/* Fullscreen blur, mobile only */}
        {open && <BlurOverlay />}

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          className="fixed left-0 right-0 md:hidden"
          style={{
            zIndex: 80,
            top: headerH,
            transform: open ? "translateY(0)" : "translateY(-8px)",
            opacity: open ? 1 : 0,
            pointerEvents: open ? "auto" : "none",
            transition: "transform 200ms ease, opacity 200ms ease",
          }}
        >
          <div className="mx-auto max-w-7xl px-4 pt-2 pb-4">
            <div className="rounded-xl bg-white ring-1 ring-slate-200 shadow-md p-2">
              <div className="grid gap-2">
                {navLinks.map((l) => (
                  <NavLink
                    key={l.name}
                    to={l.to}
                    onClick={closeMobile}
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-3 text-base font-medium ${
                        isActive
                          ? "text-emerald-700 font-semibold"
                          : "text-slate-700"
                      } hover:bg-slate-100`
                    }
                  >
                    {l.name}
                  </NavLink>
                ))}
                <NavLink
                  to="/quote"
                  onClick={closeMobile}
                  className="mt-2 block w-full rounded-lg bg-emerald-700 px-3 py-3 text-center text-base font-semibold text-white shadow-sm hover:bg-emerald-800"
                >
                  Get My Quote
                </NavLink>
                <a
                  href="tel:8556947200"
                  className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-3 text-base font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <IconPhone className="text-emerald-700" /> 855-694-7200
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
