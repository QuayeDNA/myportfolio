import Layout from './layout/Layout';
import './App.css';

function App() {
  return (
    <Layout>
      <div className="px-section-md py-section-lg">
        <h1 className="text-4xl font-display font-bold text-neutral-0 mb-component-lg">
          Welcome to My Portfolio
        </h1>
        <p className="text-lg text-neutral-300 font-body leading-relaxed">
          This is the main content area using our design system tokens.
        </p>
        
        {/* Example of using design tokens and CSS classes */}
        <div className="mt-section-md space-y-component-md">
          <div className="card">
            <h3 className="text-xl font-heading font-semibold text-gradient-primary mb-component-sm">
              Design System Example
            </h3>
            <p className="text-neutral-300 font-body">
              This card uses the new `.card` CSS class with semantic spacing, brand colors, and typography from our design tokens.
            </p>
          </div>
          
          <div className="bg-neutral-800 p-component-lg rounded-lg border-gradient-primary backdrop-blur-md">
            <h3 className="text-xl font-heading font-semibold text-gradient-secondary mb-component-sm">
              Advanced Styling
            </h3>
            <p className="text-neutral-300 font-body text-shadow-sm">
              This card demonstrates gradient borders, backdrop blur, and text shadows.
            </p>
          </div>
          
          <div className="flex gap-component-md">
            <button className="btn btn-primary">
              CSS Button Class
            </button>
            <button className="bg-secondary-600 hover:bg-secondary-700 text-neutral-0 font-medium px-component-lg py-component-md rounded-lg shadow-button-resting hover:shadow-button-hover active:shadow-button-pressed transition-all glow-secondary">
              Tailwind + Glow
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default App;
