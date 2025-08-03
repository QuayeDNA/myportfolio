import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi';

const DevelopmentZone = (): JSX.Element => {
  const projects = [
    {
      title: 'CareHive Counseling App',
      description: 'Full-stack counseling platform with real-time chat and video sessions',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      status: 'Live',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'MoveMate Logistics Platform',
      description: 'Angular-based logistics solution with route optimization',
      tech: ['Angular', 'TypeScript', 'Spring Boot', 'PostgreSQL'],
      status: 'In Development',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Mobile Data eCommerce App',
      description: 'React Native eCommerce platform with payment integration',
      tech: ['React Native', 'Expo', 'Stripe', 'Firebase'],
      status: 'Live',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Digital Business Card with AI',
      description: 'AI-powered networking tool with smart contact management',
      tech: ['React', 'OpenAI API', 'Node.js', 'MongoDB'],
      status: 'Live',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const skills = [
    { category: 'Frontend', items: ['Angular', 'React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'Java', 'Spring Boot'] },
    { category: 'Tools', items: ['Git', 'Docker', 'AWS', 'Postman', 'VS Code'] }
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <motion.div
        className="pt-20 md:pt-6 p-6 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Development Zone</h1>
        <p className="text-slate-300">Code Editor & Project Showcase</p>
      </motion.div>

      <div className="flex-1 px-6 pb-6 overflow-y-auto custom-scrollbar">
        {/* Skills Section */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <FiCode className="text-green-400" />
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {skills.map((skillGroup, index) => (
              <motion.div
                key={skillGroup.category}
                className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-600 p-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
              >
                <h3 className="text-lg font-semibold text-white mb-3">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-slate-700/50 rounded-full text-sm text-slate-300 border border-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Projects Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <FiGithub className="text-green-400" />
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-600 p-6 hover:border-slate-500 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${project.color} text-white`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-slate-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-slate-700/30 rounded text-xs text-slate-300 border border-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200">
                    <FiGithub size={16} />
                    View Code
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-lg text-white transition-all duration-200">
                    <FiExternalLink size={16} />
                    Live Demo
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Code Editor Demo */}
        <motion.div
          className="mt-8 bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-600 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-slate-400 text-sm">portfolio.tsx</span>
          </div>
          <div className="font-mono text-sm">
            <div className="text-slate-400 mb-2">// Interactive code editor demo</div>
            <div className="text-blue-400">const</div>
            <div className="text-yellow-400 ml-4">portfolio</div>
            <div className="text-slate-300 ml-4">= {`{`}</div>
            <div className="text-green-400 ml-8">name:</div>
            <div className="text-orange-400 ml-12">'David Quaye'</div>
            <div className="text-green-400 ml-8">skills:</div>
            <div className="text-orange-400 ml-12">['Frontend', 'Design', 'Game Dev']</div>
            <div className="text-slate-300 ml-4">{`}`}</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DevelopmentZone; 