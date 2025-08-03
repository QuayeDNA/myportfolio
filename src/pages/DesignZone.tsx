import { motion } from 'framer-motion';
import { FiImage, FiLayers, FiEye, FiDownload } from 'react-icons/fi';
import { FaPalette } from 'react-icons/fa';

const DesignZone = (): JSX.Element => {
  const designProjects = [
    {
      title: 'CareHive Brand Identity',
      description: 'Complete brand identity design including logo, color palette, and UI components',
      category: 'Branding',
      tools: ['Figma', 'Illustrator', 'Photoshop'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'MoveMate UI/UX Design',
      description: 'Comprehensive UI/UX design for logistics platform with mobile-first approach',
      category: 'UI/UX',
      tools: ['Figma', 'Prototyping', 'User Research'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'eCommerce App Design',
      description: 'Modern eCommerce interface design with seamless user experience',
      category: 'Mobile Design',
      tools: ['Figma', 'Adobe XD', 'Sketch'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Portfolio Website Design',
      description: 'Creative portfolio design showcasing interactive elements and animations',
      category: 'Web Design',
      tools: ['Figma', 'After Effects', 'Principle'],
      color: 'from-orange-500 to-red-500'
    }
  ];

  const designTools = [
    { name: 'Figma', icon: '🎨', description: 'UI/UX Design & Prototyping' },
    { name: 'Photoshop', icon: '🖼️', description: 'Image Editing & Manipulation' },
    { name: 'Illustrator', icon: '✏️', description: 'Vector Graphics & Logo Design' },
    { name: 'After Effects', icon: '🎬', description: 'Motion Graphics & Animation' }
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
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Design Zone</h1>
        <p className="text-slate-300">Creative Studio & Visual Gallery</p>
      </motion.div>

      <div className="flex-1 px-6 pb-6 overflow-y-auto custom-scrollbar">
        {/* Color Palette Picker */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <FaPalette className="text-purple-400" />
            Interactive Color Palette
          </h2>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-600 p-6">
            <p className="text-slate-300 mb-4">Click on colors to change the site theme:</p>
            <div className="grid grid-cols-5 gap-4">
              {[
                { name: 'Space Blue', color: 'bg-blue-500', hover: 'hover:bg-blue-600' },
                { name: 'Electric Purple', color: 'bg-purple-500', hover: 'hover:bg-purple-600' },
                { name: 'Neon Green', color: 'bg-green-500', hover: 'hover:bg-green-600' },
                { name: 'Sunset Orange', color: 'bg-orange-500', hover: 'hover:bg-orange-600' },
                { name: 'Crimson Red', color: 'bg-red-500', hover: 'hover:bg-red-600' }
              ].map((palette, index) => (
                <motion.button
                  key={palette.name}
                  className={`w-16 h-16 rounded-lg ${palette.color} ${palette.hover} transition-all duration-200 shadow-lg`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Design Tools */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <FiLayers className="text-purple-400" />
            Design Tools & Skills
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {designTools.map((tool, index) => (
              <motion.div
                key={tool.name}
                className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-600 p-4 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl mb-2">{tool.icon}</div>
                <h3 className="text-white font-semibold mb-1">{tool.name}</h3>
                <p className="text-slate-400 text-sm">{tool.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Design Projects */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <FiImage className="text-purple-400" />
            Design Portfolio
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {designProjects.map((project, index) => (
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
                    {project.category}
                  </span>
                </div>
                <p className="text-slate-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2 py-1 bg-slate-700/30 rounded text-xs text-slate-300 border border-slate-600"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200">
                    <FiEye size={16} />
                    View Design
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg text-white transition-all duration-200">
                    <FiDownload size={16} />
                    Download
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Interactive Canvas Demo */}
        <motion.div
          className="mt-8 bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-600 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <h3 className="text-xl font-bold text-white mb-4">Interactive Design Canvas</h3>
          <div className="bg-slate-800 rounded-lg p-4 h-32 flex items-center justify-center border-2 border-dashed border-slate-600">
            <div className="text-center text-slate-400">
              <FiImage size={48} className="mx-auto mb-2" />
              <p>Canvas-based drawing demo coming soon...</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DesignZone; 