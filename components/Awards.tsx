const awards = [
  {
    title: "Young Leaders of the Americas Initiative Fellowship",
    org: "U.S. Department of State",
    location: "Washington DC, USA",
    year: "2022",
    highlight: true,
  },
  {
    title: "Global Startup Labs Fellowship",
    org: "Massachusetts Institute of Technology (MIT)",
    location: "Lima, Peru",
    year: "2018",
    highlight: true,
  },
  {
    title: "Latin America Social Innovator Fellowship — 1st Cohort",
    org: "ChangemakersXchange",
    location: "Online, Germany",
    year: "2021",
    highlight: false,
  },
  {
    title: "Acceleration Collective Program",
    org: "SAP",
    location: "Online, USA",
    year: "2021",
    highlight: false,
  },
  {
    title: "Top 30 Best Campus Director in the World",
    org: "Hult Prize Foundation",
    location: "New York, USA",
    year: "2019",
    highlight: false,
  },
  {
    title: "Winner of Scientific Research Projects UNJBG",
    org: "Concytec — National Council of Science & Technology",
    location: "Tacna, Peru",
    year: "2018",
    highlight: false,
  },
  {
    title: "Women in Mining Mentorship Program",
    org: "WIM Peru",
    location: "Lima, Peru",
    year: "2018",
    highlight: false,
  },
  {
    title: "Science Clubs CdC011 Fellowship",
    org: "National University of Engineering",
    location: "Lima, Peru",
    year: "2018",
    highlight: false,
  },
  {
    title: "Product Development and Management Association Fellowship",
    org: "PDMA",
    location: "Online, USA",
    year: "2016",
    highlight: false,
  },
];

export default function Awards() {
  return (
    <section id="awards" className="py-24 bg-navy-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-gold-400 text-sm font-semibold tracking-widest uppercase">Recognition</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">Awards &amp; Fellowships</h2>
        </div>

        {/* Highlighted */}
        <div className="grid sm:grid-cols-2 gap-5 mb-5">
          {awards.filter((a) => a.highlight).map((a) => (
            <div
              key={a.title}
              className="p-6 rounded-xl bg-white/10 border border-gold-400/40 hover:bg-white/15 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full bg-gold-400/20 text-gold-300 border border-gold-400/30">
                  ★ Featured
                </span>
                <span className="text-gold-400 text-sm font-semibold">{a.year}</span>
              </div>
              <h3 className="text-white font-semibold text-base leading-snug mb-1">{a.title}</h3>
              <p className="text-gold-400/80 text-sm font-medium">{a.org}</p>
              <p className="text-white/40 text-xs mt-1">{a.location}</p>
            </div>
          ))}
        </div>

        {/* Rest */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {awards.filter((a) => !a.highlight).map((a) => (
            <div
              key={a.title}
              className="p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-gold-400/20 transition-all duration-200"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-white/40 text-xs">{a.year}</span>
              </div>
              <h3 className="text-white font-medium text-sm leading-snug mb-1">{a.title}</h3>
              <p className="text-gold-400/70 text-xs">{a.org}</p>
              <p className="text-white/30 text-xs mt-0.5">{a.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
