import { useState, useEffect, useRef } from 'react';
import { cn } from '../../design-system/utils/classNames';
import { Terminal, Code, Palette, Gamepad2, Menu, X, Command, HelpCircle, Info } from 'lucide-react';
import AngledBorder from '../../design-system/components/AngledBorder';
import { zoneColors } from '../../design-system/tokens/colors';

// Type declarations for DOM elements
interface HeaderProps {
  className?: string;
}

const Header = ({ className }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showCommandPrompt, setShowCommandPrompt] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Handle scroll effect with throttling
  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(event.target as Node)
      ) {
        closeMobileMenu();
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      // Prevent body scroll when menu is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Handle smooth scrolling to sections
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    closeMobileMenu();
    
    if (href.startsWith('#')) {
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const headerHeight = 64; // 16 * 4px (h-16)
        const targetPosition = targetElement.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <>
      {/* Header Container */}
      <header 
        className={cn(
          // Fixed positioning with proper z-index
          'fixed top-0 left-0 right-0',
          'z-[200]', // Higher z-index to stay above mobile menu backdrop
          'h-16 flex items-center justify-between px-4 sm:px-6',
          // Enhanced glassmorphism with scroll effect
          'backdrop-blur-xl',
          isScrolled 
            ? 'bg-slate-900/95 border-b border-cyan-400/30 shadow-lg shadow-cyan-500/10' 
            : 'bg-slate-900/80 border-b border-cyan-400/20',
          'transition-all duration-500 ease-out',
          // Cyberpunk effects
          'relative overflow-hidden',
          className
        )}
      >
        {/* Enhanced Holographic Scanning Line */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent animate-pulse" />
        
        {/* Enhanced Holographic Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5 opacity-50" />
        
        {/* Left Section - Logo/Brand with enhanced animations */}
        <div className="flex items-center space-x-3 relative z-10">
          <div className="flex items-center space-x-2">
            {/* Enhanced Terminal Icon with improved hover effects */}
            <div className="relative group">
              <div className="w-10 h-10 rounded-lg border border-cyan-400/50 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center relative overflow-hidden transition-all duration-300 group-hover:scale-110 group-hover:border-cyan-400/70">
                {/* Icon background glow */}
                <div className="absolute inset-0 bg-cyan-400/10 group-hover:bg-cyan-400/20 transition-colors duration-300" />
                <span className="text-cyan-400 text-sm font-mono font-bold relative z-10 group-hover:text-cyan-300 transition-colors duration-300">&gt;_</span>
                {/* Enhanced scanning effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              </div>
            </div>
            
            {/* Brand Text with enhanced animations */}
            <div className="text-white">
              <h1 className="text-lg font-bold tracking-tight leading-none transition-all duration-300 hover:text-cyan-300">
                David<span className="text-cyan-400 transition-all duration-300 hover:text-cyan-300">.exe</span>
              </h1>
              <div className="text-xs text-cyan-300/70 font-mono -mt-0.5 transition-all duration-300 hover:text-cyan-300/90">Digital Universe</div>
            </div>
          </div>
        </div>

        {/* Center Section - Desktop Navigation with enhanced hover effects */}
        <nav className="hidden md:flex items-center space-x-2 relative z-10">
          <NavButton 
            href="#command" 
            onClick={handleNavClick} 
            zoneColor={zoneColors.command.primary}
            tooltip="Command Center - Main navigation hub"
          >
            <span className="text-green-400">&gt;</span> Command
          </NavButton>
          <NavButton 
            href="#development" 
            onClick={handleNavClick} 
            zoneColor={zoneColors.development.primary}
            tooltip="Development Zone - View coding projects"
          >
            <span className="text-blue-400">&gt;</span> Development
          </NavButton>
          <NavButton 
            href="#design" 
            onClick={handleNavClick} 
            zoneColor={zoneColors.design.primary}
            tooltip="Design Studio - Explore design work"
          >
            <span className="text-purple-400">&gt;</span> Design
          </NavButton>
          <NavButton 
            href="#gamedev" 
            onClick={handleNavClick} 
            zoneColor={zoneColors.gamedev.primary}
            tooltip="Game Development - Play interactive demos"
          >
            <span className="text-orange-400">&gt;</span> GameDev
          </NavButton>
        </nav>

        {/* Right Section - Status Indicators with enhanced animations */}
        <div className="flex items-center space-x-3 relative z-10">
          {/* System Status with enhanced pulse */}
          <div className="hidden sm:flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-lg shadow-green-400/50 transition-all duration-300 hover:scale-125" />
            <span className="text-green-300 text-xs font-mono transition-all duration-300 hover:text-green-200">ONLINE</span>
          </div>
          
          {/* Security Level with enhanced hover */}
          <div className="hidden xs:flex items-center space-x-2">
            <div className="text-xs text-cyan-300/70 font-mono">SEC:</div>
            <div className="px-2 py-1 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 border border-cyan-400/30 rounded text-xs text-cyan-300 font-mono shadow-inner transition-all duration-300 hover:border-cyan-400/50 hover:bg-gradient-to-r hover:from-cyan-400/30 hover:to-purple-500/30">
              GUEST
            </div>
          </div>

          {/* Help Button for Non-Technical Users */}
          <button
            onClick={() => setShowHelp(!showHelp)}
            className={cn(
              'hidden lg:flex items-center space-x-2 px-3 py-1.5',
              'border border-purple-400/30 bg-purple-400/10 rounded-lg',
              'text-purple-400 hover:text-purple-300 text-xs font-mono',
              'hover:bg-purple-400/20 hover:border-purple-400/50',
              'transition-all duration-200 ease-out',
              'focus:outline-none focus:ring-2 focus:ring-purple-400/50',
              showHelp && 'bg-purple-400/20 border-purple-400/50'
            )}
            title="Get help navigating the site"
          >
            <HelpCircle className="w-3 h-3" />
            <span>HELP</span>
          </button>

          {/* Terminal Command Prompt Toggle */}
          <button
            onClick={() => setShowCommandPrompt(!showCommandPrompt)}
            className={cn(
              'hidden lg:flex items-center space-x-2 px-3 py-1.5',
              'border border-cyan-400/30 bg-cyan-400/10 rounded-lg',
              'text-cyan-400 hover:text-cyan-300 text-xs font-mono',
              'hover:bg-cyan-400/20 hover:border-cyan-400/50',
              'transition-all duration-200 ease-out',
              'focus:outline-none focus:ring-2 focus:ring-cyan-400/50',
              showCommandPrompt && 'bg-cyan-400/20 border-cyan-400/50'
            )}
            title="Advanced: Terminal Commands (for tech-savvy users)"
          >
            <Command className="w-3 h-3" />
            <span>TERMINAL</span>
          </button>

          {/* Futuristic Mobile Menu Button */}
            <button 
              ref={menuButtonRef}
              className={cn(
                'md:hidden relative p-2 rounded-lg',
                'border border-cyan-400/30 bg-cyan-400/10',
                'text-cyan-400 hover:text-cyan-300',
                'hover:bg-cyan-400/20 hover:border-cyan-400/50',
                'transition-all duration-200 ease-out',
                'focus:outline-none focus:ring-2 focus:ring-cyan-400/50',
                isMobileMenuOpen && 'bg-cyan-400/20 border-cyan-400/50'
              )}
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 transition-all duration-200 ease-out" />
              ) : (
                <Menu className="w-5 h-5 transition-all duration-200 ease-out" />
              )}
            </button>
        </div>
      </header>

      {/* Help Overlay for Non-Technical Users */}
      {showHelp && (
        <div className="fixed top-20 right-4 z-[190] lg:block hidden">
          <AngledBorder
            variant="cyberpunk"
            cornerSize={8}
            borderWidth={1}
            className="w-80"
          >
            <div className="p-4 bg-slate-900/95 backdrop-blur-xl">
              <div className="flex items-center space-x-2 mb-3">
                <Info className="w-4 h-4 text-purple-400" />
                <span className="text-purple-400 text-sm font-mono">NAVIGATION HELP</span>
              </div>
              <div className="text-cyan-300/70 text-xs font-mono space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="text-green-400">Command</span>
                  <span>→ Main hub & overview</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-blue-400">Development</span>
                  <span>→ Coding projects & skills</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-purple-400">Design</span>
                  <span>→ Visual design work</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-orange-400">GameDev</span>
                  <span>→ Interactive game demos</span>
                </div>
                <div className="pt-2 text-cyan-400/60">
                  💡 Tip: Click any zone to explore that area
                </div>
              </div>
            </div>
          </AngledBorder>
        </div>
      )}

      {/* Terminal Command Prompt Overlay */}
      {showCommandPrompt && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[190] lg:block hidden">
          <AngledBorder
            variant="cyberpunk"
            cornerSize={8}
            borderWidth={1}
            className="w-96"
          >
            <div className="p-4 bg-slate-900/95 backdrop-blur-xl">
              <div className="flex items-center space-x-2 mb-3">
                <Command className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400 text-sm font-mono">ADVANCED TERMINAL</span>
              </div>
              <div className="text-cyan-400 text-xs font-mono mb-2">
                david@universe:~$ <span className="animate-pulse">_</span>
              </div>
              <div className="text-cyan-300/70 text-xs font-mono space-y-1">
                <div className="text-cyan-400/80 mb-2">Available commands:</div>
                <div>• cd command_center</div>
                <div>• cd development_zone</div>
                <div>• cd design_studio</div>
                <div>• cd gamedev_engine</div>
                <div>• help --show-all</div>
                <div>• status --system</div>
                <div className="pt-2 text-cyan-400/60">
                  💡 For beginners: Use the navigation buttons above
                </div>
              </div>
            </div>
          </AngledBorder>
        </div>
      )}

      {/* Terminal-style Mobile Dropdown with AngledBorder */}
       {isMobileMenuOpen && (
         <div className="absolute top-16 right-4 w-16 z-[180] md:hidden">
           <AngledBorder
             variant="cyberpunk"
             cornerSize={10}
             borderWidth={1}
             className="w-full"
           >
             {/* Icon Navigation with Design System Colors */}
             <nav className="flex flex-col gap-2 p-2">
               <MobileNavButton href="#command" onClick={handleNavClick} title="Command Center">
                 <Terminal className="w-6 h-6" style={{ color: zoneColors.command.primary }} />
               </MobileNavButton>
               <MobileNavButton href="#development" onClick={handleNavClick} title="Development Zone">
                 <Code className="w-6 h-6" style={{ color: zoneColors.development.primary }} />
               </MobileNavButton>
               <MobileNavButton href="#design" onClick={handleNavClick} title="Design Studio">
                 <Palette className="w-6 h-6" style={{ color: zoneColors.design.primary }} />
               </MobileNavButton>
               <MobileNavButton href="#gamedev" onClick={handleNavClick} title="GameDev Engine">
                 <Gamepad2 className="w-6 h-6" style={{ color: zoneColors.gamedev.primary }} />
               </MobileNavButton>
             </nav>
           </AngledBorder>
         </div>
       )}
    </>
  );
};

