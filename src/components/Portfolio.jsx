import aknovusImage from '../assets/aknovus.png';

const Portfolio = () => {
  const projects = [
    {
      title: 'AK Novus Website',
      description: 'A modern, responsive website showcasing web development services with clean design and smooth user experience.',
      technologies: ['React', 'Node.js', 'PostgreSQL'],
      link: 'https://www.aknovus.com/',
      image: aknovusImage,
      isImageUrl: true,
    },
    {
      title: 'E-commerce Platform',
      description: 'Full-featured online shopping platform with secure payment processing and inventory management.',
      technologies: ['React', 'Express', 'MongoDB'],
      link: '#',
      image: '🛒',
      isPlaceholder: true,
    },
    {
      title: 'Data Acquisition Dashboard',
      description: 'Internal dashboard for data collection and visualization built during tenure at Acquire Crowd.',
      technologies: ['JavaScript', 'REST API', 'Database'],
      link: '#',
      image: '📊',
      isPlaceholder: true,
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Portfolio
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Recent projects showcasing my skills and experience
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:border-primary-500 dark:hover:border-accent-500 transition-all duration-200"
            >
              {/* Project Image Placeholder */}
              <div className="h-48 bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-6xl overflow-hidden">
                {project.isImageUrl ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  project.image
                )}
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary-50 dark:bg-primary-900 text-primary-600 dark:text-primary-300 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View Project Link or Coming Soon */}
                {project.isPlaceholder ? (
                  <span className="inline-flex items-center px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-sm rounded-lg font-medium">
                    Coming Soon
                  </span>
                ) : (
                  <a
                    href={project.link}
                    target={project.link.startsWith('http') ? '_blank' : '_self'}
                    rel={project.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center text-primary-500 dark:text-accent-500 hover:text-primary-600 dark:hover:text-accent-400 font-medium transition-colors duration-200"
                  >
                    View Project
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
