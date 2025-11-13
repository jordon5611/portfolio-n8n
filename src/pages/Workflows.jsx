import { useState, useMemo } from 'react';
import WorkflowCard from '../components/WorkflowCard';

const Workflows = ({ workflows }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedComplexity, setSelectedComplexity] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Get unique categories and complexities
  const categories = useMemo(() => {
    const cats = ['all', ...new Set(workflows.map(w => w.category))];
    return cats;
  }, [workflows]);

  const complexities = useMemo(() => {
    const comps = ['all', 'simple', 'medium', 'complex'];
    return comps;
  }, []);

  // Filter and sort workflows
  const filteredWorkflows = useMemo(() => {
    let filtered = workflows.filter(workflow => {
      const matchesSearch = workflow.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           workflow.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           workflow.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory = selectedCategory === 'all' || workflow.category === selectedCategory;
      const matchesComplexity = selectedComplexity === 'all' || workflow.complexity === selectedComplexity;

      return matchesSearch && matchesCategory && matchesComplexity;
    });

    // Sort workflows
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.updatedAt) - new Date(a.updatedAt);
        case 'oldest':
          return new Date(a.updatedAt) - new Date(b.updatedAt);
        case 'most-runs':
          return b.runs - a.runs;
        case 'success-rate':
          return b.successRate - a.successRate;
        case 'alphabetical':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    return filtered;
  }, [workflows, searchTerm, selectedCategory, selectedComplexity, sortBy]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-100 mb-4">All Workflows</h1>
        <p className="text-xl text-gray-400">
          Browse and explore {workflows.length} automation workflows
        </p>
      </div>

      {/* Filters and Search */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 space-y-6 border border-gray-700">
        {/* Search */}
        <div>
          <label htmlFor="search" className="block text-sm font-medium text-gray-300 mb-2">
            Search Workflows
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"/>
              </svg>
            </div>
            <input
              type="text"
              id="search"
              className="block w-full pl-10 pr-3 py-2 border border-gray-600 rounded-md leading-5 bg-gray-700 placeholder-gray-400 text-gray-100 focus:outline-none focus:placeholder-gray-300 focus:ring-1 focus:ring-purple-500 focus:border-purple-500"
              placeholder="Search by title, description, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Filters Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Category Filter */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-2">
              Category
            </label>
            <select
              id="category"
              className="block w-full px-3 py-2 border border-gray-600 bg-gray-700 text-gray-100 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category} className="bg-gray-700">
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          {/* Complexity Filter */}
          <div>
            <label htmlFor="complexity" className="block text-sm font-medium text-gray-300 mb-2">
              Complexity
            </label>
            <select
              id="complexity"
              className="block w-full px-3 py-2 border border-gray-600 bg-gray-700 text-gray-100 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
              value={selectedComplexity}
              onChange={(e) => setSelectedComplexity(e.target.value)}
            >
              {complexities.map(complexity => (
                <option key={complexity} value={complexity} className="bg-gray-700">
                  {complexity === 'all' ? 'All Levels' : complexity.charAt(0).toUpperCase() + complexity.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label htmlFor="sort" className="block text-sm font-medium text-gray-300 mb-2">
              Sort By
            </label>
            <select
              id="sort"
              className="block w-full px-3 py-2 border border-gray-600 bg-gray-700 text-gray-100 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest" className="bg-gray-700">Newest First</option>
              <option value="oldest" className="bg-gray-700">Oldest First</option>
              <option value="most-runs" className="bg-gray-700">Most Runs</option>
              <option value="success-rate" className="bg-gray-700">Success Rate</option>
              <option value="alphabetical" className="bg-gray-700">Alphabetical</option>
            </select>
          </div>

          {/* Clear Filters */}
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedComplexity('all');
                setSortBy('newest');
              }}
              className="w-full px-4 py-2 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 transition-colors font-medium border border-gray-600"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Active Filters Summary */}
        {(searchTerm || selectedCategory !== 'all' || selectedComplexity !== 'all') && (
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm text-gray-400">Active filters:</span>
            {searchTerm && (
              <span className="px-2 py-1 bg-purple-900/50 text-purple-300 text-xs rounded-md border border-purple-700/30">
                Search: "{searchTerm}"
              </span>
            )}
            {selectedCategory !== 'all' && (
              <span className="px-2 py-1 bg-purple-900/50 text-purple-300 text-xs rounded-md border border-purple-700/30">
                Category: {selectedCategory}
              </span>
            )}
            {selectedComplexity !== 'all' && (
              <span className="px-2 py-1 bg-purple-900/50 text-purple-300 text-xs rounded-md border border-purple-700/30">
                Complexity: {selectedComplexity}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex justify-between items-center">
        <p className="text-gray-400">
          Showing <span className="font-semibold text-gray-300">{filteredWorkflows.length}</span> of{' '}
          <span className="font-semibold text-gray-300">{workflows.length}</span> workflows
        </p>
      </div>

      {/* Workflows Grid */}
      {filteredWorkflows.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkflows.map((workflow) => (
            <WorkflowCard key={workflow.id} workflow={workflow} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-500 text-6xl mb-4">
            <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"/>
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-300 mb-2">No workflows found</h3>
          <p className="text-gray-500 mb-6">
            Try adjusting your search terms or filters to find what you're looking for.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setSelectedComplexity('all');
            }}
            className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors font-medium"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Workflows;