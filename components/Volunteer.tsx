const volunteer = [
  { role: "Innovation Mentor", org: "Innova BCP", location: "Lima, Peru", period: "Oct 2023" },
  { role: "Innovation Local Mentor", org: "NASA International Space Apps Challenge", location: "Online", period: "Oct 2023" },
  { role: "Innovation Facilitator and Judge", org: "Impaqto BID LAB", location: "Quito, Ecuador", period: "Aug 2023" },
  { role: "Research Analyst", org: "PECAP", location: "Lima, Peru", period: "2022" },
  { role: "Mentor — Open Government", org: "Idea Peru, Presidency of the Council of Ministers", location: "Lima, Peru", period: "Aug 2022" },
  { role: "Innovation Mentor and Judge", org: "Inkuba Program Final Contest — U.S. Department of State", location: "Online", period: "Sep 2021" },
  { role: "Regional Ambassador", org: "Kunan", location: "Peru", period: "2020" },
  { role: "Innovation Facilitator", org: "TECHSUYO PeruSV", location: "Lima, Peru", period: "Apr 2019" },
  { role: "Speaker and Agenda Manager", org: "TEDx Characato", location: "Arequipa, Peru", period: "2016 – 2016" },
];

export default function Volunteer() {
  return (
    <section id="volunteer" className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">Community</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-700 mt-3">Volunteer &amp; Community Impact</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">
            Beyond paid roles, I invest time in mentoring, judging, and facilitating programs that develop the next
            generation of entrepreneurs and innovators.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {volunteer.map((v) => (
            <div
              key={v.role + v.org}
              className="bg-white rounded-xl border border-gray-100 p-4 hover:border-gold-400/30 hover:shadow-sm transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-navy-700 leading-snug">{v.role}</h4>
                  <p className="text-xs text-gold-600 font-medium mt-0.5">{v.org}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{v.location}</p>
                </div>
                <span className="flex-shrink-0 text-xs text-gray-400 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full">
                  {v.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
