"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Awards", href: "#awards" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-navy-700/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <a href="#hero" className="text-white font-semibold text-lg tracking-tight">
          Viviana <span className="text-gold-400">R.</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white/80 hover:text-gold-400 text-sm font-medium transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/Viviana_Rodriguez_Resume.pdf"
            download
            className="ml-2 inline-flex items-center gap-1.5 bg-gold-400 hover:bg-gold-500 text-navy-700 font-semibold text-sm px-4 py-2 rounded-lg transition-colors"
          >
            Download CV
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-navy-700/98 backdrop-blur-sm border-t border-white/10 px-4 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-gold-400 py-1.5 text-sm font-medium transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/Viviana_Rodriguez_Resume.pdf"
            download
            className="mt-2 inline-flex justify-center bg-gold-400 hover:bg-gold-500 text-navy-700 font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors"
          >
            Download CV
          </a>
        </div>
      )}
    </header>
  );
}
