export function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      icon: "🎨",
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind", "Bootstrap"]
    },
    {
      title: "Backend",
      icon: "⚙️",
      skills: ["Django", "REST APIs", "Node.js"]
    },
    {
      title: "AI/ML",
      icon: "🤖",
      skills: ["PyTorch", "Roboflow", "YOLOv8", "Computer Vision"]
    },
    {
      title: "IoT",
      icon: "📡",
      skills: ["Arduino C++", "Embedded Systems", "Sensor Integration"]
    },
    {
      title: "Database & Cloud",
      icon: "☁️",
      skills: ["MySQL", "Firebase", "MongoDB", "Azure ML"]
    },
    {
      title: "Soft Skills",
      icon: "🤝",
      skills: ["Communication", "Team Leadership", "Time Management", "Problem Solving"]
    }
  ];

  return (
    <div className="py-20 px-4 bg-slate-800/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Skills & <span className="text-cyan-400">Technologies</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-3">{category.icon}</span>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-slate-700/50 text-gray-300 text-sm rounded-lg border border-slate-600 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
