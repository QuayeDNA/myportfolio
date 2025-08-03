import './App.css';
import Layout from "./components/Layout";
import Sidebar from "./components/Sidebar";
import Home from './pages/Home';
import Profile from './pages/Profile';

function App(): JSX.Element {
  return (
    <Layout>
      <div className="flex">
        <Sidebar />
        <div className="flex-grow ml-16 md:ml-20">
          <Home />
          <Profile />
        </div>
      </div>
    </Layout>
  );
}

export default App; 