import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const AdminSidebar = ({ activeLink }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-64 bg-primary-500 text-white min-h-screen flex flex-col">
      <div className="p-6 border-b border-primary-400">
        <h1 className="text-2xl font-bold">PAM System</h1>
        <p className="text-sm text-primary-100 mt-2">Admin Panel</p>
      </div>

      <nav className="flex-1 py-6">
        <Link
          to="/admin"
          className={`block px-6 py-3 transition-colors ${
            activeLink === 'dashboard'
              ? 'bg-primary-600 border-r-4 border-white'
              : 'hover:bg-primary-600'
          }`}
        >
          Dashboard
        </Link>
        <Link
          to="/admin/all-appointments"
          className={`block px-6 py-3 transition-colors ${
            activeLink === 'appointments'
              ? 'bg-primary-600 border-r-4 border-white'
              : 'hover:bg-primary-600'
          }`}
        >
          All Appointments
        </Link>
        <Link
          to="/admin/slot-management"
          className={`block px-6 py-3 transition-colors ${
            activeLink === 'slots'
              ? 'bg-primary-600 border-r-4 border-white'
              : 'hover:bg-primary-600'
          }`}
        >
          Slot Management
        </Link>
        <Link
          to="/admin/reports"
          className={`block px-6 py-3 transition-colors ${
            activeLink === 'reports'
              ? 'bg-primary-600 border-r-4 border-white'
              : 'hover:bg-primary-600'
          }`}
        >
          Reports
        </Link>
      </nav>

      <div className="border-t border-primary-400 p-6">
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          Logout
        </button>
      </div>
    </aside>
  );
};
