export function Education() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          <span className="text-cyan-400">Education</span>
        </h2>
        
        <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
          <div className="flex items-start">
            <div className="text-4xl mr-6">🎓</div>
            <div className="flex-1">
              <h3 className="text-2xl font-semibold text-white mb-2">
                Bachelor of Science in Computer Engineering
              </h3>
              <h4 className="text-cyan-400 font-medium mb-2">
                Bicol University – Polangui Campus
              </h4>
              <p className="text-gray-400 mb-4">2020–2024</p>
              
              <div className="mb-6">
                <h5 className="text-lg font-semibold text-white mb-3">Relevant Coursework</h5>
                <div className="grid md:grid-cols-2 gap-2">
                  {[
                    "Web Systems Development",
                    "Object-Oriented Programming",
                    "Database Management Systems",
                    "Embedded Systems Design",
                    "Computer Networks",
                    "Software Engineering",
                    "Digital Signal Processing",
                    "Microprocessor Systems"
                  ].map((course, index) => (
                    <div key={index} className="flex items-center">
                      <span className="text-cyan-400 mr-2">•</span>
                      <span className="text-gray-300">{course}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-slate-700/30 p-4 rounded-lg">
                <p className="text-gray-300 text-sm">
                  <strong className="text-cyan-400">Focus Areas:</strong> Web Development, 
                  IoT Systems, Embedded Programming, and Database Design
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
