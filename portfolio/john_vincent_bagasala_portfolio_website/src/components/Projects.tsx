export function Projects() {
  const projects = [
    {
      title: "IoT-Strike Detecting Arnis Armor for Sparring",
      period: "2023–2024",
      description: "IoT-enabled armor with real-time Firebase data tracking and Flutter web app integration. Improved training efficiency by 50%.",
      technologies: ["Arduino", "Firebase", "Flutter", "IoT", "Real-time Data"],
      achievements: ["50% improvement in training efficiency", "Real-time strike detection", "Web app integration"],
      icon: "🥋"
    },
    {
      title: "Automatic Ethernet Cable Color-Coding using Image Processing",
      period: "2023–2024",
      description: "Trained YOLOv8 model via Roboflow to detect Ethernet cable colors with 92% accuracy. Automated color identification, reducing technician time by 40%.",
      technologies: ["PyTorch", "YOLOv8", "Roboflow", "Computer Vision", "Image Processing"],
      achievements: ["92% detection accuracy", "40% reduction in technician time", "Automated color identification"],
      icon: "🔌"
    }
  ];

  return (
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Featured <span className="text-cyan-400">Projects</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:transform hover:scale-105"
            >
              <div className="flex items-center mb-4">
                <span className="text-4xl mr-4">{project.icon}</span>
                <div>
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="text-gray-400 text-sm">{project.period}</p>
                </div>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-cyan-400 mb-3">Key Achievements</h4>
                <ul className="space-y-1">
                  {project.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-gray-300 text-sm flex items-start">
                      <span className="text-cyan-400 mr-2">✓</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-xs rounded-full border border-cyan-500/30"
                  >
                    {tech}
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
