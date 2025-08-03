import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiUser, FiMapPin, FiCode } from 'react-icons/fi';
import { FaPalette } from 'react-icons/fa';

const CommandCenter = (): JSX.Element => {
  const [currentCommand, setCurrentCommand] = useState('');
  const [outputHistory, setOutputHistory] = useState<Array<{ type: 'text' | 'command' | 'error', content: string }>>([]);

  const commands = {
    'help': 'Available commands: help, about, skills, projects, contact, clear',
    'about': `Hi, I'm David — a frontend developer, designer, and aspiring game creator based in Accra, Ghana.
I build smooth, responsive web apps, design sleek UI/UX, and experiment with playful interactive ideas that blend creativity with code.`,
    'skills': `Technical Skills:
• Frontend: Angular, React, TypeScript, Tailwind CSS, Vite
• Backend: Node.js, Express, MongoDB, Java, Spring Boot
• Design: Figma, Photoshop, Illustrator
• Game Dev: Kotlin, Quetzalint, React Native, Expo`,
    'projects': `Featured Projects:
• CareHive Counseling App - Full-stack counseling platform
• MoveMate Logistics Platform - Angular-based logistics solution
• Mobile Data eCommerce App - React Native eCommerce platform
• Digital Business Card with AI Networking - AI-powered networking tool
• Falling Object Game (Quetzalint) - Interactive game development`,
    'contact': `Get in touch:
• Email: david@example.com
• LinkedIn: linkedin.com/in/davidquaye
• GitHub: github.com/davidquaye
• Location: Accra, Ghana`,
    'clear': 'clear'
  };

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    
    if (trimmedCmd === 'clear') {
      setOutputHistory([]);
      return;
    }

    const output = commands[trimmedCmd as keyof typeof commands] || `Command not found: ${cmd}. Type 'help' for available commands.`;
    setOutputHistory(prev => [...prev, { type: 'command', content: `> ${cmd}` }, { type: 'text', content: output }]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && currentCommand.trim()) {
      handleCommand(currentCommand);
      setCurrentCommand('');
    }
  };

  // Auto-type welcome message
  useEffect(() => {
    const welcomeText = `Welcome to David's Digital Universe
Type 'help' to see available commands or start exploring!`;
    
    let index = 0;
    const typeWriter = () => {
      if (index < welcomeText.length) {
        setOutputHistory(prev => {
          const newHistory = [...prev];
          if (newHistory.length === 0) {
            newHistory.push({ type: 'text', content: welcomeText.slice(0, index + 1) });
          } else {
            newHistory[newHistory.length - 1] = { type: 'text', content: welcomeText.slice(0, index + 1) };
          }
          return newHistory;
        });
        index++;
        setTimeout(typeWriter, 50);
      }
    };
    
    setTimeout(typeWriter, 1000);
  }, []);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <motion.div
        className="pt-20 md:pt-6 p-6 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 font-display">Command Center</h1>
        <p className="text-slate-300 font-sans">Interactive Terminal Interface</p>
      </motion.div>

      {/* Terminal */}
      <motion.div
        className="flex-1 mx-6 mb-6 bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-600 p-6 font-mono text-sm overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* Terminal Header */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-slate-400 text-xs">David&apos;s Terminal</span>
        </div>

        {/* Terminal Content */}
        <div className="h-full overflow-y-auto custom-scrollbar">
          {outputHistory.map((output, index) => (
            <motion.div
              key={index}
              className={`mb-2 ${
                output.type === 'command' ? 'text-cyan-400' : 
                output.type === 'error' ? 'text-red-400' : 'text-slate-300'
              }`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {output.content}
            </motion.div>
          ))}
          
          {/* Command Input */}
          <div className="flex items-center gap-2">
            <span className="text-green-400">$</span>
            <input
              type="text"
              value={currentCommand}
              onChange={(e) => setCurrentCommand(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 bg-transparent text-slate-300 outline-none"
              placeholder="Type a command..."
              autoFocus
            />
            <motion.div
              className="w-2 h-4 bg-slate-400"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        className="px-6 pb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <FiUser />, label: 'About', command: 'about' },
            { icon: <FiCode />, label: 'Skills', command: 'skills' },
            { icon: <FaPalette />, label: 'Projects', command: 'projects' },
            { icon: <FiMapPin />, label: 'Contact', command: 'contact' }
          ].map((action, index) => (
            <motion.button
              key={action.label}
              onClick={() => handleCommand(action.command)}
              className="flex items-center gap-2 p-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg border border-slate-600 text-slate-300 hover:text-white transition-all duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
            >
              {action.icon}
              <span>{action.label}</span>
              <FiArrowRight className="ml-auto" />
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default CommandCenter; 