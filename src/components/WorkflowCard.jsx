import { Link } from 'react-router-dom';

const WorkflowCard = ({ workflow }) => {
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

  const handleCardClick = () => {
    // Scroll to top when navigating to a workflow
    window.scrollTo(0, 0);
  };

  return (
    <Link to={`/workflow/${workflow.id}`} className="block" onClick={handleCardClick}>
      <div className="bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-700 hover:border-purple-600/50">
        {/* Image */}
        <div className="relative h-48 bg-gradient-to-br from-purple-600 to-indigo-700 overflow-hidden">
          <img
            src={workflow.image}
            alt={workflow.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'/%3E%3C/svg%3E";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          <div className="absolute top-2 right-2">
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getComplexityColor(workflow.complexity)}`}>
              {workflow.complexity}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-100 group-hover:text-purple-400 transition-colors line-clamp-2">
              {workflow.title}
            </h3>
          </div>

          <p className="text-gray-400 text-sm mb-4 line-clamp-3">
            {workflow.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {workflow.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-md border border-gray-600/30"
              >
                {tag}
              </span>
            ))}
            {workflow.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-700/50 text-gray-500 text-xs rounded-md border border-gray-600/30">
                +{workflow.tags.length - 3}
              </span>
            )}
          </div>

          {/* Metrics */}
          <div className="flex items-center justify-between text-sm text-gray-400">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 1 1 0 000 2H6a2 2 0 100 4h2a2 2 0 100-4h-.5a1 1 0 000-2H8a2 2 0 012-2h2a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 011-1h.01a1 1 0 110 2H8a1 1 0 01-1-1zm0 3a1 1 0 011-1h.01a1 1 0 110 2H8a1 1 0 01-1-1z" clipRule="evenodd"/>
                </svg>
                <span>{workflow.runs.toLocaleString()} runs</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span>{workflow.successRate}%</span>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              {workflow.lastRun}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default WorkflowCard;