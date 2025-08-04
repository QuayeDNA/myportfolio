import './App.css';
import Terminal from './components/Terminal';

function App(): JSX.Element {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center py-8 text-green-400">
          David Quaye&apos;s Cyberpunk Portfolio
        </h1>
        <p className="text-center text-slate-400 mb-8">
          Welcome to the Digital Universe - Terminal Interface
        </p>
        
        {/* Terminal Emulator */}
        <Terminal className="mx-auto max-w-3xl" />
        
        <div className="mt-8 text-center text-green-500/70 text-sm">
          <p>◆ Boot sequence complete ◆</p>
          <p>System status: ONLINE | Security: GUEST ACCESS</p>
        </div>
      </div>
    </div>
  );
}

export default App; 