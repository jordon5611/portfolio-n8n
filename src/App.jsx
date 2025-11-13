import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Workflows from './pages/Workflows';
import WorkflowPage from './pages/WorkflowPage';
import Contact from './pages/Contact';
import AuroraDemo from './pages/AuroraDemo';
import About from './pages/About';

function App() {
  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load workflows data
    const fetchWorkflows = async () => {
      try {
        const response = await fetch('/workflows.json');
        const data = await response.json();
        setWorkflows(data.workflows);
      } catch (error) {
        console.error('Error loading workflows:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkflows();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading workflows...</p>
        </div>
      </div>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home workflows={workflows} />} />
        <Route path="/workflows" element={<Workflows workflows={workflows} />} />
        <Route path="/workflow/:id" element={<WorkflowPage workflows={workflows} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/aurora-demo" element={<AuroraDemo />} />
      </Routes>
    </Layout>
  );
}

export default App;
