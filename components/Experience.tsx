"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp, MapPin, Calendar } from "lucide-react";

const jobs = [
  {
    title: "Director of Commercial Strategy and Partnerships",
    company: "Mosaico Laboratorio Social",
    location: "Remote",
    period: "Jan 2024 – Jun 2024",
    tags: ["Commercial Strategy", "Partnerships", "OKRs", "LATAM"],
    bullets: [
      "Designed commercial structures and strategies, ensuring service profitability through pricing models and sourcing of grants, donations, and partnerships.",
      "Led development of annual OKRs and managed bi-monthly reviews to track and enhance squad performance and synergy.",
      "Developed LATAM-focused communication strategy, strengthening Mosaico's brand positioning and visibility.",
      "Built and managed strategic partnerships and client relationships across LATAM, fostering cross-squad collaboration.",
    ],
  },
  {
    title: "Customer Success and Retention Manager",
    company: "Kurios",
    location: "Remote",
    period: "Sep 2023 – Dec 2023",
    tags: ["Customer Success", "NPS", "Account Management", "Onboarding"],
    bullets: [
      "Led a team of 5 to build lasting client relationships by aligning customer needs with business objectives, ensuring high satisfaction (NPS) and course completion rates.",
      "Identified opportunities for account expansion and renewals, increasing customer lifetime value.",
      "Designed and implemented scalable processes for onboarding, training delivery, and process automation.",
      "Refined playbooks to maintain exceptional service quality, driving consistent improvements in key metrics.",
    ],
  },
  {
    title: "Program Officer SwissEP",
    company: "Swisscontact",
    location: "Lima, Peru",
    period: "Oct 2021 – Aug 2023",
    tags: ["Program Management", "Stakeholder Relations", "Venture Capital", "LATAM"],
    bullets: [
      "Led the Entrepreneur in Residence Initiative in Peru for venture capital partners and angel networks with international experts from North America, Latin America and Europe.",
      "Coordinated 10+ technical assistance missions to ecosystem support-organizations in 4 cities in Peru — NPS 9.5 average.",
      "Built and managed high-level relationships with VCs, accelerators, ecosystem partners, experts, media, and government stakeholders.",
      "Wrote articles and news on program impact through the EIR initiative for key stakeholders and partners.",
    ],
  },
  {
    title: "Entrepreneur in Residence",
    company: "Entrepreneurs Roundtable Accelerator",
    location: "New York City, NY",
    period: "Jun 2022 – Jul 2022",
    tags: ["Acceleration", "Operations", "International"],
    bullets: [
      "Supported the program director in operations with the global acceleration program for the Japanese government.",
      "Participated in networking sessions with mentors and founders; met with program managers at Google, SAP, Columbia, IDB, Cornell Innovation Center and diverse embassies.",
    ],
  },
  {
    title: "Startup Evaluator",
    company: "ProInnóvate Perú",
    location: "Remote",
    period: "Jun 2022 – Jul 2022",
    tags: ["Evaluation", "Grants", "Startups"],
    bullets: [
      "Evaluated 30+ applicant startups across Peru looking to receive government grants in 2 categories: Innovative (USD 16K) and Dynamics (USD 38K).",
    ],
  },
  {
    title: "Executive Director and Co-Founder",
    company: "SpinOut",
    location: "Peru",
    period: "Mar 2018 – Apr 2022",
    tags: ["Co-Founder", "Leadership", "Innovation", "Education"],
    bullets: [
      "Managed and developed the overall growth strategy of the community across 30+ universities in Peru.",
      "Designed and implemented LEXUS university pre-incubation program — 10+ early-stage startups entered university incubators.",
      "Taught innovation methodologies (Design Thinking, Lean Startup, BMC, Design Sprint, Storytelling) to 600+ students.",
      "Designed innovation services for corporations in mining, telecom, international cooperation, and non-profit sectors.",
    ],
  },
  {
    title: "Project Manager and Business Development Specialist",
    company: "OnFire",
    location: "Remote",
    period: "Jun 2020 – Oct 2021",
    tags: ["Project Management", "Business Development", "B2B Sales"],
    bullets: [
      "Identified and acquired 4 key new B2B clients, resulting in significant increase in agency revenue.",
      "Led end-to-end sales cycle: outreach, meetings, proposal writing, and closing.",
      "Led successful launch and deployment of major projects, meeting deadlines and exceeding client expectations.",
      "Developed strategic partnerships to expand the service portfolio and increase agency reach.",
    ],
  },
  {
    title: "Research Team Lead",
    company: "Utec Ventures",
    location: "Remote",
    period: "Sep 2020 – Jun 2021",
    tags: ["Research", "VC", "Ecosystems"],
    bullets: [
      "Led a team assisting the program manager for the 9th and 10th acceleration programs.",
      "Co-authored the Ecosystem Guide for female founders in LatAm and the 1st Peruvian startups database.",
      "Scouted and analyzed 700+ venture capital funds, angel investors and startups.",
    ],
  },
  {
    title: "Program Manager and Career Mentor",
    company: "Talently",
    location: "Remote",
    period: "Jul 2020 – Dec 2020",
    tags: ["Program Management", "Community Building", "Mentorship"],
    bullets: [
      "Led the end-to-end redesign of the onboarding process; collaborated with cross-functional teams on community-building experiments.",
      "Designed and executed targeted campaigns to attract and engage recruiters — 25% increase in student hires.",
    ],
  },
  {
    title: "Commercial and Operations Lead",
    company: "Alandina",
    location: "Tacna, Peru",
    period: "Jul 2019 – Mar 2020",
    tags: ["Commercial", "Operations", "E-commerce"],
    bullets: [
      "Managed client relationships, negotiating favorable terms and maintaining strong partnerships for e-commerce growth.",
      "Led the design and execution of the 1st Black Friday e-commerce Festival in Peru with ZofraTacna.",
    ],
  },
];

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="experience" className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">Career</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-700 mt-3">Professional Experience</h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-gold-400 via-gold-400/30 to-transparent hidden sm:block" />

          <div className="space-y-5">
            {jobs.map((job, i) => (
              <div key={i} className="relative sm:pl-14">
                {/* Timeline dot */}
                <div className="hidden sm:flex absolute left-3 top-5 w-5 h-5 rounded-full bg-navy-700 border-2 border-gold-400 items-center justify-center -translate-x-1/2 z-10">
                  <div className="w-2 h-2 rounded-full bg-gold-400" />
                </div>

                <div
                  className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gold-400/30 transition-all duration-200 cursor-pointer overflow-hidden"
                  onClick={() => setExpanded(expanded === i ? null : i)}
                >
                  <div className="p-5 flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-navy-700 text-base leading-snug">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5">
                        <span className="text-gold-600 font-medium text-sm">{job.company}</span>
                        <span className="flex items-center gap-1 text-gray-400 text-xs">
                          <MapPin size={11} /> {job.location}
                        </span>
                        <span className="flex items-center gap-1 text-gray-400 text-xs">
                          <Calendar size={11} /> {job.period}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {job.tags.map((t) => (
                          <span
                            key={t}
                            className="text-xs px-2.5 py-0.5 rounded-full bg-navy-700/5 text-navy-700 border border-navy-700/10"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-gray-300 flex-shrink-0 mt-1">
                      {expanded === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  </div>

                  {expanded === i && (
                    <div className="px-5 pb-5 border-t border-gray-50">
                      <ul className="mt-4 space-y-2">
                        {job.bullets.map((b, j) => (
                          <li key={j} className="flex gap-2.5 text-sm text-gray-600 leading-relaxed">
                            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gold-400 mt-2" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
