export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: "💻",
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "Python", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "C++", level: 75 },
        { name: "C#", level: 70 },
        { name: "HTML", level: 95 },
        { name: "CSS", level: 90 }
      ]
    },
    {
      title: "Frameworks & Tools",
      icon: "🛠️",
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "Streamlit", level: 85 },
        { name: "Pandas", level: 90 },
        { name: "NumPy", level: 85 },
        { name: "Matplotlib", level: 80 },
        { name: "Bootstrap", level: 85 },
        { name: "Power Apps", level: 75 },
        { name: "Power Automate", level: 70 }
      ]
    },
    {
      title: "Machine Learning & AI",
      icon: "🤖",
      color: "from-green-500 to-teal-500",
      skills: [
        { name: "LSTM Networks", level: 80 },
        { name: "AI Chatbots", level: 85 },
        { name: "Llama Model", level: 75 },
        { name: "NLP", level: 80 },
        { name: "LangChain", level: 75 },
        { name: "OpenAI API", level: 85 }
      ]
    },
    {
      title: "Development & Database",
      icon: "🗄️",
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "Full-stack Development", level: 85 },
        { name: "MySQL", level: 80 },
        { name: "NeonDB", level: 75 },
        { name: "IT Support", level: 90 },
        { name: "Software QA", level: 85 },
        { name: "System Design", level: 75 }
      ]
    }
  ];

  const additionalSkills = [
    "Problem Solving",
    "Critical Thinking", 
    "Team Leadership",
    "Project Management",
    "Customer Service",
    "Technical Documentation",
    "Agile Methodology",
    "Version Control (Git)"
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Skills & Abilities
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              My technical arsenal for building modern applications and AI solutions
            </p>
          </div>

          {/* Technical Skills Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center text-2xl shadow-lg`}>
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-gray-700">{skill.name}</span>
                        <span className="text-sm text-gray-500">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full bg-gradient-to-r ${category.color} transition-all duration-1000 ease-out`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Skills */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold mb-4">Additional Competencies</h3>
              <p className="text-purple-100 text-lg">
                Soft skills and professional abilities that complement my technical expertise
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {additionalSkills.map((skill, index) => (
                <div 
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
                >
                  <span className="font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Summary */}
          <div className="mt-16 text-center">
            <div className="bg-gray-50 rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Technical Expertise</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                With a strong foundation in both traditional software development and cutting-edge AI technologies, 
                I bring a unique blend of skills to every project. My experience spans from full-stack web development 
                to machine learning model implementation, always with a focus on creating practical, impactful solutions.
              </p>
              
              <div className="flex flex-wrap justify-center gap-2">
                <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">5+ Programming Languages</span>
                <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">10+ Frameworks & Tools</span>
                <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">AI/ML Specialist</span>
                <span className="px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">Full-Stack Developer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
