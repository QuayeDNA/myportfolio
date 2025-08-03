import { motion } from 'framer-motion';
import { FiPlay, FiCode, FiZap, FiAward } from 'react-icons/fi';
import { FaGamepad } from 'react-icons/fa';

const GameDevZone = (): JSX.Element => {
  const gameProjects = [
    {
      title: 'Falling Object Game (Quetzalint)',
      description: 'Interactive falling object game built with Quetzalint engine',
      platform: 'Mobile',
      tech: ['Quetzalint', 'Kotlin', 'Android'],
      status: 'Live',
      color: 'from-blue-500 to-cyan-500',
      playable: true
    },
    {
      title: 'React Native Game Prototype',
      description: 'Cross-platform mobile game built with React Native and Expo',
      platform: 'Mobile',
      tech: ['React Native', 'Expo', 'JavaScript'],
      status: 'In Development',
      color: 'from-green-500 to-emerald-500',
      playable: false
    },
    {
      title: 'Web-based Puzzle Game',
      description: 'Browser-based puzzle game with interactive mechanics',
      platform: 'Web',
      tech: ['React', 'Canvas API', 'TypeScript'],
      status: 'Live',
      color: 'from-purple-500 to-pink-500',
      playable: true
    },
    {
      title: '3D Character Demo',
      description: '3D character model with interactive controls and animations',
      platform: 'Web',
      tech: ['Three.js', 'React', 'WebGL'],
      status: 'In Development',
      color: 'from-orange-500 to-red-500',
      playable: false
    }
  ];

  const gameSkills = [
    { category: 'Game Engines', items: ['Quetzalint', 'Unity', 'Unreal Engine'] },
    { category: 'Programming', items: ['Kotlin', 'JavaScript', 'TypeScript', 'C#'] },
    { category: 'Platforms', items: ['Android', 'iOS', 'Web', 'Cross-platform'] }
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
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Game Development Zone</h1>
        <p className="text-slate-300">Interactive Games & 3D Demos</p>
      </motion.div>

      <div className="flex-1 px-6 pb-6 overflow-y-auto custom-scrollbar">
        {/* Game Engine Interface */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <FaGamepad className="text-orange-400" />
            Game Engine Interface
          </h2>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-600 p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="bg-slate-700/30 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-2">Scene Hierarchy</h3>
                <div className="text-slate-300 text-sm space-y-1">
                  <div>📁 Main Camera</div>
                  <div>📁 Player</div>
                  <div>📁 Environment</div>
                  <div>📁 UI Elements</div>
                </div>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-2">Inspector</h3>
                <div className="text-slate-300 text-sm space-y-1">
                  <div>Transform: (0, 0, 0)</div>
                  <div>Rotation: (0, 0, 0)</div>
                  <div>Scale: (1, 1, 1)</div>
                </div>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-2">Console</h3>
                <div className="text-slate-300 text-sm space-y-1">
                  <div className="text-green-400">✓ Game initialized</div>
                  <div className="text-blue-400">ℹ Loading assets...</div>
                  <div className="text-yellow-400">⚠ Performance warning</div>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg text-white transition-all duration-200">
                <FiPlay size={16} />
                Play
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200">
                <FiCode size={16} />
                Build
              </button>
            </div>
          </div>
        </motion.div>

        {/* Game Development Skills */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <FiZap className="text-orange-400" />
            Game Development Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {gameSkills.map((skillGroup, index) => (
              <motion.div
                key={skillGroup.category}
                className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-600 p-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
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

        {/* Game Projects */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <FiAward className="text-orange-400" />
            Game Projects
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {gameProjects.map((project, index) => (
              <motion.div
                key={project.title}
                className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-600 p-6 hover:border-slate-500 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${project.color} text-white`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-slate-300 mb-2">{project.description}</p>
                <p className="text-slate-400 text-sm mb-4">Platform: {project.platform}</p>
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
                  {project.playable ? (
                    <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-lg text-white transition-all duration-200">
                      <FiPlay size={16} />
                      Play Demo
                    </button>
                  ) : (
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200">
                      <FiCode size={16} />
                      View Code
                    </button>
                  )}
                  <button className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200">
                    <FiAward size={16} />
                    Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Interactive Game Demo */}
        <motion.div
          className="mt-8 bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-600 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <h3 className="text-xl font-bold text-white mb-4">Interactive Game Demo</h3>
          <div className="bg-slate-800 rounded-lg p-4 h-48 flex items-center justify-center border-2 border-dashed border-slate-600">
            <div className="text-center text-slate-400">
              <FaGamepad size={48} className="mx-auto mb-2" />
              <p>Embedded game demo coming soon...</p>
              <p className="text-sm mt-2">Click to interact with the game</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default GameDevZone; 