import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';


interface TerminalProps {
  className?: string;
}

interface Command {
  input: string;
  output: string[];
  timestamp: Date;
}

const Terminal: React.FC<TerminalProps> = ({ className = '' }) => {
  const [history, setHistory] = useState<Command[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  // Auto-focus on terminal
  useEffect(() => {
    const handleFocus = () => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    };

    // Focus on mount
    handleFocus();

    // Focus when clicking anywhere on terminal
    if (terminalRef.current) {
      terminalRef.current.addEventListener('click', handleFocus);
    }

    return () => {
      if (terminalRef.current) {
        terminalRef.current.removeEventListener('click', handleFocus);
      }
    };
  }, []);

  // Auto-scroll to bottom when new content is added
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (command: string): string[] => {
    const cmd = command.toLowerCase().trim();
    
    switch (cmd) {
      case 'help':
        return [
          'Available commands:',
          '  help     - Show this help message',
          '  about    - Learn about David Quaye',
          '  skills   - View technical skills',
          '  projects - Browse development projects',
          '  contact  - Get contact information',
          '  clear    - Clear terminal screen',
          '  exit     - Exit terminal',
          '',
          'Type any command to get started!'
        ];
      
      case 'about':
        return [
          'David Quaye - Full-Stack Developer',
          '====================================',
          '',
          'Location: Accra, Ghana',
          'Specialty: Cyberpunk Digital Experiences',
          '',
          'A passionate developer who transforms ideas into',
          'immersive digital universes using cutting-edge',
          'technology and cyberpunk aesthetics.',
          '',
          'Ready to build the future, one line of code at a time.'
        ];
      
      case 'skills':
        return [
          'Technical Skills Matrix:',
          '========================',
          '',
          'Frontend:    React, TypeScript, Angular, Vue.js',
          'Backend:     Node.js, Python, Java, .NET',
          'Mobile:      React Native, Kotlin, Swift',
          'Database:    PostgreSQL, MongoDB, Redis',
          'Cloud:       AWS, Azure, Docker, Kubernetes',
          'Design:      Figma, Adobe Creative Suite',
          'Game Dev:    Unity, Unreal Engine, Three.js',
          '',
          'Status: Always learning, always evolving.'
        ];
      
      case 'projects':
        return [
          'Featured Projects:',
          '==================',
          '',
          '1. CareHive Platform - Healthcare Management System',
          '   Tech: React, Node.js, PostgreSQL',
          '   Status: DEPLOYED | Users: 50K+',
          '',
          '2. MoveMate Logistics - Enterprise Transport Solution',
          '   Tech: Angular, .NET, SQL Server',
          '   Status: ACTIVE | Enterprise Client',
          '',
          '3. Quetzalint Game - Mobile Gaming Experience',
          '   Tech: React Native, Kotlin',
          '   Status: PLAYABLE | Downloads: 1.2K+',
          '',
          'Type "project <name>" for detailed information.'
        ];
      
      case 'contact':
        return [
          'Contact Information:',
          '===================',
          '',
          'Email:    david.quaye@universe.dev',
          'LinkedIn: /in/david-quaye-dev',
          'GitHub:   /QuayeDNA',
          'Location: Accra, Ghana',
          '',
          'Available for: Full-time, Contract, Collaboration',
          '',
          'Ready to discuss your next digital universe project!'
        ];
      
      case 'clear':
        setHistory([]);
        return [];
      
      case 'exit':
        return ['Goodbye! Thanks for visiting David\'s Digital Universe.'];
      
      case '':
        return [];
      
      default:
        return [
          `Command not found: ${command}`,
          'Type "help" to see available commands.'
        ];
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentInput.trim()) return;

    setIsTyping(true);
    
    // Simulate typing delay for cyberpunk feel
    setTimeout(() => {
      const output = executeCommand(currentInput);
      
      const newCommand: Command = {
        input: currentInput,
        output,
        timestamp: new Date()
      };

      setHistory(prev => [...prev, newCommand]);
      setCurrentInput('');
      setIsTyping(false);
    }, 100);
  };

  return (
    <div 
      ref={terminalRef}
      className={`
        bg-black/90 backdrop-blur-sm border border-green-500/30 
        rounded-lg p-4 font-mono text-sm text-green-400 
        h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-green-500/50
        cursor-text transition-all duration-500 ease-out
        hover:border-green-500/50 hover:shadow-lg hover:shadow-green-500/20
        ${className}
      `}
      style={{
        fontFamily: 'JetBrains Mono, Consolas, Monaco, monospace',
        boxShadow: '0 0 20px rgba(34, 197, 94, 0.3)',
        animation: 'scaleIn 0.6s ease-out'
      }}
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-green-500/30">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="text-green-300 text-xs">
          david@universe:~$ terminal_v1.0
        </div>
      </div>

      {/* Welcome Message */}
      {history.length === 0 && (
        <div className="mb-4 text-green-300 animate-pulse">
          <div>Welcome to David Quaye&apos;s Digital Universe</div>
          <div>Type &apos;help&lsquo; to get started</div>
          <div className="mt-2 text-green-500/70">
            ┌─ SYSTEM STATUS ─────────────────┐
          </div>
          <div className="text-green-500/70">│ Status: ONLINE                  │</div>
          <div className="text-green-500/70">│ Security: GUEST ACCESS          │</div>
          <div className="text-green-500/70">│ Ready for exploration...        │</div>
          <div className="text-green-500/70">
            └─────────────────────────────────┘
          </div>
        </div>
      )}

      {/* Command History */}
      {history.map((cmd, index) => (
        <div key={index} className="mb-3">
          {/* Input */}
          <div className="flex items-center text-green-400">
            <span className="text-green-300 mr-2">david@universe:~$</span>
            <span>{cmd.input}</span>
          </div>
          
          {/* Output */}
          {cmd.output.length > 0 && (
            <div className="mt-1 ml-4 text-green-200">
              {cmd.output.map((line, lineIndex) => (
                <div key={lineIndex} className="whitespace-pre-wrap">
                  {line}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Current Input */}
      <form onSubmit={handleSubmit} className="flex items-center">
        <span className="text-green-300 mr-2">david@universe:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
          className="flex-1 bg-transparent outline-none text-green-400 caret-green-400"
          disabled={isTyping}
          autoComplete="off"
          spellCheck="false"
        />
        {isTyping && (
          <span className="text-green-400 animate-pulse ml-2">...</span>
        )}
      </form>

      {/* Cursor */}
      <div className="flex items-center mt-1">
        <span className="text-green-300 mr-2 opacity-0">david@universe:~$</span>
        <div className="w-2 h-4 bg-green-400 animate-pulse"></div>
      </div>
    </div>
  );
};

Terminal.propTypes = {
  className: PropTypes.string
};

export default Terminal;
