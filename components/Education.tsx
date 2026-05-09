const education = [
  {
    degree: "Entrepreneurship & Leadership Development",
    school: "Arizona State University",
    location: "Online",
    period: "2022",
  },
  {
    degree: "International Business Management",
    school: "Neumann Business School",
    location: "Tacna, Peru",
    period: "2019 – 2021",
  },
  {
    degree: "Chemical Engineering — Top 5 of Class",
    school: "Jorge Basadre Grohmann National University",
    location: "Tacna, Peru",
    period: "2013 – 2017",
  },
  {
    degree: "Front-end Development & User Experience",
    school: "Laboratoria",
    location: "Arequipa, Peru",
    period: "2016",
  },
];

const certifications = [
  { name: "Stakeholder Management", issuer: "Kurios", year: "2024" },
  { name: "Comunicación e Influencia", issuer: "Laboratoria+", year: "2023" },
  { name: "Private Equity and Venture Capital", issuer: "SDA Bocconi", year: "2023" },
  { name: "Investment Readiness", issuer: "efino", year: "2023" },
  { name: "Applied Data for Business", issuer: "Colectivo 23", year: "2021" },
  { name: "Growth Hacking", issuer: "Colectivo 23", year: "2021" },
  { name: "Data Storytelling", issuer: "Colectivo 23", year: "2021" },
  { name: "Design Thinking", issuer: "Instituto Europeo de Postgrado — EIP", year: "2020" },
  { name: "Scrum Foundations", issuer: "Certiprof International", year: "2020" },
  { name: "Lean Incubator Management", issuer: "Doer", year: "2020" },
  { name: "Agenda 2030 Trainer", issuer: "PNUD Peru", year: "2017" },
];

export default function Education() {
  return (
    <section id="education" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">Background</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-700 mt-3">Education &amp; Certifications</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Education */}
          <div>
            <h3 className="text-lg font-semibold text-navy-700 mb-5 pb-3 border-b border-gray-100">
              Academic Background
            </h3>
            <div className="space-y-5">
              {education.map((e) => (
                <div key={e.degree} className="flex gap-4">
                  <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-navy-700 flex items-center justify-center text-gold-400 font-bold text-xs">
                    {e.period.slice(-4)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-700 text-sm leading-snug">{e.degree}</h4>
                    <p className="text-gray-500 text-sm">{e.school}</p>
                    <p className="text-gray-400 text-xs mt-0.5">
                      {e.location} · {e.period}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-lg font-semibold text-navy-700 mb-5 pb-3 border-b border-gray-100">
              Certifications
            </h3>
            <div className="space-y-2.5">
              {certifications.map((c) => (
                <div
                  key={c.name}
                  className="flex items-center justify-between gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gold-400" />
                    <div className="min-w-0">
                      <span className="text-sm font-medium text-navy-700 truncate block">{c.name}</span>
                      <span className="text-xs text-gray-400">{c.issuer}</span>
                    </div>
                  </div>
                  <span className="flex-shrink-0 text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                    {c.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
