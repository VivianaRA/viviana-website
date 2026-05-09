const techTools = [
  "Notion", "Microsoft 365", "Google Workspace", "Salesforce", "HubSpot",
  "Airtable", "Slack", "Trello", "Miro", "ChatGPT", "Claude",
];

const softSkills = [
  "Exceptional Relationship Building",
  "Stakeholder Management",
  "Strategic Partnerships & Negotiations",
  "Public Speaking & Presentations",
  "Cross-functional Leadership",
  "Community Building",
  "Program & Project Execution",
  "Adaptability & Problem Solving",
];

const languages = [
  { lang: "Spanish", level: "Native", pct: 100 },
  { lang: "English", level: "Professional Working Proficiency", pct: 85 },
  { lang: "German", level: "Basic", pct: 25 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-700 mt-3">Skills &amp; Tools</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Tech tools */}
          <div className="md:col-span-1 bg-gray-50 rounded-xl p-6 border border-gray-100">
            <h3 className="font-semibold text-navy-700 mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold-400 inline-block" />
              Tech Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {techTools.map((tool) => (
                <span
                  key={tool}
                  className="text-sm px-3 py-1.5 rounded-full bg-white border border-navy-700/15 text-navy-700 font-medium shadow-sm hover:border-gold-400/50 hover:shadow-md transition-all cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Soft skills */}
          <div className="md:col-span-1 bg-gray-50 rounded-xl p-6 border border-gray-100">
            <h3 className="font-semibold text-navy-700 mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold-400 inline-block" />
              Core Strengths
            </h3>
            <ul className="space-y-2.5">
              {softSkills.map((skill) => (
                <li key={skill} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div className="md:col-span-1 bg-gray-50 rounded-xl p-6 border border-gray-100">
            <h3 className="font-semibold text-navy-700 mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold-400 inline-block" />
              Languages
            </h3>
            <div className="space-y-5">
              {languages.map(({ lang, level, pct }) => (
                <div key={lang}>
                  <div className="flex justify-between items-baseline mb-1.5">
                    <span className="font-medium text-navy-700 text-sm">{lang}</span>
                    <span className="text-xs text-gray-500">{level}</span>
                  </div>
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-navy-700 to-gold-400 rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
