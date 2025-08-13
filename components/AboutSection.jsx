export default function AboutSection() {
  const highlights = [
    "Problem Solver",
    "AI Enthusiast", 
    "Full-Stack Developer",
    "Data Analytics Expert"
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Content */}
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                A highly motivated and results-driven software developer with a strong interest in 
                <span className="font-semibold text-purple-600"> machine learning and artificial intelligence</span>. 
                Skilled in full-stack development, software quality assurance, and data analytics, with hands-on 
                experience in web development, system design, and IT support.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                Passionate about leveraging technology to develop impactful solutions, I have worked on multiple 
                projects ranging from stock price prediction dashboards to AI-driven applications. 
                <span className="font-semibold text-purple-600"> Seeking opportunities</span> in software 
                development to apply my expertise and further enhance my skills in AI and machine learning.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                When I'm not coding, you'll find me exploring theater, engaging in environmental conservation, 
                creating art, playing sports, or traveling to discover new perspectives and cultures.
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What Drives Me</h3>
              <div className="grid grid-cols-2 gap-4">
                {highlights.map((highlight, index) => (
                  <div 
                    key={index}
                    className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg mb-4 flex items-center justify-center">
                      <span className="text-white font-bold text-lg">{index + 1}</span>
                    </div>
                    <h4 className="font-semibold text-gray-900">{highlight}</h4>
                  </div>
                ))}
              </div>

              {/* Contact Info Preview */}
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 rounded-xl text-white">
                <h4 className="font-semibold mb-2">Let's Connect</h4>
                <p className="text-purple-100 mb-3">Based in Nairobi, Kenya</p>
                <div className="flex flex-col space-y-1 text-sm">
                  <span>📧 wanjaperpetual916@gmail.com</span>
                  <span>📱 0716199985</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
