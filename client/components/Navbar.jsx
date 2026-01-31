import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navbar = ({ activeLink }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-primary-500 text-white shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold">
            <Link to="/">PAM System</Link>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex gap-6">
              <Link
                to="/dashboard"
                className={`nav-link ${
                  activeLink === 'dashboard' ? 'text-white border-b-2 border-white' : 'hover:text-gray-100'
                }`}
              >
                Dashboard
              </Link>
              <Link
                to="/book-appointment"
                className={`nav-link ${
                  activeLink === 'book' ? 'text-white border-b-2 border-white' : 'hover:text-gray-100'
                }`}
              >
                Book Appointment
              </Link>
              <Link
                to="/my-appointments"
                className={`nav-link ${
                  activeLink === 'my-appointments' ? 'text-white border-b-2 border-white' : 'hover:text-gray-100'
                }`}
              >
                My Appointments
              </Link>
            </div>

            <div className="flex items-center gap-4 border-l border-white pl-6">
              <span className="text-sm">
                {user?.username} ({user?.role})
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
