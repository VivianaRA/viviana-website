import { Globe, Users, TrendingUp, Zap } from "lucide-react";

const pillars = [
  {
    icon: Globe,
    title: "Global Reach",
    desc: "Led programs across North America, Latin America, Europe and Asia-Pacific with international organizations.",
  },
  {
    icon: Users,
    title: "Stakeholder Management",
    desc: "Built and managed communities of VCs, government partners, NGOs, corporations and universities at scale.",
  },
  {
    icon: TrendingUp,
    title: "Program Execution",
    desc: "Delivered initiatives end-to-end — from OKRs and roadmaps to training logistics and NPS tracking (9.5 avg).",
  },
  {
    icon: Zap,
    title: "Innovation Catalyst",
    desc: "Co-founded SpinOut, designed pre-incubation programs, and taught innovation methodologies to 600+ students.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: narrative */}
          <div>
            <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">About Me</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-700 mt-3 mb-6 leading-tight">
              Where operational precision meets ecosystem thinking
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                With over 8 years driving growth across innovation ecosystems, startups, NGOs, and global
                organizations, I specialize in building high-value relationships and translating complex
                stakeholder needs into measurable outcomes — from commercial strategy to program delivery.
              </p>
              <p>
                My background spans co-founding a university innovation network across 30+ Peruvian
                universities, leading technical assistance programs for Swisscontact across 4 cities, and
                managing customer success teams in ed-tech. I hold fellowships from the{" "}
                <strong className="text-navy-700">U.S. Department of State</strong>,{" "}
                <strong className="text-navy-700">MIT</strong>, and{" "}
                <strong className="text-navy-700">SAP</strong>.
              </p>
              <p>
                I thrive at the intersection of strategy and execution — whether that means closing B2B
                partnerships, designing scalable onboarding systems, coordinating cross-functional teams, or
                managing multi-country stakeholder relationships under tight timelines.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Account Management", "Program Management", "Stakeholder Relations", "B2B Partnerships", "OKR Planning", "Customer Success"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium px-3 py-1.5 rounded-full bg-navy-700/5 text-navy-700 border border-navy-700/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-5 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md hover:border-gold-400/30 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-navy-700 flex items-center justify-center mb-4 group-hover:bg-gold-400 transition-colors">
                  <Icon size={18} className="text-gold-400 group-hover:text-navy-700 transition-colors" />
                </div>
                <h3 className="font-semibold text-navy-700 mb-1.5">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
