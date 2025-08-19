const Footer = () => {
  return (
    <footer className="bg-neutral-800/70 backdrop-blur-lg border-t border-neutral-700/50 text-neutral-300 shadow-lg mt-auto relative">
      {/* Glass morphism overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/20 to-neutral-800/20 backdrop-blur-sm"></div>
      
      <div className="relative mx-auto px-section-md py-component-xl text-center">
        <div className="flex flex-col items-center space-y-component-sm">
          <p className="font-body text-sm text-neutral-300/90">
            &copy; 2025 David Quaye. All rights reserved.
          </p>
          
          {/* Optional: Add social links or additional footer content */}
          <div className="flex space-x-component-md text-neutral-400">
            <button 
              className="hover:text-primary-400 transition-colors text-xs opacity-70 hover:opacity-100"
              onClick={() => console.log('Privacy Policy clicked')}
            >
              Privacy Policy
            </button>
            <span className="text-neutral-600">•</span>
            <button 
              className="hover:text-primary-400 transition-colors text-xs opacity-70 hover:opacity-100"
              onClick={() => console.log('Terms clicked')}
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;