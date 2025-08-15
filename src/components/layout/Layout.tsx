import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import { cn } from '../../design-system/utils/classNames';

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

const Layout = ({ children, className }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-x-hidden">
      {/* Background Effects - Fixed positioning */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Cyberpunk Grid Background */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
        
        {/* Enhanced Scanning Line Effect */}
        <div className="absolute inset-0 overflow-hidden">
          <div 
            className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
            style={{
              animation: 'scanLine 4s linear infinite',
            }}
          />
          {/* Secondary scanning line */}
          <div 
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-purple-400/20 to-transparent"
            style={{
              animation: 'scanLine 6s linear infinite reverse',
              animationDelay: '2s'
            }}
          />
          {/* Tertiary scanning line for enhanced effect */}
          <div 
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-green-400/15 to-transparent"
            style={{
              animation: 'scanLine 8s linear infinite',
              animationDelay: '4s'
            }}
          />
        </div>
        
        {/* Enhanced Ambient Particle Field */}
        <div className="absolute inset-0">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={`particle-${i}`}
              className={cn(
                'absolute rounded-full',
                i % 4 === 0 ? 'w-1 h-1 bg-cyan-400/20' : 
                i % 4 === 1 ? 'w-0.5 h-0.5 bg-purple-400/15' : 
                i % 4 === 2 ? 'w-1.5 h-1.5 bg-green-400/10' :
                'w-0.5 h-0.5 bg-orange-400/10'
              )}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${4 + Math.random() * 8}s ease-in-out infinite ${Math.random() * 6}s`,
                animationDelay: `${Math.random() * 3}s`
              }}
            />
          ))}
        </div>

        {/* Enhanced Ambient Glow Areas */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '10s', animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-500/3 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '12s', animationDelay: '4s' }} />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-orange-500/4 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '9s', animationDelay: '1s' }} />
        <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-blue-500/4 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '11s', animationDelay: '3s' }} />
      </div>

      {/* Header - Fixed at top */}
      <Header />

      {/* Main Content Area */}
      <main 
        className={cn(
          'relative z-10',
          'min-h-screen flex flex-col',
          className
        )}
      >
        {/* Content Container */}
        <div className="flex-1 w-full">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {children}
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Additional CSS for animations */}
      <style>{`
        @keyframes scanLine {
          0% {
            transform: translateY(-100vh);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(100vh);
            opacity: 0;
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-10px) rotate(90deg);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-5px) rotate(180deg);
            opacity: 0.8;
          }
          75% {
            transform: translateY(-15px) rotate(270deg);
            opacity: 0.4;
          }
        }

        /* Responsive breakpoint for extra small screens */
        @media (min-width: 475px) {
          .xs\\:flex {
            display: flex;
          }
        }

        /* Smooth scrolling for the entire page */
        html {
          scroll-behavior: smooth;
        }

        /* Custom scrollbar styling */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.8);
        }

        ::-webkit-scrollbar-thumb {
          background: rgba(6, 182, 212, 0.3);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: rgba(6, 182, 212, 0.5);
        }
      `}</style>
    </div>
  );
};

export default Layout;