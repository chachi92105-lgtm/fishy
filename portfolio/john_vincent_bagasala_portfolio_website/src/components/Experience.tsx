export function Experience() {
  const experiences = [
    {
      company: "Sagility",
      position: "Remote Healthcare Advocate",
      period: "Feb 2025 – Present",
      location: "Remote",
      responsibilities: [
        "Supported healthcare providers in claim management and insurance workflows",
        "Resolved system issues and maintained data accuracy",
        "Collaborated with clients via Outlook, Teams, and Slack"
      ]
    },
    {
      company: "Freelance | Self-Employed",
      position: "Remote Web Developer",
      period: "Aug 2024 – Present",
      location: "Remote",
      responsibilities: [
        "Built responsive websites using HTML, CSS, JavaScript, and React",
        "Customized WordPress themes and deployed projects via GitHub Pages & Netlify",
        "Delivered high-quality web solutions for various clients"
      ]
    },
    {
      company: "Network Infrastructure Systems Corp. (Netfrasys)",
      position: "Web Development Intern",
      period: "Jul 2023 – Aug 2023",
      location: "On-site",
      responsibilities: [
        "Designed and deployed WordPress sites from Figma mockups",
        "Improved UI/UX consistency by 30% through layout optimization",
        "Collaborated with design team to implement responsive layouts"
      ]
    }
  ];

  return (
    <div className="py-20 px-4 bg-slate-800/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Work <span className="text-cyan-400">Experience</span>
        </h2>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{exp.position}</h3>
                  <h4 className="text-cyan-400 font-medium">{exp.company}</h4>
                </div>
                <div className="text-gray-400 text-sm mt-2 md:mt-0">
                  <div>{exp.period}</div>
                  <div>{exp.location}</div>
                </div>
              </div>
              
              <ul className="space-y-2">
                {exp.responsibilities.map((responsibility, idx) => (
                  <li key={idx} className="text-gray-300 flex items-start">
                    <span className="text-cyan-400 mr-3 mt-1">•</span>
                    {responsibility}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
