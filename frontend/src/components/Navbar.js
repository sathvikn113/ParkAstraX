import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/button';
import { LogOut, User, Home, History } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-[#0A1929] border-b border-cyan-500/20 sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="text-xl font-bold text-white">ParkAstraX</span>
          </Link>

          {user ? (
            <div className="flex items-center space-x-4">
              <Link to="/dashboard">
                <Button variant="ghost" className="text-white hover:text-cyan-400" data-testid="nav-dashboard-btn">
                  <Home className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
              </Link>
              <Link to="/history">
                <Button variant="ghost" className="text-white hover:text-cyan-400" data-testid="nav-history-btn">
                  <History className="w-4 h-4 mr-2" />
                  History
                </Button>
              </Link>
              <div className="flex items-center space-x-2 px-3 py-2 bg-cyan-500/10 rounded-lg">
                <User className="w-4 h-4 text-cyan-400" />
                <span className="text-sm text-white">{user.full_name}</span>
              </div>
              <Button 
                onClick={handleLogout} 
                variant="outline" 
                className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                data-testid="logout-btn"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link to="/login">
                <Button variant="ghost" className="text-white hover:text-cyan-400" data-testid="nav-login-btn">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-cyan-500 hover:bg-cyan-600 text-white" data-testid="nav-signup-btn">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
