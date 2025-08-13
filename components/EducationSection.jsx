export default function EducationSection() {
  const education = [
    {
      degree: "B.S. in Applied Computer Science",
      institution: "United States International University-Africa",
      period: "Expected Sep 2025",
      status: "In Progress",
      description: "Comprehensive program covering advanced computer science concepts, software engineering principles, and emerging technologies in AI and machine learning.",
      color: "from-blue-600 to-purple-600",
      icon: "🎓"
    },
    {
      degree: "Diploma in Software Engineering",
      institution: "Zetech University",
      period: "Sep 2021",
      status: "Completed",
      description: "Foundational program in software development, programming languages, database management, and system design principles.",
      color: "from-green-600 to-blue-600",
      icon: "💻"
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Education
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Academic foundation in computer science and software engineering
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {education.map((edu, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden"
              >
                {/* Background decoration */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${edu.color} opacity-10 rounded-full -translate-y-16 translate-x-16`}></div>
                
                {/* Status badge */}
                <div className="flex justify-between items-start mb-6">
                  <div className="text-4xl">{edu.icon}</div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    edu.status === 'In Progress' 
                      ? 'bg-yellow-100 text-yellow-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {edu.status}
                  </span>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {edu.degree}
                  </h3>
                  
                  <h4 className={`text-lg font-semibold bg-gradient-to-r ${edu.color} bg-clip-text text-transparent mb-3`}>
                    {edu.institution}
                  </h4>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${edu.color}`}></div>
                    <span className="text-gray-600 font-medium">{edu.period}</span>
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed">
                    {edu.description}
                  </p>
                </div>

                {/* Bottom decoration */}
                <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${edu.color}`}></div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Academic Focus</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                My educational journey has provided me with a strong foundation in computer science principles, 
                software engineering practices, and emerging technologies. I'm particularly focused on machine 
                learning, artificial intelligence, and full-stack development.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  "Computer Science",
                  "Software Engineering", 
                  "Machine Learning",
                  "Data Analytics",
                  "System Design",
                  "AI Technologies"
                ].map((subject, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-800 rounded-full text-sm font-medium"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
