import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
  const projects = [
    {
      title: "Stock Price Prediction Dashboard",
      description: "Developed a user-interactive dashboard to predict stock prices using LSTM neural networks. Enabled users to input custom stock tickers for personalized forecasting and integrated real-time data visualization for trend and growth analysis.",
      tech: ["Streamlit", "Python", "LSTM", "yfinance", "Matplotlib"],
      icon: "📊",
      color: "from-blue-500 to-cyan-500",
      status: "Completed",
      features: [
        "Interactive user interface with custom stock ticker input",
        "LSTM neural network for price prediction",
        "Real-time data fetching using yfinance API",
        "Dynamic visualization with Matplotlib",
        "Trend analysis and growth forecasting"
      ],
      demoLink: null,
      codeLink: "#"
    },
    {
      title: "AI Chatbot for Stock Market Assistance",
      description: "Built an AI-powered chatbot that provides intelligent stock market insights and updates. Used LLMs to generate context-aware responses, enhancing user experience and designed to support investment decision-making.",
      tech: ["Llama Model", "NLP", "LangChain", "Python"],
      icon: "🤖",
      color: "from-purple-500 to-pink-500",
      status: "Completed",
      features: [
        "Context-aware conversational AI using Llama model",
        "Natural language processing for market queries",
        "LangChain integration for enhanced responses",
        "Investment decision support system",
        "Real-time market data interpretation"
      ],
      demoLink: null,
      codeLink: "#"
    },
    {
      title: "AI-Powered Career Guide App",
      description: "Created a web app to assist students in exploring career paths based on interests and skills. Integrated GPT-based agents for personalized career recommendations and built interactive chat experiences with user authentication.",
      tech: ["Next.js", "TypeScript", "LangChain", "NeonDB", "Clerk", "OpenAI API"],
      icon: "🎓",
      color: "from-green-500 to-teal-500",
      status: "Completed",
      features: [
        "Personalized career path recommendations",
        "GPT-based intelligent agents",
        "Interactive chat interface",
        "User authentication with Clerk",
        "Database storage with NeonDB",
        "Responsive design for student-friendly navigation"
      ],
      demoLink: null,
      codeLink: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Here are some of my recent projects that showcase my technical skills in AI, machine learning, and full-stack development
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>

          {/* Project Stats */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">3+</div>
                <div className="text-gray-600">Completed Projects</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">10+</div>
                <div className="text-gray-600">Technologies Used</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">2+</div>
                <div className="text-gray-600">AI/ML Projects</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">100%</div>
                <div className="text-gray-600">Passion Driven</div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Interested in My Work?</h3>
              <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
                I'm always excited to discuss new projects, innovative ideas, or opportunities to contribute 
                to meaningful technology solutions. Let's connect and explore how we can work together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#contact"
                  className="bg-white text-purple-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                >
                  Get In Touch
                </a>
                <a
                  href="mailto:wanjaperpetual916@gmail.com?subject=Project%20Collaboration"
                  className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300"
                >
                  Email Me
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
