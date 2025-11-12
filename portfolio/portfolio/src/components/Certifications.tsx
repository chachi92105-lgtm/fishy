export function Certifications() {
  const certifications = [
    {
      title: "Django Fullstack 101 & Virtual/Augmented Reality",
      issuer: "ICpEP",
      date: "May 2021",
      icon: "🐍"
    },
    {
      title: "Ubiquiti UISP Specialist",
      issuer: "Bicol University",
      date: "Jun 2023",
      icon: "📡"
    },
    {
      title: "CIS Critical Security Controls",
      issuer: "DICT",
      date: "Sep 2023",
      icon: "🔒"
    },
    {
      title: "Azure Machine Learning",
      issuer: "Styava",
      date: "Oct 2023",
      icon: "☁️"
    },
    {
      title: "Responsive Web Design",
      issuer: "FreeCodeCamp",
      date: "May 2024",
      icon: "💻"
    }
  ];

  return (
    <div className="py-20 px-4 bg-slate-800/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          <span className="text-cyan-400">Certifications</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:transform hover:scale-105"
            >
              <div className="text-center">
                <div className="text-4xl mb-4">{cert.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{cert.title}</h3>
                <p className="text-cyan-400 font-medium mb-1">{cert.issuer}</p>
                <p className="text-gray-400 text-sm">{cert.date}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-400">
            Continuously learning and expanding my skill set through professional development
          </p>
        </div>
      </div>
    </div>
  );
}
