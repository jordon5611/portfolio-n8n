import { Link } from 'react-router-dom';
import WorkflowCard from '../components/WorkflowCard';
import AuroraBackground from '../components/ui/aurora-background';

const Home = ({ workflows }) => {
  const featuredWorkflows = workflows.slice(0, 3);
  const totalRuns = workflows.reduce((sum, workflow) => sum + workflow.runs, 0);
  const avgSuccessRate = (workflows.reduce((sum, workflow) => sum + workflow.successRate, 0) / workflows.length).toFixed(1);

  return (
    <div className="space-y-12">
      {/* Hero Section with Aurora Background - extends to edges */}
      <section className="relative min-h-[80vh] -mt-8 -mx-8 lg:-mx-16 xl:-mx-24">
        <AuroraBackground className="min-h-[80vh] w-full">
          <div className="relative z-10 text-center space-y-6">
            <div className="flex justify-center items-center space-x-3 mb-4">
              
              <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-2xl">
                Automations by M. Waqar Naeem
              </h1>
            </div>

            <p className="text-xl text-gray-100 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
              A collection of intelligent automation workflows crafted with n8n —
              turning ideas into scalable systems that save time and boost efficiency.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                to="/workflows"
                className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
              >
                View All Workflows
              </Link>
              <Link
                to="/about"
                className="px-8 py-3 bg-gray-800/80 backdrop-blur text-purple-300 border-2 border-purple-400 rounded-lg hover:bg-gray-700/80 transition-colors font-medium"
              >
                About Me
              </Link>
              <a
                href="https://n8n.io"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-gray-800/80 backdrop-blur text-purple-300 border-2 border-purple-400 rounded-lg hover:bg-gray-700/80 transition-colors font-medium"
              >
                Learn about n8n
              </a>
            </div>
          </div>
        </AuroraBackground>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 rounded-lg shadow-lg p-6 text-center border border-gray-700">
          <div className="text-3xl font-bold text-purple-400 mb-2">
            {workflows.length}
          </div>
          <div className="text-gray-400">Total Workflows</div>
        </div>
        <div className="bg-gray-800 rounded-lg shadow-lg p-6 text-center border border-gray-700">
          <div className="text-3xl font-bold text-emerald-400 mb-2">
            {totalRuns.toLocaleString()}
          </div>
          <div className="text-gray-400">Total Runs</div>
        </div>
        <div className="bg-gray-800 rounded-lg shadow-lg p-6 text-center border border-gray-700">
          <div className="text-3xl font-bold text-blue-400 mb-2">
            {avgSuccessRate}%
          </div>
          <div className="text-gray-400">Average Success Rate</div>
        </div>
      </section>

      {/* Featured Workflows */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-100 mb-4">Featured Workflows</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Check out some of the most popular and effective automation workflows
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredWorkflows.map((workflow) => (
            <WorkflowCard key={workflow.id} workflow={workflow} />
          ))}
        </div>

        <div className="text-center pt-8">
          <Link
            to="/workflows"
            className="inline-flex items-center px-6 py-3 bg-purple-900/50 text-purple-300 rounded-lg hover:bg-purple-900/70 transition-colors font-medium border border-purple-700/30"
          >
            View All Workflows
            <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
            </svg>
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-100 mb-4">Automation Categories</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Workflows organized by business function and use case
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {['Finance', 'Marketing', 'E-commerce', 'Customer Service'].map((category) => {
            const categoryWorkflows = workflows.filter(w => w.category === category);
            return (
              <div key={category} className="bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-700 hover:border-purple-600/50">
                <div className="text-lg font-semibold text-gray-100 mb-2">{category}</div>
                <div className="text-3xl font-bold text-purple-400 mb-1">
                  {categoryWorkflows.length}
                </div>
                <div className="text-sm text-gray-400">workflows</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-700 rounded-2xl p-8 md:p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Automate?</h2>
        <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Discover how these workflows can transform your business processes and save countless hours of manual work.
        </p>
        <Link
          to="/workflows"
          className="inline-flex items-center px-8 py-4 bg-white text-purple-700 rounded-lg hover:bg-gray-100 transition-colors font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
        >
          Explore Workflows
          <svg className="w-6 h-6 ml-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
          </svg>
        </Link>
      </section>
    </div>
  );
};

export default Home;