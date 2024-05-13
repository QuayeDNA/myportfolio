import React from 'react';
import Layout from "./components/Layout";
import Sidebar from "./components/Sidebar";
import Home from './pages/Home';

function App() {
  return (
    <Layout>
      <div className="flex">
        <Sidebar />
        <div className="flex-grow">
          <Home />
        </div>
      </div>
    </Layout>
  );
}

export default App;
