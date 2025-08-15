import { panelPatterns } from '../../design-system/components/panels';
import { buttonPatterns } from '../../design-system/components/buttons';
import { cn } from '../../design-system/utils/classNames';

interface FooterProps {
  className?: string;
}

const Footer = ({ className }: FooterProps) => {
  return (
    <footer 
      className={cn(
        // Base glassmorphic panel
        panelPatterns.holographic.base,
        // Footer specific styles
        'fixed bottom-0 left-0 right-0 z-40',
        'h-14 flex items-center justify-between px-6',
        // Remove border radius for full width
        'rounded-none border-x-0 border-b-0',
        className
      )}
    >
      {/* Holographic Glow Effect */}
      <div className={panelPatterns.holographic.glow} />
      
      {/* Left Section - Copyright */}
      <div className="flex items-center space-x-4 relative z-10">
        <div className="text-cyan-300/70 text-sm font-mono">
          © 2025 David Quaye | Digital Universe
        </div>
      </div>

      {/* Center Section - System Info */}
      <div className="hidden md:flex items-center space-x-6 relative z-10">
        <SystemMetric label="UPTIME" value="24/7" />
        <SystemMetric label="VERSION" value="v1.0.0" />
        <SystemMetric label="BUILD" value="STABLE" />
      </div>

      {/* Right Section - Social Links */}
      <div className="flex items-center space-x-3 relative z-10">
        <SocialLink 
          href="https://github.com/QuayeDNA"
          icon="github"
          label="GitHub"
        />
        <SocialLink 
          href="https://linkedin.com/in/david-quaye-dev"
          icon="linkedin"
          label="LinkedIn"
        />
        <SocialLink 
          href="mailto:david.quaye@universe.dev"
          icon="email"
          label="Email"
        />
      </div>
    </footer>
  );
};

// System Metric Component
interface SystemMetricProps {
  label: string;
  value: string;
}

const SystemMetric = ({ label, value }: SystemMetricProps) => {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-xs text-cyan-400/60 font-mono">{label}:</span>
      <span className="text-xs text-cyan-300 font-mono">{value}</span>
    </div>
  );
};

// Social Link Component
interface SocialLinkProps {
  href: string;
  icon: 'github' | 'linkedin' | 'email';
  label: string;
}

const SocialLink = ({ href, icon, label }: SocialLinkProps) => {
  const getIcon = () => {
    switch (icon) {
      case 'github':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        );
      case 'linkedin':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        );
      case 'email':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        );
    }
  };

  return (
    <a
      href={href}
      target={icon === 'email' ? undefined : '_blank'}
      rel={icon === 'email' ? undefined : 'noopener noreferrer'}
      className={cn(
        buttonPatterns.ghost.base,
        'p-2 text-cyan-400/70 hover:text-cyan-300'
      )}
      aria-label={label}
    >
      {getIcon()}
    </a>
  );
};

export default Footer;
