export function About() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          About <span className="text-cyan-400">Me</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              As a Computer Engineer with a passion for web development and IoT systems, 
              I bridge the gap between hardware and software to create innovative solutions.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              My experience spans from building responsive web applications to developing 
              IoT-enabled systems with real-time data processing. I'm particularly interested 
              in AI integration and how it can enhance user experiences.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing 
              to open-source projects, or working on personal IoT experiments.
            </p>
          </div>
          
          <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700">
            <h3 className="text-xl font-semibold text-white mb-6">Quick Facts</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="text-cyan-400 mr-3">📍</span>
                <span className="text-gray-300">Cainta, Rizal, Philippines</span>
              </div>
              <div className="flex items-center">
                <span className="text-cyan-400 mr-3">🎓</span>
                <span className="text-gray-300">BS Computer Engineering</span>
              </div>
              <div className="flex items-center">
                <span className="text-cyan-400 mr-3">💼</span>
                <span className="text-gray-300">Healthcare Advocate & Web Developer</span>
              </div>
              <div className="flex items-center">
                <span className="text-cyan-400 mr-3">🚀</span>
                <span className="text-gray-300">IoT & AI Enthusiast</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