// Enhanced Desktop Navigation Button Component
interface NavButtonProps {
  href: string;
  children: React.ReactNode;
  zoneColor?: string;
  tooltip?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

const NavButton = ({ href, children, zoneColor, tooltip, onClick }: NavButtonProps) => {
  return (
    <div className="relative group">
      <a
        href={href}
        onClick={(e) => onClick?.(e, href)}
        className={cn(
          'relative px-4 py-2 text-sm font-mono',
          'text-cyan-300/80 hover:text-cyan-300',
          'border border-transparent hover:border-cyan-400/30',
          'rounded-lg transition-all duration-300 ease-out',
          'hover:bg-cyan-400/10 hover:shadow-sm hover:shadow-cyan-400/20',
          'focus:outline-none focus:ring-2 focus:ring-cyan-400/50',
          'transform hover:scale-105 active:scale-95',
          'group'
        )}
        style={{
          '--zone-color': zoneColor,
        } as React.CSSProperties}
        title={tooltip}
      >
        <span className="relative z-10">{children}</span>
        {/* Enhanced hover effect with zone color */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out rounded-lg"
          style={{
            background: zoneColor ? `linear-gradient(to right, transparent, ${zoneColor}20, rgba(139, 92, 246, 0.05))` : undefined
          }}
        />
      </a>
      
      {/* Tooltip for better UX */}
      {tooltip && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1.5 bg-slate-800/95 backdrop-blur-sm border border-cyan-400/30 rounded text-xs text-cyan-300 font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
          {tooltip}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-800/95"></div>
        </div>
      )}
    </div>
  );
};

// Simple Mobile Navigation Button Component
interface MobileNavButtonProps {
  href: string;
  children: React.ReactNode;
  title?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

const MobileNavButton = ({ href, children, title, onClick }: MobileNavButtonProps) => {
  return (
    <a
      href={href}
      title={title}
      onClick={(e) => onClick?.(e, href)}
      className={cn(
        'block p-2 text-sm font-mono',
        'text-cyan-300/80 hover:text-cyan-300',
        'hover:bg-cyan-400/10 rounded-md',
        'transition-all duration-200 ease-out',
        'focus:outline-none focus:ring-2 focus:ring-cyan-400/50',
        'flex items-center justify-center',
        'group relative overflow-hidden'
      )}
    >
      <span className="relative z-10">{children}</span>
      {/* Subtle hover glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md" />
    </a>
  );
};

export default Header;