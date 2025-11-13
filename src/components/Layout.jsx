import { Link, useLocation } from 'react-router-dom';
import VapiWidget from './VapiWidget';

const Layout = ({ children }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-gray-900 w-full">
      {/* Header - Full width */}
      <header className="bg-gray-800 shadow-lg border-b border-gray-700 w-full left-0 right-0">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 max-w-7xl mx-auto">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">n8n</span>
              </div>
              <span className="text-xl font-semibold text-gray-100">Portfolio</span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <Link
                to="/"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive('/')
                    ? 'text-purple-400 bg-purple-900/50'
                    : 'text-gray-300 hover:text-purple-400 hover:bg-purple-900/30'
                }`}
              >
                Home
              </Link>
              <Link
                to="/workflows"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive('/workflows')
                    ? 'text-purple-400 bg-purple-900/50'
                    : 'text-gray-300 hover:text-purple-400 hover:bg-purple-900/30'
                }`}
              >
                Workflows
              </Link>
              <Link
                to="/about"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive('/about')
                    ? 'text-purple-400 bg-purple-900/50'
                    : 'text-gray-300 hover:text-purple-400 hover:bg-purple-900/30'
                }`}
              >
                About
              </Link>
              <Link
                to="/contact"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive('/contact')
                    ? 'text-purple-400 bg-purple-900/50'
                    : 'text-gray-300 hover:text-purple-400 hover:bg-purple-900/30'
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button className="text-gray-300 hover:text-purple-400 focus:outline-none">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-gray-700">
          <div className="w-full px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive('/')
                  ? 'text-purple-400 bg-purple-900/50'
                  : 'text-gray-300 hover:text-purple-400 hover:bg-purple-900/30'
              }`}
            >
              Home
            </Link>
            <Link
              to="/workflows"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive('/workflows')
                  ? 'text-purple-400 bg-purple-900/50'
                  : 'text-gray-300 hover:text-purple-400 hover:bg-purple-900/30'
              }`}
            >
              Workflows
            </Link>
            <Link
              to="/about"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive('/about')
                  ? 'text-purple-400 bg-purple-900/50'
                  : 'text-gray-300 hover:text-purple-400 hover:bg-purple-900/30'
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive('/contact')
                  ? 'text-purple-400 bg-purple-900/50'
                  : 'text-gray-300 hover:text-purple-400 hover:bg-purple-900/30'
              }`}
            >
              Contact
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content - Constrained for readability */}
      <main className="w-full px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        <div className="max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>

      {/* Footer - Full width */}
      <footer className="bg-gray-800 border-t border-gray-700 mt-auto w-full left-0 right-0">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto">
            <div className="text-gray-400 text-sm">
              Powered by n8n • M. Waqar Naeem
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="https://n8n.io" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-purple-400 transition-colors">
                n8n.io
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Vapi Voice Widget */}
      <VapiWidget />
    </div>
  );
};

export default Layout;