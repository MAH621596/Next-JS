"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full px-6 md:px-12 xl:px-25 py-5 flex items-center justify-between gap-2.5 absolute top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out bg-transparent">
      {/* Logo */}
      <Link
        href="/"
        className="xl:hidden text-white font-oswald font-semibold text-xl"
      >
        Marshall Mountain
      </Link>

      {/* Desktop Nav */}
      <nav className="jsx-25ec1f10c9e69a02 hidden xl:flex flex-1 items-center justify-center gap-8.75 min-h-0 min-w-0">
        {[
          ["Home", "/"],
          ["Why MMR", "/why-us"],
          ["Mountain Experience", "/mountain-experience"],
          ["Ceremony Locations", "/ceremony-locations"],
          ["Our Reception", "/reception"],
          ["Our Pricing", "/pricing"],
        ].map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className="transition-colors inline-flex items-center justify-center font-oswald font-semibold text-sm text-white/75 uppercase tracking-[0.84px] leading-6 hover:text-white underlinee decoration-solid text-[#ebebeb]"
          >
            {label}
          </Link>
        ))}
      </nav>

      {/* Desktop CTA */}
      <div className="jsx-25ec1f10c9e69a02 hidden xl:flex items-center rounded-12.5">
        <Link
          href="/contact"
          className="transition-colors inline-flex items-center justify-center bg-[#5e8591] px-3 font-oswald font-semibold text-sm text-white uppercase tracking-[0.84px] leading-6 hover:bg-[#4a6970] px-9 py-3"
        >
          Contact Us
        </Link>
      </div>

      {/* Hamburger */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        className="xl:hidden relative z-50 flex flex-col gap-1.5"
      >
        <span
          className={`block h-0.5 w-6 bg-white transition-all ${
            open ? "rotate-45 translate-y-2" : ""
          }`}
        />
        <span
          className={`block h-0.5 w-6 bg-white transition-all ${
            open ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block h-0.5 w-6 bg-white transition-all ${
            open ? "-rotate-45 -translate-y-2" : ""
          }`}
        />
      </button>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center gap-6 transition-all duration-300 xl:hidden ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {[
          ["Home", "/"],
          ["Why MMR", "/why-us"],
          ["Mountain Experience", "/mountain-experience"],
          ["Ceremony Locations", "/ceremony-locations"],
          ["Reception", "/reception"],
          ["Pricing", "/pricing"],
          ["Contact", "/contact"],
        ].map(([label, href]) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="text-white font-oswald text-xl uppercase tracking-wider hover:text-white/70 transition"
          >
            {label}
          </Link>
        ))}
      </div>
    </header>
  );
}
