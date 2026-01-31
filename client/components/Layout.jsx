import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, LogOut, Home, Calendar, CheckSquare, LogIn, BarChart3, Settings, Users } from 'lucide-react';

export const Layout = ({ children, role = 'user' }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  // User Navigation Items
  const userMenuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: Home },
    { label: 'Book Appointment', path: '/book-appointment', icon: Calendar },
    { label: 'My Appointments', path: '/my-appointments', icon: CheckSquare },
  ];

  // Admin Navigation Items
  const adminMenuItems = [
    { label: 'Dashboard', path: '/admin', icon: Home },
    { label: 'All Appointments', path: '/admin/all-appointments', icon: Users },
    { label: 'Slot Management', path: '/admin/slot-management', icon: Settings },
    { label: 'Reports', path: '/admin/reports', icon: BarChart3 },
  ];

  const menuItems = role === 'admin' ? adminMenuItems : userMenuItems;

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`sidebar fixed lg:static top-0 left-0 h-screen w-64 transition-transform duration-300 z-40 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        {/* Sidebar Header */}
        <div className="px-6 py-6 border-b border-secondary-700">
          <Link to={role === 'admin' ? '/admin' : '/dashboard'} className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-primary-400 to-accent-400 rounded-xl p-2">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">PAM</h1>
              <p className="text-xs text-secondary-300">Appointment System</p>
            </div>
          </Link>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive(item.path)
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'text-secondary-300 hover:text-white hover:bg-secondary-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="px-4 py-4 border-t border-secondary-700">
          {user && (
            <div className="mb-4 p-4 bg-secondary-700 rounded-lg">
              <p className="text-xs text-secondary-400">Logged in as</p>
              <p className="text-sm font-semibold text-white truncate">{user.username}</p>
              <p className="text-xs text-secondary-400">{user.role}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="btn btn-secondary w-full flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden lg:ml-0">
        {/* Top Navbar */}
        <nav className="navbar sticky top-0 z-30">
          <div className="px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {sidebarOpen ? (
                <X className="w-6 h-6 text-secondary-900" />
              ) : (
                <Menu className="w-6 h-6 text-secondary-900" />
              )}
            </button>

            <div className="flex-1 ml-4">
              <h2 className="text-xl font-bold text-secondary-900">
                {role === 'admin' ? 'Admin Panel' : 'Dashboard'}
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg">
                <span className="text-sm text-secondary-600">Welcome,</span>
                <span className="font-semibold text-secondary-900">{user?.username}</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="max-w-7xl mx-auto px-6 py-6 text-center text-secondary-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Principal Appointment Management System. All rights reserved.</p>
          </div>
        </footer>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};
