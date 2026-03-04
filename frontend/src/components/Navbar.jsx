import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Menu } from 'lucide-react';

export const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          🧠 QuizAI
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {isAuthenticated ? (
            <>
              <span className="text-gray-700">Welcome, {user?.name}</span>
              {user?.role === 'admin' && (
                <Link to="/admin" className="text-blue-600 hover:text-blue-700">
                  Admin Panel
                </Link>
              )}
              <Link to="/leaderboard" className="text-gray-700 hover:text-blue-600">
                Leaderboard
              </Link>
              <Link to="/analytics" className="text-gray-700 hover:text-blue-600">
                Analytics
              </Link>
              <button
                onClick={handleLogout}
                className="btn-primary flex items-center gap-2"
              >
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">
                Login
              </Link>
              <Link to="/register" className="btn-primary">
                Register
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu size={24} />
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-gray-50 p-4 space-y-4">
          {isAuthenticated ? (
            <>
              <p className="text-gray-700">Welcome, {user?.name}</p>
              {user?.role === 'admin' && (
                <Link to="/admin" className="block text-blue-600">
                  Admin Panel
                </Link>
              )}
              <Link to="/leaderboard" className="block text-gray-700">
                Leaderboard
              </Link>
              <Link to="/analytics" className="block text-gray-700">
                Analytics
              </Link>
              <button onClick={handleLogout} className="btn-primary w-full">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="block btn-secondary w-full text-center">
                Login
              </Link>
              <Link to="/register" className="block btn-primary w-full text-center">
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};
