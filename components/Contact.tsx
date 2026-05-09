import { Mail, Linkedin, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-navy-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <span className="text-gold-400 text-sm font-semibold tracking-widest uppercase">Let&apos;s Connect</span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">Ready to Work Together?</h2>
        <p className="text-white/60 text-lg max-w-xl mx-auto mb-12 leading-relaxed">
          Whether you&apos;re looking for an Account Manager, Program Manager, or Partnership Lead — I&apos;d love to
          explore how I can drive growth for your organization.
        </p>

        <div className="grid sm:grid-cols-3 gap-5 mb-12">
          <a
            href="mailto:vrodrigueza01@gmail.com"
            className="flex flex-col items-center gap-3 p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-gold-400/40 transition-all duration-200 group"
          >
            <div className="w-12 h-12 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center group-hover:bg-gold-400/20 transition-colors">
              <Mail size={20} className="text-gold-400" />
            </div>
            <div>
              <div className="text-white font-medium text-sm">Email</div>
              <div className="text-white/50 text-xs mt-0.5">vrodrigueza01@gmail.com</div>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/vivianara/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-gold-400/40 transition-all duration-200 group"
          >
            <div className="w-12 h-12 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center group-hover:bg-gold-400/20 transition-colors">
              <Linkedin size={20} className="text-gold-400" />
            </div>
            <div>
              <div className="text-white font-medium text-sm">LinkedIn</div>
              <div className="text-white/50 text-xs mt-0.5">Connect professionally</div>
            </div>
          </a>

          <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-white/5 border border-white/10">
            <div className="w-12 h-12 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center">
              <MapPin size={20} className="text-gold-400" />
            </div>
            <div>
              <div className="text-white font-medium text-sm">Location</div>
              <div className="text-white/50 text-xs mt-0.5">Lima, Peru · Open to Remote</div>
            </div>
          </div>
        </div>

        <a
          href="mailto:vrodrigueza01@gmail.com"
          className="inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-700 font-semibold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-gold-400/30 text-base"
        >
          <Mail size={18} />
          Send Me a Message
        </a>
      </div>

      {/* Footer */}
      <div className="mt-16 pt-8 border-t border-white/10 text-center text-white/30 text-xs max-w-6xl mx-auto px-4">
        © {new Date().getFullYear()} Viviana Rodríguez Almanza · Built to connect great work with great opportunities
      </div>
    </section>
  );
}
