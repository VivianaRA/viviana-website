import { Mail, Linkedin, ArrowDown } from "lucide-react";
import Image from "next/image";

const LINKEDIN = "https://www.linkedin.com/in/vivianara/";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-700"
    >
      {/* Background geometric accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-gold-400/5 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-gold-400/8 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom_right,rgba(201,168,76,0.03)_0%,transparent_60%)]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-24 flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Photo */}
        <div className="flex-shrink-0">
          <div className="relative w-44 h-44 md:w-56 md:h-56 rounded-full ring-4 ring-gold-400/60 shadow-2xl overflow-hidden bg-navy-800">
            <Image src="/photo.jpg" alt="Viviana Rodríguez Almanza" fill className="object-cover object-top" priority />
          </div>
        </div>

        {/* Text */}
        <div className="text-center md:text-left">
          <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Innovation Catalyst · LATAM
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-4">
            Viviana <br className="hidden md:block" />
            <span className="text-gold-400">Rodríguez</span> Almanza
          </h1>
          <p className="text-white/70 text-lg sm:text-xl max-w-xl mb-8 leading-relaxed">
            B2B Partnerships &amp; Growth · Driving Growth in Innovation Ecosystems
          </p>

          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <a
              href="mailto:vrodrigueza01@gmail.com"
              className="inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-700 font-semibold px-6 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-gold-400/30"
            >
              <Mail size={16} />
              Get in Touch
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-gold-400 text-white hover:text-gold-400 px-6 py-3 rounded-lg transition-all duration-200"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white px-4 py-3 transition-colors"
            >
              Explore <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-gold-400/50" />
      </div>
    </section>
  );
}
