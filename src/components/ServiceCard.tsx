import React from 'react';
import { Palette, Code, Image, Gamepad2, Star } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  color: string;
  id: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  color,
  id,
}) => {
  // UI/UX Design Card - Figma/Sketch inspired with design tools
  if (id === 'ui-ux-design') {
    return (
      <div className="bg-gradient-to-br from-purple-950 via-purple-900 to-pink-950 rounded-2xl p-6 sm:p-8 border border-purple-400/20 hover:border-purple-400/60 transition-all duration-500 group relative overflow-hidden min-h-[280px] sm:min-h-[320px]">
        {/* Design Tool Elements */}
        <div className="absolute top-4 right-4 flex space-x-2">
          <div className="w-3 h-3 bg-purple-400/60 rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-pink-400/60 rounded-full animate-pulse delay-150"></div>
          <div className="w-3 h-3 bg-blue-400/60 rounded-full animate-pulse delay-300"></div>
        </div>
        
        {/* Wireframe Elements */}
        <div className="absolute top-8 left-4 opacity-20 group-hover:opacity-40 transition-opacity">
          <div className="w-16 h-2 bg-purple-300 rounded mb-1"></div>
          <div className="w-12 h-1 bg-purple-300 rounded mb-1"></div>
          <div className="w-8 h-8 border border-purple-300 rounded"></div>
        </div>
        
        {/* Color Palette */}
        <div className="absolute bottom-4 right-4 flex space-x-1 opacity-30 group-hover:opacity-60 transition-opacity">
          <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
          <div className="w-4 h-4 bg-pink-500 rounded-full"></div>
          <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
          <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
        </div>
        
        {/* Floating Design Elements */}
        <div className="absolute top-1/2 right-8 w-6 h-6 border-2 border-purple-400/30 rounded transform rotate-45 group-hover:rotate-90 transition-transform duration-700"></div>
        <div className="absolute bottom-16 left-8 w-4 h-4 bg-gradient-to-br from-purple-400 to-pink-400 rounded opacity-40 group-hover:scale-125 transition-transform duration-500"></div>
        
        <div className="relative z-10 h-full flex flex-col">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-purple-400 to-pink-500 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg shadow-purple-500/25">
            <Palette size={32} className="text-white" />
          </div>
          <div className="flex-grow">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 group-hover:text-purple-200 transition-colors bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
              {title}
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Frontend Development Card - Code editor with terminal vibes
  if (id === 'frontend-development') {
    return (
      <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-950 rounded-2xl p-6 sm:p-8 border border-cyan-400/20 hover:border-cyan-400/60 transition-all duration-500 group relative overflow-hidden min-h-[280px] sm:min-h-[320px]">
        {/* Terminal Header */}
        <div className="absolute top-4 left-4 right-4 h-8 bg-slate-800/50 rounded-lg flex items-center px-3 opacity-60 group-hover:opacity-80 transition-opacity">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
          </div>
          <div className="ml-4 text-xs text-slate-400 font-mono">index.html</div>
        </div>
        
        {/* Code Lines */}
        <div className="absolute top-16 left-4 font-mono text-xs opacity-30 group-hover:opacity-50 transition-opacity">
          <div className="text-blue-400">const <span className="text-yellow-400">app</span> = () ={'>'} {`{`}</div>
          <div className="ml-4 text-green-400">return <span className="text-cyan-400">&lt;div&gt;</span></div>
          <div className="ml-8 text-purple-400">Hello World!</div>
          <div className="ml-4 text-cyan-400">&lt;/div&gt;</div>
          <div className="text-blue-400">{`}`}</div>
        </div>
        
        {/* Browser Window */}
        <div className="absolute bottom-6 right-6 w-20 h-12 bg-slate-800/40 rounded border border-slate-600/40 opacity-40 group-hover:opacity-70 transition-opacity">
          <div className="h-3 bg-slate-700/60 rounded-t flex items-center px-2">
            <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
          </div>
          <div className="p-1">
            <div className="w-full h-2 bg-gradient-to-r from-blue-500/60 to-cyan-500/60 rounded"></div>
          </div>
        </div>
        
        {/* Floating Code Symbols */}
        <div className="absolute top-1/2 right-4 text-2xl text-cyan-400/20 group-hover:text-cyan-400/40 transition-colors transform group-hover:scale-110 duration-500 font-mono">{`</>`}</div>
        <div className="absolute bottom-20 left-12 text-lg text-blue-400/20 group-hover:text-blue-400/40 transition-colors font-mono">{`{}`}</div>
        
        <div className="relative z-10 h-full flex flex-col pt-12">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 shadow-lg shadow-cyan-500/25">
            <Code size={32} className="text-white" />
          </div>
          <div className="flex-grow">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 group-hover:text-cyan-200 transition-colors bg-gradient-to-r from-cyan-200 to-blue-200 bg-clip-text text-transparent">
              {title}
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Graphic Design Card - Creative studio with design tools
  if (id === 'graphic-design') {
    return (
      <div className="bg-gradient-to-br from-orange-950 via-red-950 to-pink-950 rounded-2xl p-6 sm:p-8 border border-orange-400/20 hover:border-orange-400/60 transition-all duration-500 group relative overflow-hidden min-h-[280px] sm:min-h-[320px]">
        {/* Design Tools */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-40 group-hover:opacity-70 transition-opacity">
          <div className="w-6 h-1 bg-orange-400 rounded group-hover:w-8 transition-all duration-300"></div>
          <div className="w-4 h-1 bg-red-400 rounded group-hover:w-6 transition-all duration-300 delay-75"></div>
          <div className="w-5 h-1 bg-yellow-400 rounded group-hover:w-7 transition-all duration-300 delay-150"></div>
        </div>
        
        {/* Color Swatches */}
        <div className="absolute top-8 left-4 grid grid-cols-3 gap-1 opacity-30 group-hover:opacity-60 transition-opacity">
          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
          <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
        </div>
        
        {/* Bezier Curves */}
        <svg className="absolute bottom-8 right-8 w-16 h-16 opacity-20 group-hover:opacity-40 transition-opacity" viewBox="0 0 64 64">
          <path d="M8 56 C8 56, 24 8, 56 8" stroke="currentColor" strokeWidth="2" fill="none" className="text-orange-400"/>
          <circle cx="8" cy="56" r="2" fill="currentColor" className="text-orange-400"/>
          <circle cx="24" cy="8" r="2" fill="currentColor" className="text-red-400"/>
          <circle cx="56" cy="8" r="2" fill="currentColor" className="text-yellow-400"/>
        </svg>
        
        {/* Geometric Shapes */}
        <div className="absolute top-1/2 right-12 transform -translate-y-1/2">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-400/30 to-red-400/30 rounded-full group-hover:rotate-180 transition-transform duration-700"></div>
        </div>
        <div className="absolute bottom-16 left-16 w-6 h-6 bg-gradient-to-br from-yellow-400/30 to-orange-400/30 transform rotate-45 group-hover:rotate-90 transition-transform duration-500"></div>
        
        {/* Typography Elements */}
        <div className="absolute bottom-4 left-4 text-4xl font-bold text-orange-400/20 group-hover:text-orange-400/40 transition-colors">Aa</div>
        
        <div className="relative z-10 h-full flex flex-col">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg shadow-orange-500/25">
            <Image size={32} className="text-white" />
          </div>
          <div className="flex-grow">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 group-hover:text-orange-200 transition-colors bg-gradient-to-r from-orange-200 to-red-200 bg-clip-text text-transparent">
              {title}
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Game Development Card - Gaming console with controllers
  if (id === 'game-development') {
    return (
      <div className="bg-gradient-to-br from-green-950 via-emerald-950 to-teal-950 rounded-2xl p-6 sm:p-8 border border-green-400/20 hover:border-green-400/60 transition-all duration-500 group relative overflow-hidden min-h-[280px] sm:min-h-[320px]">
        {/* Game Controller */}
        <div className="absolute top-4 right-4 opacity-30 group-hover:opacity-60 transition-opacity">
          <svg className="w-12 h-8 text-green-400" fill="currentColor" viewBox="0 0 24 16">
            <path d="M8 0C5.79 0 4 1.79 4 4v8c0 2.21 1.79 4 4 4h8c2.21 0 4-1.79 4-4V4c0-2.21-1.79-4-4-4H8zm2 3h4v2h-4V3zm-3 3h2v2H7V6zm8 0h2v2h-2V6z"/>
          </svg>
        </div>
        
        {/* Pixel Art Elements */}
        <div className="absolute top-8 left-4 grid grid-cols-4 gap-1 opacity-40 group-hover:opacity-70 transition-opacity">
          <div className="w-2 h-2 bg-green-400"></div>
          <div className="w-2 h-2 bg-emerald-400"></div>
          <div className="w-2 h-2 bg-green-400"></div>
          <div className="w-2 h-2 bg-teal-400"></div>
          <div className="w-2 h-2 bg-emerald-400"></div>
          <div className="w-2 h-2 bg-green-500"></div>
          <div className="w-2 h-2 bg-teal-400"></div>
          <div className="w-2 h-2 bg-green-400"></div>
        </div>
        
        {/* Health/Energy Bar */}
        <div className="absolute bottom-8 right-6 w-16 h-2 bg-slate-800/40 rounded-full overflow-hidden opacity-50 group-hover:opacity-80 transition-opacity">
          <div className="w-3/4 h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-pulse"></div>
        </div>
        
        {/* Score/Level Display */}
        <div className="absolute bottom-12 right-6 font-mono text-xs text-green-400/50 group-hover:text-green-400/80 transition-colors">
          <div>LVL: 99</div>
          <div>XP: 9999</div>
        </div>
        
        {/* Game Icons */}
        <div className="absolute top-1/2 right-8 flex flex-col space-y-2 opacity-20 group-hover:opacity-40 transition-opacity">
          <div className="text-green-400 text-lg">⭐</div>
          <div className="text-yellow-400 text-lg">💎</div>
          <div className="text-red-400 text-lg">❤️</div>
        </div>
        
        {/* Joystick */}
        <div className="absolute bottom-16 left-8 opacity-30 group-hover:opacity-60 transition-opacity">
          <div className="w-8 h-8 border-2 border-green-400/60 rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-green-400 rounded-full group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"></div>
          </div>
        </div>
        
        <div className="relative z-10 h-full flex flex-col">
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 shadow-lg shadow-green-500/25">
            <Gamepad2 size={32} className="text-white" />
          </div>
          <div className="flex-grow">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 group-hover:text-green-200 transition-colors bg-gradient-to-r from-green-200 to-emerald-200 bg-clip-text text-transparent">
              {title}
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Default card with enhanced styling
  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 sm:p-8 hover:from-slate-800 hover:to-slate-700 transition-all duration-500 group border border-slate-600/30 hover:border-slate-500/60 relative overflow-hidden min-h-[280px] sm:min-h-[320px]">
      <div className="absolute top-4 right-4 w-3 h-3 bg-slate-500/30 rounded-full animate-pulse"></div>
      <div className="absolute bottom-4 left-4 w-8 h-1 bg-gradient-to-r from-slate-500 to-slate-400 rounded opacity-30"></div>
      
      <div className="relative z-10 h-full flex flex-col">
        <div className={`w-16 h-16 bg-gradient-to-br ${color} rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
          <div className="w-8 h-8 bg-white rounded-lg opacity-80"></div>
        </div>
        <div className="flex-grow">
          <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white group-hover:text-slate-200 transition-colors">
            {title}
          </h3>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

// Demo component to show all cards
export default function ServiceCardsDemo() {
  const services = [
    {
      id: 'ui-ux-design',
      title: 'UI/UX Design',
      description: 'Creating intuitive and beautiful user interfaces that provide exceptional user experiences across all platforms.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'frontend-development',
      title: 'Frontend Development',
      description: 'Building responsive and interactive web applications using modern frameworks and technologies.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'graphic-design',
      title: 'Graphic Design',
      description: 'Crafting compelling visual identities, logos, and marketing materials that tell your brand story.',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'game-development',
      title: 'Game Development',
      description: 'Developing engaging and immersive gaming experiences across multiple platforms and genres.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            Our Services
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Distinctive service cards with unique designs that truly represent each service
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              id={service.id}
              title={service.title}
              description={service.description}
              color={service.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}