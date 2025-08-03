import { useState, useEffect, useRef } from "react";
import {
  ChevronRight,
  User,
  Code,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Terminal,
  Palette,
  Gamepad2,
  Rocket,
  Lightbulb,
} from "lucide-react";

const CommandCenter = (): JSX.Element => {
  const [currentCommand, setCurrentCommand] = useState("");
  const [outputHistory, setOutputHistory] = useState<
    Array<{
      type: "text" | "command" | "error" | "success" | "ascii";
      content: string;
    }>
  >([]);
  const [isTyping, setIsTyping] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Check if mobile - improved logic
  useEffect(() => {
    const checkMobile = () => {
      const newIsMobile = window.innerWidth < 768;
      setIsMobile(newIsMobile);

      // If mobile state changes and we've already initialized, re-initialize
      if (hasInitialized && newIsMobile !== isMobile) {
        setHasInitialized(false);
        setOutputHistory([]);
        setTimeout(() => initializeTerminal(newIsMobile), 100);
      }
    };

    // Set initial state
    checkMobile();

    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [hasInitialized, isMobile]);

  const asciiArt = `
   ██████╗ ██╗   ██╗ █████╗ ██╗   ██╗███████╗██████╗ ███╗   ██╗ █████╗ 
  ██╔═══██╗██║   ██║██╔══██╗╚██╗ ██╔╝██╔════╝██╔══██╗████╗  ██║██╔══██╗
  ██║   ██║██║   ██║███████║ ╚████╔╝ █████╗  ██║  ██║██╔██╗ ██║███████║
  ██║▄▄ ██║██║   ██║██╔══██║  ╚██╔╝  ██╔══╝  ██║  ██║██║╚██╗██║██╔══██║
  ╚██████╔╝╚██████╔╝██║  ██║   ██║   ███████╗██████╔╝██║ ╚████║██║  ██║
   ╚══▀▀═╝  ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚══════╝╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝
  `;

  const asciiArtMobile = `
   ██████╗ ██╗   ██╗ █████╗ ██╗   ██╗███████╗
  ██╔═══██╗██║   ██║██╔══██╗╚██╗ ██╔╝██╔════╝
  ██║   ██║██║   ██║███████║ ╚████╔╝ █████╗  
  ██║▄▄ ██║██║   ██║██╔══██║  ╚██╔╝  ██╔══╝  
  ╚██████╔╝╚██████╔╝██║  ██║   ██║   ███████╗
   ╚══▀▀═╝  ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚══════╝
  `;

  const commands = {
    help: `Available Commands:
• about - Learn about David
• skills - View technical skills
• projects - See featured projects
• contact - Get contact information
• clear - Clear terminal
• help - Show this message`,
    about: `👋 Hi, I'm David — a frontend developer, designer, and aspiring game creator based in Accra, Ghana.

I build smooth, responsive web apps, design sleek UI/UX, and experiment with playful interactive ideas that blend creativity with code.

🎯 My Mission: Create digital experiences that are both beautiful and functional.`,
    skills: `💻 Technical Skills:

Frontend Development:
• Angular, React, TypeScript
• Tailwind CSS, Vite
• Responsive Web Design

Backend Development:
• Node.js, Express, MongoDB
• Java, Spring Boot
• RESTful APIs

Design & Creative:
• Figma, Photoshop, Illustrator
• UI/UX Design
• Brand Identity

Game Development:
• Kotlin, Quetzalint
• React Native, Expo
• Interactive Experiences`,
    projects: `🚀 Featured Projects:

1. CareHive Counseling App
   Full-stack counseling platform with real-time features

2. MoveMate Logistics Platform
   Angular-based logistics solution for businesses

3. Mobile Data eCommerce App
   React Native eCommerce platform

4. Digital Business Card with AI Networking
   AI-powered networking tool

5. Falling Object Game (Quetzalint)
   Interactive game development showcase`,
    contact: `📧 Get in touch:

Email: david@example.com
LinkedIn: linkedin.com/in/davidquaye
GitHub: github.com/davidquaye
Location: Accra, Ghana

Feel free to reach out for collaborations!`,
    clear: "clear",
  };

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();

    if (trimmedCmd === "clear") {
      setOutputHistory([]);
      setHasInitialized(false);
      setTimeout(() => initializeTerminal(), 500);
      return;
    }

    const output =
      commands[trimmedCmd as keyof typeof commands] ||
      `❌ Command not found: ${cmd}. Type 'help' for available commands.`;
    setOutputHistory((prev) => [
      ...prev,
      { type: "command", content: `> ${cmd}` },
      { type: "text", content: output },
    ]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && currentCommand.trim()) {
      handleCommand(currentCommand);
      setCurrentCommand("");
    }
  };

  // Auto-scroll to bottom when content changes
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [outputHistory]);

  // Type writer effect for ASCII and welcome message
  const typeWriter = async (
    text: string,
    type: "ascii" | "text" = "text",
    speed: number = 60
  ) => {
    return new Promise<void>((resolve) => {
      let index = 0;
      setIsTyping(true);

      const addChar = () => {
        if (index < text.length) {
          setOutputHistory((prev) => {
            const newHistory = [...prev];
            const lastIndex = newHistory.length - 1;

            if (lastIndex >= 0 && newHistory[lastIndex].type === type) {
              newHistory[lastIndex] = {
                type,
                content: text.slice(0, index + 1),
              };
            } else {
              newHistory.push({ type, content: text.slice(0, index + 1) });
            }
            return newHistory;
          });
          index++;
          setTimeout(addChar, speed);
        } else {
          setIsTyping(false);
          resolve();
        }
      };

      addChar();
    });
  };

  // Initialize terminal with ASCII art and welcome message - now accepts mobile parameter
  const initializeTerminal = async (forceMobile?: boolean) => {
    if (hasInitialized) return;

    setHasInitialized(true);

    // Use forceMobile parameter if provided, otherwise use current state
    const shouldUseMobile = forceMobile ?? isMobile;

    // Type ASCII art first - use mobile version for small screens
    const artToShow = shouldUseMobile ? asciiArtMobile : asciiArt;
    await typeWriter(artToShow, "ascii", 1);

    // Wait a moment
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Type welcome message
    const welcomeText = `Welcome to David's Digital Universe 🌟

Type 'help' to see available commands or use the quick access buttons!`;

    await typeWriter(welcomeText, "text", 5);
  };

  // Initialize on mount - wait a bit longer to ensure mobile detection is accurate
  useEffect(() => {
    if (!hasInitialized) {
      const timer = setTimeout(() => {
        initializeTerminal();
      }, 1200); // Increased delay to ensure mobile detection is complete

      return () => clearTimeout(timer);
    }
  }, [hasInitialized, isMobile]);

  // Focus input when clicking terminal
  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  const quickActions = [
    {
      icon: <User className="w-4 h-4 text-blue-400" />,
      label: "About Me",
      command: "about",
      description: "Learn about David",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Code className="w-4 h-4 text-green-400" />,
      label: "Skills",
      command: "skills",
      description: "Technical expertise",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <Palette className="w-4 h-4 text-purple-400" />,
      label: "Projects",
      command: "projects",
      description: "Featured work",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Mail className="w-4 h-4 text-orange-400" />,
      label: "Contact",
      command: "contact",
      description: "Get in touch",
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Background Effects */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>

      {/* Main Container */}
      <div className="relative z-10 h-screen flex flex-col">
        {/* Header */}
        <div className="flex-shrink-0 p-4 md:p-6 text-center border-b border-slate-700/50">
          <h1 className="text-2xl md:text-4xl font-bold text-white mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Command Center
          </h1>
          <p className="text-slate-300 text-sm md:text-base">
            Interactive Terminal Interface
          </p>
        </div>

        {/* Mobile Layout */}
        {isMobile ? (
          <div className="flex-1 flex flex-col min-h-0">
            {/* Quick Actions - Mobile Top */}
            <div className="flex-shrink-0 p-4 bg-slate-900/30 border-b border-slate-700/50">
              <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-yellow-400" />
                Quick Access
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    onClick={() => handleCommand(action.command)}
                    className="p-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg border border-slate-600 text-left transition-all duration-200 active:scale-95"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`p-1.5 rounded bg-gradient-to-br ${action.color}`}
                      >
                        {action.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-white font-medium text-xs truncate">
                          {action.label}
                        </div>
                        <div className="text-slate-400 text-xs truncate">
                          {action.description}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Terminal - Mobile */}
            <div className="flex-1 flex flex-col min-h-0 px-4">
              <div
                className="flex-1 bg-slate-900/70 backdrop-blur-sm rounded-lg border border-slate-600 font-mono text-sm overflow-hidden cursor-text"
                onClick={handleTerminalClick}
              >
                {/* Terminal Header */}
                <div className="flex items-center justify-between p-3 border-b border-slate-700/50 bg-slate-800/50">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    </div>
                    <Terminal className="w-3 h-3 text-slate-400" />
                    <span className="text-slate-400 text-xs">Terminal</span>
                  </div>
                </div>

                {/* Terminal Content */}
                <div
                  ref={contentRef}
                  className="h-full overflow-y-auto p-3 scrollbar-thin scrollbar-track-slate-800 scrollbar-thumb-slate-600"
                  style={{ maxHeight: "calc(100% - 60px)" }}
                >
                  {outputHistory.map((output, index) => (
                    <div
                      key={index}
                      className={`mb-2 whitespace-pre-wrap break-words ${
                        output.type === "command"
                          ? "text-cyan-400"
                          : output.type === "error"
                          ? "text-red-400"
                          : output.type === "success"
                          ? "text-green-400"
                          : output.type === "ascii"
                          ? "text-cyan-300 text-[10px] leading-[1.1] font-bold overflow-x-auto font-mono"
                          : "text-slate-300"
                      }`}
                    >
                      {output.content}
                    </div>
                  ))}

                  {/* Command Input */}
                  <div className="flex items-center gap-2 sticky bottom-0 bg-slate-900/70 pt-2">
                    <span className="text-green-400 flex-shrink-0">$</span>
                    <input
                      ref={inputRef}
                      type="text"
                      value={currentCommand}
                      onChange={(e) => setCurrentCommand(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="flex-1 bg-transparent text-slate-300 outline-none text-sm"
                      placeholder="Type a command..."
                      disabled={isTyping}
                    />
                    <div
                      className={`w-2 h-4 bg-slate-400 ${
                        isTyping ? "opacity-50" : "animate-pulse"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Desktop Layout */
          <div className="flex-1 p-6 flex gap-6 min-h-0">
            {/* Terminal Section - Desktop */}
            <div className="flex-1 flex flex-col min-h-0">
              <div
                className="flex-1 bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-600 font-mono text-sm overflow-hidden cursor-text"
                onClick={handleTerminalClick}
              >
                {/* Terminal Header */}
                <div className="flex items-center justify-between p-4 border-b border-slate-700/50 bg-slate-800/30">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <Terminal className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-400 text-sm">
                      David's Terminal
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">
                    Type 'help' for commands
                  </div>
                </div>

                {/* Terminal Content */}
                <div
                  ref={contentRef}
                  className="h-full overflow-y-auto p-4 scrollbar-thin scrollbar-track-slate-800 scrollbar-thumb-slate-600"
                  style={{ maxHeight: "calc(100% - 80px)" }}
                >
                  {outputHistory.map((output, index) => (
                    <div
                      key={index}
                      className={`mb-3 whitespace-pre-wrap ${
                        output.type === "command"
                          ? "text-cyan-400 font-medium"
                          : output.type === "error"
                          ? "text-red-400"
                          : output.type === "success"
                          ? "text-green-400"
                          : output.type === "ascii"
                          ? "text-cyan-300 text-[11px] leading-[1.2] font-bold overflow-x-auto font-mono"
                          : "text-slate-300 leading-relaxed"
                      }`}
                    >
                      {output.content}
                    </div>
                  ))}

                  {/* Command Input */}
                  <div className="flex items-center gap-3 sticky bottom-0 bg-slate-900/80 backdrop-blur-sm pt-2">
                    <span className="text-green-400 font-bold">$</span>
                    <input
                      ref={inputRef}
                      type="text"
                      value={currentCommand}
                      onChange={(e) => setCurrentCommand(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="flex-1 bg-transparent text-slate-300 outline-none"
                      placeholder="Type a command..."
                      disabled={isTyping}
                    />
                    <div
                      className={`w-2 h-5 bg-slate-400 ${
                        isTyping ? "opacity-50" : "animate-pulse"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Access Panel - Desktop */}
            <div className="w-80 bg-slate-900/30 backdrop-blur-sm rounded-lg border border-slate-600 p-6 flex flex-col">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-400" />
                  Quick Access
                </h3>
                <p className="text-slate-400 text-sm">
                  Click any button to run a command instantly
                </p>
              </div>

              <div className="space-y-3 flex-1">
                {quickActions.map((action, index) => (
                  <button
                    key={action.label}
                    onClick={() => handleCommand(action.command)}
                    className="w-full p-4 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg border border-slate-600 text-left transition-all duration-200 group transform hover:scale-105"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2.5 rounded-md bg-gradient-to-br ${action.color}`}
                      >
                        {action.icon}
                      </div>
                      <div className="flex-1">
                        <div className="text-white font-medium">
                          {action.label}
                        </div>
                        <div className="text-slate-400 text-sm">
                          {action.description}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                    </div>
                  </button>
                ))}
              </div>

              {/* Contact Links */}
              <div className="mt-6 pt-6 border-t border-slate-600">
                <h4 className="text-sm font-medium text-white mb-3">Connect</h4>
                <div className="space-y-2">
                  {[
                    {
                      icon: <Mail className="w-4 h-4" />,
                      label: "Email",
                      href: "mailto:david@example.com",
                    },
                    {
                      icon: <Linkedin className="w-4 h-4" />,
                      label: "LinkedIn",
                      href: "https://linkedin.com/in/davidquaye",
                    },
                    {
                      icon: <Github className="w-4 h-4" />,
                      label: "GitHub",
                      href: "https://github.com/davidquaye",
                    },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-2 text-slate-400 hover:text-white hover:bg-slate-700/30 rounded transition-all duration-200 transform hover:translate-x-1"
                    >
                      {link.icon}
                      <span className="text-sm">{link.label}</span>
                      <ExternalLink className="w-3 h-3 ml-auto" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Info Bar */}
        <div className="flex-shrink-0 p-4 md:p-6 border-t border-slate-700/50">
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600 p-3 md:p-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-xs md:text-sm">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-4 text-slate-400">
                <span className="flex items-center gap-1 whitespace-nowrap">
                  <Rocket className="w-3 h-3 md:w-4 md:h-4 text-purple-400" />
                  Frontend Developer
                </span>
                <span className="flex items-center gap-1 whitespace-nowrap">
                  <Palette className="w-3 h-3 md:w-4 md:h-4 text-pink-400" />
                  UI/UX Designer
                </span>
                <span className="flex items-center gap-1 whitespace-nowrap">
                  <Gamepad2 className="w-3 h-3 md:w-4 md:h-4 text-orange-400" />
                  Game Developer
                </span>
              </div>
              <div className="text-slate-500 text-center">📍 Accra, Ghana</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandCenter;
