"use client";

import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <a
          className="text-2xl font-black tracking-tighter text-gray-900"
          href="#"
        >
          PixelCraft Studios
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a
            className="text-gray-600 hover:text-primary transition-colors"
            href="#portfolio"
          >
            Portfolio
          </a>
          <a
            className="text-gray-600 hover:text-primary transition-colors"
            href="#services"
          >
            Services
          </a>
          <a
            className="text-gray-600 hover:text-primary transition-colors"
            href="#contact"
          >
            Contact
          </a>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="tel:+919876543210"
            className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-semibold hover:opacity-80 transition-all duration-300 active:scale-95 hidden sm:inline-block"
          >
            Book a Session
          </a>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 bg-gray-800 transition-transform duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 bg-gray-800 transition-opacity duration-300 ${mobileOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 bg-gray-800 transition-transform duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-white/95 backdrop-blur-md ${mobileOpen ? "max-h-64 border-t border-gray-100" : "max-h-0"}`}
      >
        <div className="flex flex-col px-6 py-4 gap-4">
          <a
            className="text-gray-700 hover:text-primary transition-colors font-medium"
            href="#portfolio"
            onClick={() => setMobileOpen(false)}
          >
            Portfolio
          </a>
          <a
            className="text-gray-700 hover:text-primary transition-colors font-medium"
            href="#services"
            onClick={() => setMobileOpen(false)}
          >
            Services
          </a>
          <a
            className="text-gray-700 hover:text-primary transition-colors font-medium"
            href="#contact"
            onClick={() => setMobileOpen(false)}
          >
            Contact
          </a>
          <a
            href="tel:+919876543210"
            className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-semibold text-center hover:opacity-80 transition-all sm:hidden"
          >
            Book a Session
          </a>
        </div>
      </div>
    </nav>
  );
}
