import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import WorkflowCard from '../components/WorkflowCard';

const WorkflowPage = ({ workflows }) => {
  const { id } = useParams();
  const [workflow, setWorkflow] = useState(null);
  const [relatedWorkflows, setRelatedWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Scroll to top when component mounts or when navigating to a new workflow
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    // Find the workflow by ID
    const foundWorkflow = workflows.find(w => w.id === id);

    if (foundWorkflow) {
      setWorkflow(foundWorkflow);

      // Find related workflows (same category or similar tags)
      const related = workflows
        .filter(w => w.id !== id && (
          w.category === foundWorkflow.category ||
          w.tags.some(tag => foundWorkflow.tags.includes(tag))
        ))
        .slice(0, 3);

      setRelatedWorkflows(related);
    }

    setLoading(false);
  }, [id, workflows]);

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'simple':
        return 'bg-green-900/50 text-green-300 border border-green-700/30';
      case 'medium':
        return 'bg-yellow-900/50 text-yellow-300 border border-yellow-700/30';
      case 'complex':
        return 'bg-red-900/50 text-red-300 border border-red-700/30';
      default:
        return 'bg-gray-700/50 text-gray-300 border border-gray-600/30';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="text-gray-400">Loading workflow...</div>
      </div>
    );
  }

  if (!workflow) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-100 mb-4">Workflow Not Found</h2>
        <p className="text-gray-400 mb-6">The workflow you're looking for doesn't exist.</p>
        <Link
          to="/workflows"
          className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors font-medium"
        >
          Browse All Workflows
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-400">
        <Link to="/" className="hover:text-purple-400 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/workflows" className="hover:text-purple-400 transition-colors">Workflows</Link>
        <span>/</span>
        <span className="text-gray-200">{workflow.title}</span>
      </nav>

      {/* Workflow Header */}
      <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-700">
        {/* Hero Image */}
        <div className="relative h-64 bg-gradient-to-br from-purple-600 to-indigo-700 overflow-hidden group cursor-pointer" onClick={() => setIsModalOpen(true)}>
          <img
            src={workflow.image}
            alt={workflow.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'/%3E%3C/svg%3E";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-black/60 rounded-full p-3">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0h-3" />
              </svg>
            </div>
          </div>
          <div className="absolute top-4 right-4">
            <span className={`px-3 py-1 text-sm font-medium rounded-full ${getComplexityColor(workflow.complexity)}`}>
              {workflow.complexity}
            </span>
          </div>
        </div>

        {/* Header Content */}
        <div className="p-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-100 mb-2">{workflow.title}</h1>
              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <span className="font-medium text-gray-300">{workflow.category}</span>
                <span>•</span>
                <span>Updated {workflow.updatedAt}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-lg text-gray-300 mb-6 leading-relaxed">
            {workflow.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {workflow.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-700/50 text-gray-300 text-sm rounded-md border border-gray-600/30"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-gray-700">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400 mb-1">
                {workflow.runs.toLocaleString()}
              </div>
              <div className="text-sm text-gray-400">Total Runs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-400 mb-1">
                {workflow.successRate}%
              </div>
              <div className="text-sm text-gray-400">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400 mb-1">
                {workflow.avgExecutionTime}s
              </div>
              <div className="text-sm text-gray-400">Avg Runtime</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-cyan-400 mb-1">
                {workflow.nodeCount}
              </div>
              <div className="text-sm text-gray-400">Nodes</div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Information */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Workflow Details */}
          <div className="bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-gray-100 mb-4">Workflow Details</h2>
            <div className="space-y-4">
              <div className="flex justify-between py-2 border-b border-gray-700">
                <span className="text-gray-400">n8n Version</span>
                <span className="font-medium text-gray-200">{workflow.n8nVersion}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-700">
                <span className="text-gray-400">Number of Nodes</span>
                <span className="font-medium text-gray-200">{workflow.nodeCount}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-700">
                <span className="text-gray-400">Connections</span>
                <span className="font-medium text-gray-200">{workflow.connections}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-700">
                <span className="text-gray-400">Created</span>
                <span className="font-medium text-gray-200">{workflow.createdAt}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-400">Last Updated</span>
                <span className="font-medium text-gray-200">{workflow.updatedAt}</span>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-gray-100 mb-4">Performance Metrics</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Success Rate</span>
                  <span className="font-medium text-gray-200">{workflow.successRate}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-emerald-500 h-2 rounded-full"
                    style={{ width: `${workflow.successRate}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Average Execution Time</span>
                  <span className="font-medium text-gray-200">{workflow.avgExecutionTime} seconds</span>
                </div>
                <div className="text-sm text-gray-500">
                  {workflow.avgExecutionTime < 30 ? 'Fast execution' :
                   workflow.avgExecutionTime < 60 ? 'Normal execution' : 'Long execution'}
                </div>
              </div>
              <div className="pt-4 border-t border-gray-700">
                <div className="flex justify-between">
                  <span className="text-gray-400">Last Run</span>
                  <span className="font-medium text-gray-200">{workflow.lastRun}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-gray-100 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors font-medium">
                Clone Workflow
              </button>
              <button className="w-full px-4 py-2 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 transition-colors font-medium border border-gray-600">
                Export Configuration
              </button>
              <button className="w-full px-4 py-2 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 transition-colors font-medium border border-gray-600">
                Share Workflow
              </button>
            </div>
          </div>

          {/* Category Info */}
          <div className="bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-gray-100 mb-4">Category</h3>
            <div className="text-center">
              <div className="inline-block px-4 py-2 bg-purple-900/50 text-purple-300 rounded-lg font-medium mb-2 border border-purple-700/30">
                {workflow.category}
              </div>
              <p className="text-sm text-gray-400">
                This workflow belongs to the {workflow.category.toLowerCase()} category.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Workflows */}
      {relatedWorkflows.length > 0 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-100 mb-6">Related Workflows</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedWorkflows.map((relatedWorkflow) => (
                <WorkflowCard key={relatedWorkflow.id} workflow={relatedWorkflow} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Back to Workflows */}
      <div className="text-center pt-8">
        <Link
          to="/workflows"
          className="inline-flex items-center px-6 py-3 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors font-medium border border-gray-700"
        >
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"/>
          </svg>
          Back to Workflows
        </Link>
      </div>

      {/* Image Preview Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh] bg-gray-800 rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 bg-gray-700 text-gray-300 rounded-full hover:bg-gray-600 transition-colors z-10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Content */}
            <div className="flex flex-col">
              {/* Image Container */}
              <div className="relative bg-gray-900/50 rounded-t-lg overflow-hidden">
                <img
                  src={workflow.image}
                  alt={workflow.title}
                  className="w-full max-h-[60vh] object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'/%3E%3C/svg%3E";
                  }}
                />
              </div>

              {/* Info Section */}
              <div className="p-6 bg-gray-800 rounded-b-lg">
                <h3 className="text-xl font-bold text-gray-100 mb-2">{workflow.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{workflow.description}</p>

                <div className="flex flex-wrap gap-2">
                  {workflow.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-700 text-gray-300 text-xs rounded-md border border-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkflowPage;