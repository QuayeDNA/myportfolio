import './css/pages.css'

const WelcomeHero = (): JSX.Element => {
  return (
    <div className="custom-height-small bg-gradient-to-r from-blue-400 to-purple-500 py-20 px-4 sm:px-6 lg:px-8 custom-height mb-8">
      <div className="max-w-7xl mx-auto h-full flex flex-col justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Welcome to My Portfolio
          </h1>
          <p className="text-lg text-white">
            Explore my work and skills.
          </p>
        </div>
        <div className="mt-10 flex justify-center">
          <a
            href="#portfolio"
            className="inline-block bg-white border border-transparent rounded-md py-3 px-8 text-base font-medium text-indigo-600 hover:bg-indigo-50"
          >
            View Portfolio
          </a>
        </div>
      </div>
    </div>
  );
};

export default WelcomeHero; 