import { useState, useRef, useEffect } from "react";
import { CgLayoutGridSmall } from "react-icons/cg";
import { Button } from "../design-system";

const Header = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    //Method to toggle dropdown menu
    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const navigationItems = [
        { name: 'Home', href: '#home', icon: '🏠' },
        { name: 'About', href: '#about', icon: '👨‍💻' },
        { name: 'Portfolio', href: '#portfolio', icon: '💼' },
        { name: 'Skills', href: '#skills', icon: '🛠️' },
        { name: 'Contact', href: '#contact', icon: '📧' },
    ];

  return (
    <header className="bg-neutral-800/70 rounded-lg text-neutral-0 shadow-lg relative backdrop-blur-lg border border-neutral-700/50">
      <div className="flex items-center justify-between mx-auto px-section-md py-component-lg">
        <h1 className="text-2xl font-heading font-bold text-primary-400 hover:text-primary-300 transition-colors">
          David Quaye
        </h1>
        
        <div className="relative" ref={dropdownRef}>
          <Button 
            onClick={toggleDropdown} 
            variant="ghost" 
            className="text-white rounded-md hover:bg-neutral-700/50 focus:outline-none focus:ring-1 focus:ring-primary-400/50 p-2 backdrop-blur-sm transition-all"
          >
            <span className="sr-only">Navigation dropdown icon</span>
            <CgLayoutGridSmall className="h-10 w-10" aria-hidden="true" />
          </Button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-neutral-800/80 backdrop-blur-lg border border-neutral-700/50 rounded-lg shadow-xl animate-fade-in-down z-50">
              <div className="py-component-sm">
                <div className="px-component-md py-component-sm border-b border-neutral-700">
                  <h3 className="text-lg font-heading font-semibold text-gradient-primary">
                    Navigation
                  </h3>
                </div>
                
                <nav className="mt-component-xs">
                  {navigationItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="flex items-center px-component-md py-component-sm text-neutral-300 hover:text-primary-400 hover:bg-neutral-700/30 rounded-md transition-all group"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <span className="text-lg mr-component-sm group-hover:scale-110 transition-transform">
                        {item.icon}
                      </span>
                      <span className="font-body font-medium">
                        {item.name}
                      </span>
                    </a>
                  ))}
                </nav>
                
                <div className="mt-component-md pt-component-sm border-t border-neutral-700">
                  <div className="px-component-md">
                    <button className="btn btn-primary w-full text-sm">
                      Download CV
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header; 