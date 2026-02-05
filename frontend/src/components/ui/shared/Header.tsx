import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { X, Menu } from 'lucide-react';

// import { useAuth } from '../hooks/useAuth';
import { Button } from '../Button';

export const Header = () => {
  // const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16">
          <div className="flex items-center flex-1">
            <Link to="/" className="text-xl font-semibold text-gray-900 hover:text-gray-700 transition-colors">
              Task ☑️
            </Link>
          </div>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden md:flex items-center space-x-8 flex-1 justify-center">
            <Link
              to="/countdown"
              className={`px-2 py-1 rounded-md transition-colors ${location.pathname === '/countdown'
                ? 'bg-gray-200 text-gray-900'
                : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              All Tasks
            </Link>
            <Link
              to="/reference"
              className={`px-2 py-1 rounded-md transition-colors ${location.pathname === '/reference'
                ? 'bg-gray-200 text-gray-900'
                : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              Completed
            </Link>
            <Link
              to="/planner"
              className={`px-2 py-1 rounded-md transition-colors ${location.pathname === '/planner'
                ? 'bg-gray-200 text-gray-900'
                : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              Pending
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4 flex-1 justify-end">
            <span className="text-sm text-gray-700">
              Welcome
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={async () => {
                // await logout();
                navigate('/');
              }}
              className="text-gray-700 hover:text-gray-900"
            >
              Logout
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 cursor-pointer" />
            ) : (
              <Menu className="h-6 w-6 cursor-pointer" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-4">
              <Link
                to="/countdown"
                className={`px-2 py-1 rounded-md transition-colors ${location.pathname === '/countdown'
                  ? 'bg-gray-200 text-gray-900'
                  : 'text-gray-600 hover:text-gray-900'
                  }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Countdowns
              </Link>
              <Link
                to="/reference"
                className={`px-2 py-1 rounded-md transition-colors ${location.pathname === '/reference'
                  ? 'bg-gray-200 text-gray-900'
                  : 'text-gray-600 hover:text-gray-900'
                  }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Reference
              </Link>
              <Link
                to="/planner"
                className={`px-2 py-1 rounded-md transition-colors ${location.pathname === '/planner'
                  ? 'bg-gray-200 text-gray-900'
                  : 'text-gray-600 hover:text-gray-900'
                  }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Planner
              </Link>
              <div className="border-t border-gray-200 pt-4 mt-4">
                <div className="px-2 py-1 text-sm text-gray-700 mb-2">
                  Welcome
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    // await logout();
                    navigate('/');
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-gray-700 hover:text-gray-900 mx-2"
                >
                  Logout
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
