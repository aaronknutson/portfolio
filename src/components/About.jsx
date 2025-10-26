const About = () => {
  const skills = [
    'JavaScript',
    'React',
    'Node.js',
    'PHP',
    'Laravel',
    'Java',
    'Kotlin',
    'HTML/CSS',
    'Tailwind CSS',
    'Git',
    'RESTful APIs',
    'Database Design',
  ];

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Bio */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Self-Taught Army Veteran Who Loves Coding
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p>
                I'm a passionate full-stack web developer with a unique journey into tech.
                As a self-taught developer and Army veteran, I bring discipline, dedication,
                and a problem-solving mindset to every project.
              </p>
              <p>
                With 2 years of experience at Acquire Crowd, I've built robust front-end
                and back-end projects for data acquisition, constantly expanding my skills
                and knowledge base. I'm committed to continuous growth and staying current
                with the latest web technologies.
              </p>
              <p>
                My approach combines technical expertise with creative solutions, ensuring
                that every project I work on is both functional and user-friendly.
              </p>
            </div>
          </div>

          {/* Right: Skills */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Skills & Technologies
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="px-4 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-center"
                >
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
