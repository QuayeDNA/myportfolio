const Header = () => {
  return (
    <header className="text-neutral-0 shadow-md">
      <div className="flex items-center justify-between mx-auto px-section-md py-component-lg">
        <h1 className="text-2xl font-heading font-bold text-primary-400 hover:text-primary-300 transition-colors">
          David Quaye
        </h1>
        <button>
          <span className="sr-only">App Icon</span>
        </button>
      </div>
    </header>
  );
};

export default Header; 