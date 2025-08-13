export default function ProjectCard({ project, index }) {
  return (
    <div className="project-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
      {/* Project Header */}
      <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>
      
      {/* Project Icon/Visual */}
      <div className="p-8">
        <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${project.color} flex items-center justify-center text-2xl mb-6 shadow-lg`}>
          {project.icon}
        </div>

        {/* Project Content */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-gray-900 leading-tight">
            {project.title}
          </h3>
          
          <p className="text-gray-700 leading-relaxed">
            {project.description}
          </p>

          {/* Technology Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tech.map((technology, techIndex) => (
              <span
                key={techIndex}
                className={`px-3 py-1 text-sm font-medium rounded-full bg-gradient-to-r ${project.color} text-white shadow-sm`}
              >
                {technology}
              </span>
            ))}
          </div>

          {/* Project Features */}
          {project.features && (
            <div className="space-y-2 pt-4">
              <h4 className="font-semibold text-gray-900">Key Features:</h4>
              <ul className="space-y-1">
                {project.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2 text-sm text-gray-700">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.color} mt-2 flex-shrink-0`}></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-6">
          {project.demoLink && (
            <a
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex-1 bg-gradient-to-r ${project.color} text-white px-4 py-3 rounded-xl font-semibold text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
            >
              View Demo
            </a>
          )}
          
          {project.codeLink && (
            <a
              href={project.codeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 border-2 border-gray-300 text-gray-700 px-4 py-3 rounded-xl font-semibold text-center hover:border-gray-400 hover:bg-gray-50 transition-all duration-300"
            >
              View Code
            </a>
          )}
          
          {!project.demoLink && !project.codeLink && (
            <div className={`flex-1 bg-gradient-to-r ${project.color} text-white px-4 py-3 rounded-xl font-semibold text-center opacity-75 cursor-not-allowed`}>
              Coming Soon
            </div>
          )}
        </div>

        {/* Project Status */}
        {project.status && (
          <div className="flex justify-center pt-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              project.status === 'Completed' 
                ? 'bg-green-100 text-green-800' 
                : project.status === 'In Progress'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-blue-100 text-blue-800'
            }`}>
              {project.status}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
