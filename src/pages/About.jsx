import AuroraBackground from '../components/ui/aurora-background';

const About = () => {
  // Experience data
  const experience = [
    {
      title: "Full Stack Developer",
      company: "Xelent Solution",
      period: "December 2024 - Present",
      location: "Pakistan",
      responsibilities: [
        "Leading automation and full-stack development for internal and client-facing applications",
        "Developed end-to-end automation workflows integrating OpenAI, Vapi, and Google APIs using n8n",
        "Designed scalable APIs and backend systems using Laravel and Node.js, ensuring cloud efficiency on AWS and GKE",
        "Collaborated with teams to deploy CI/CD pipelines and optimize automation processes"
      ],
      technologies: ["n8n", "OpenAI API", "Laravel", "Node.js", "AWS", "Google Cloud", "Vapi"]
    },
    {
      title: "Backend Developer",
      company: "Robo Coding IT Solutions",
      period: "January 2024 - June 2024",
      location: "Remote",
      responsibilities: [
        "Developed backend for Medcare app using Node.js, including real-time chat using Socket.io and RESTful API management",
        "Contributed to database optimization with MongoDB and implemented containerized microservices using Docker",
        "Collaborated in agile teams to enhance reliability and scalability of production systems"
      ],
      technologies: ["Node.js", "Socket.io", "MongoDB", "Docker", "RESTful APIs", "Express.js"]
    }
  ];

  // Technologies organized by category
  const technologies = {
    "Automation & AI Tools": [
      { name: "n8n", level: "Expert", icon: "🔧" },
      { name: "OpenAI API", level: "Advanced", icon: "🤖" },
      { name: "Vapi", level: "Advanced", icon: "🎙️" },
      { name: "Supabase", level: "Advanced", icon: "🗄️" },
      { name: "ElevenLabs", level: "Intermediate", icon: "🗣️" },
      { name: "ChatGPT", level: "Advanced", icon: "💬" }
    ],
    "Backend Development": [
      { name: "Node.js", level: "Expert", icon: "🟢" },
      { name: "Laravel (PHP)", level: "Advanced", icon: "🎭" },
      { name: "Express.js", level: "Expert", icon: "🚂" },
      { name: "Socket.io", level: "Advanced", icon: "⚡" }
    ],
    "Frontend Development": [
      { name: "Vue.js", level: "Intermediate", icon: "💚" },
      { name: "HTML/CSS", level: "Advanced", icon: "🎨" },
      { name: "JavaScript", level: "Expert", icon: "📜" },
      { name: "REST APIs", level: "Expert", icon: "🌐" }
    ],
    "Databases": [
      { name: "MongoDB", level: "Advanced", icon: "🍃" },
      { name: "MySQL", level: "Intermediate", icon: "🐬" }
    ],
    "DevOps & Cloud": [
      { name: "Docker", level: "Advanced", icon: "🐳" },
      { name: "Jenkins", level: "Intermediate", icon: "🔧" },
      { name: "Kubernetes (EKS, GKE)", level: "Intermediate", icon: "☸️" },
      { name: "AWS EC2", level: "Advanced", icon: "☁️" },
      { name: "Git", level: "Expert", icon: "📚" },
      { name: "GitHub", level: "Expert", icon: "🐙" }
    ]
  };

  // Education data
  const education = [
    {
      degree: "Bachelor in Computer Science",
      institution: "University of Central Punjab",
      period: "October 2020 - July 2024"
    },
    {
      degree: "FSC (Pre Engineering)",
      institution: "Punjab Group of Colleges",
      period: "September 2017 - July 2019"
    }
  ];

  // Featured Projects
  const projects = [
    {
      title: "Lead Generation Automation",
      technologies: ["n8n", "Google Maps", "CRM Integration"],
      description: "Built an intelligent workflow to scrape and process business leads from Google Maps using n8n. Automated data enrichment, validation, and CRM routing, significantly improving outreach efficiency."
    },
    {
      title: "AI Voice Receptionist",
      technologies: ["Vapi", "n8n", "Google Calendar", "OpenAI"],
      description: "Created an AI-powered voice receptionist integrated with Vapi and Google Calendar for automated appointment booking and client interactions through voice commands."
    },
    {
      title: "RAG Chatbot System",
      technologies: ["Supabase", "n8n", "OpenAI", "Vector Database"],
      description: "Developed a Retrieval-Augmented Generation chatbot with n8n orchestrating AI calls to OpenAI and Supabase. Enabled intelligent, context-aware answers using dynamic knowledge bases."
    }
  ];

  const getSkillLevelColor = (level) => {
    switch (level) {
      case 'Expert': return 'bg-purple-600 text-purple-100';
      case 'Advanced': return 'bg-blue-600 text-blue-100';
      case 'Intermediate': return 'bg-green-600 text-green-100';
      case 'Basic': return 'bg-yellow-600 text-yellow-100';
      default: return 'bg-gray-600 text-gray-100';
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Aurora Background */}
      <div className="fixed inset-0 overflow-hidden -z-10">
        <AuroraBackground className="min-h-screen w-full">
          <div></div>
        </AuroraBackground>
      </div>

      {/* About Content */}
      <div className="relative z-10 min-h-screen py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-2xl">
              About Me
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto drop-shadow-lg">
              Passionate automation specialist with expertise in creating intelligent workflows that transform business processes and drive efficiency.
            </p>
          </div>

          {/* Experience Section */}
          <section className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-100 mb-4">Professional Experience</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                My journey in automation and process optimization across different roles and industries
              </p>
            </div>

            <div className="space-y-8">
              {experience.map((job, index) => (
                <div key={index} className="bg-gray-800/80 backdrop-blur rounded-xl p-8 border border-gray-700 hover:border-purple-600/50 transition-all">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div className="mb-2 md:mb-0">
                      <h3 className="text-2xl font-semibold text-gray-100">{job.title}</h3>
                      <p className="text-purple-400 text-lg font-medium">{job.company}</p>
                    </div>
                    <div className="text-right md:text-left">
                      <p className="text-gray-300 font-medium">{job.period}</p>
                      <p className="text-gray-400">{job.location}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-200 mb-3">Key Responsibilities:</h4>
                    <ul className="space-y-2">
                      {job.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <svg className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                          </svg>
                          <span className="text-gray-300">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-200 mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {job.technologies.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-purple-600/20 text-purple-300 border border-purple-500/30 rounded-full text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technologies Section */}
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-100 mb-4">Technical Expertise</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Comprehensive skill set across automation platforms, programming languages, and modern technologies
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Object.entries(technologies).map(([category, techs]) => (
                <div key={category} className="bg-gray-800/80 backdrop-blur rounded-xl p-6 border border-gray-700">
                  <h3 className="text-xl font-semibold text-gray-100 mb-6">{category}</h3>
                  <div className="space-y-3">
                    {techs.map((tech, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{tech.icon}</span>
                          <span className="text-gray-200 font-medium">{tech.name}</span>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSkillLevelColor(tech.level)}`}>
                          {tech.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education Section */}
          <section className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-100 mb-4">Education</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Academic foundation in Computer Science and Engineering
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {education.map((edu, index) => (
                <div key={index} className="bg-gray-800/80 backdrop-blur rounded-xl p-8 border border-gray-700 hover:border-purple-600/50 transition-all">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-100 mb-2">{edu.degree}</h3>
                      <p className="text-purple-400 font-medium mb-1">{edu.institution}</p>
                      <p className="text-gray-400">{edu.period}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Projects Section */}
          <section className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-100 mb-4">Featured Projects</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Hands-on automation projects showcasing technical skills and problem-solving abilities
              </p>
            </div>

            <div className="space-y-6">
              {projects.map((project, index) => (
                <div key={index} className="bg-gray-800/80 backdrop-blur rounded-xl p-8 border border-gray-700 hover:border-purple-600/50 transition-all">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-100 mb-3">{project.title}</h3>
                      <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span key={idx} className="px-3 py-1 bg-purple-600/20 text-purple-300 border border-purple-500/30 rounded-full text-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Philosophy Section */}
          <section className="mt-20 bg-gradient-to-r from-purple-600 to-indigo-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">My Automation Philosophy</h2>
            <div className="max-w-3xl mx-auto space-y-4 text-lg opacity-90">
              <p>
                I believe that automation should be <strong>intelligent, scalable, and human-centered</strong>.
                The best workflows don't just replace manual tasks—they enhance human capabilities and create new possibilities.
              </p>
              <p>
                Every automation I build focuses on <strong>reliability, maintainability, and measurable business impact</strong>.
                I'm passionate about transforming complex processes into elegant, efficient solutions that teams love to use.
              </p>
              <p className="mt-6 font-semibold text-xl">
                Let's build something amazing together!
              </p>
            </div>
            <div className="mt-8">
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-white text-purple-700 rounded-lg hover:bg-gray-100 transition-colors font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
              >
                Get In Touch
                <svg className="w-6 h-6 ml-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                </svg>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;