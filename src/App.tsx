import Layout from './layout/Layout';
import './App.css';

function App() {
  return (
    <Layout>
      <div className="p-8">
        <h1 className="text-4xl font-bold text-white">Welcome to My Portfolio</h1>
        <p className="text-neutral-300 mt-4">This is the main content area.</p>
      </div>
    </Layout>
  );
}

export default App;
