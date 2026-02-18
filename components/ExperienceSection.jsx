export default function ExperienceSection() {
  const experiences = [
    {
      title: "Sales Manager",
      company: "WOODTECH",
      period: "May 2024 – july 2025",
      responsibilities: [
        "Overseeing timber production and furniture distribution to ensure efficient supply chain operations",
        "Managing inventory control, ensuring optimal stock levels for customer demands",
        "Coordinating logistics and deliveries, maintaining smooth transportation processes",
        "Implementing sales strategies to boost revenue and expand market reach",
        "Supervising team operations, fostering productivity and efficiency",
        "Ensuring compliance with industry regulations and environmental standards"
      ],
      color: "from-green-500 to-emerald-600"
    },
    {
      title: "IT Intern",
      company: "Kenya Women and Children",
      period: "Feb 2023 – June 2023",
      responsibilities: [
        "Handled customer complaints calmly and professionally, resolving customer issues in a timely manner",
        "Created reports and documents as requested by the office manager",
        "Learned and followed all store policies and procedures, resulting in fewer mistakes and improved customer service",
        "Assisted customers with locating items and providing product information"
      ],
      color: "from-blue-500 to-cyan-600"
    },
    {
      title: "IT Intern",
      company: "Spotted Anywhere",
      period: "Feb 2021 – June 2021",
      responsibilities: [
        "Handled customer complaints calmly and professionally, resolving customer issues in a timely manner",
        "Created reports and documents as requested by the office manager",
        "Learned and followed all store policies and procedures, resulting in fewer mistakes and improved customer service"
      ],
      color: "from-purple-500 to-indigo-600"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              My professional journey spanning sales management, IT support, and customer service
            </p>
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {/* Timeline line */}
                {index !== experiences.length - 1 && (
                  <div className="absolute left-8 top-20 w-0.5 h-32 bg-gray-200 hidden md:block"></div>
                )}
                
                <div className="flex flex-col md:flex-row gap-8">
                  {/* Timeline dot */}
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${exp.color} flex items-center justify-center shadow-lg`}>
                      <span className="text-white font-bold text-lg">{index + 1}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-grow bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">{exp.title}</h3>
                        <h4 className={`text-xl font-semibold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
                          {exp.company}
                        </h4>
                      </div>
                      <div className="mt-2 lg:mt-0">
                        <span className="inline-block bg-white px-4 py-2 rounded-full text-gray-700 font-medium shadow-sm">
                          {exp.period}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {exp.responsibilities.map((responsibility, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${exp.color} mt-2 flex-shrink-0`}></div>
                          <p className="text-gray-700 leading-relaxed">{responsibility}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
