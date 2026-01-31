import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, Mail, Lock, ArrowRight, Users } from 'lucide-react';

export const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Student');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }

    if (!password.trim()) {
      setError('Please enter a password');
      return;
    }

    login(username, password, role);

    if (role === 'Admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Features */}
          <div className="hidden lg:block space-y-8">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-secondary-900 mb-3">
                Principal Appointment
              </h1>
              <p className="text-xl text-secondary-600">Management System</p>
            </div>

            <p className="text-lg text-secondary-700 leading-relaxed">
              Streamline appointment scheduling between students, staff, and the principal's office with our modern management system.
            </p>

            {/* Features */}
            <div className="space-y-4">
              {[
                { icon: Calendar, title: 'Easy Scheduling', desc: 'Book appointments with just a few clicks' },
                { icon: Users, title: 'Role-Based Access', desc: 'Student, Staff, and Admin dashboards' },
                { icon: Lock, title: 'Secure Management', desc: 'Safe and organized appointment handling' },
              ].map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <div key={idx} className="flex gap-4">
                    <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg p-3 flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-secondary-900">{feature.title}</h3>
                      <p className="text-secondary-600 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full">
            <div className="card">
              <div className="card-body">
                <div className="mb-8 text-center">
                  <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-4 inline-block mb-4">
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-secondary-900">Welcome Back</h2>
                  <p className="text-secondary-600 mt-2">Sign in to your account to continue</p>
                </div>

                {error && (
                  <div className="alert alert-error mb-6">
                    <div className="flex items-center justify-between w-full">
                      <p className="font-medium">{error}</p>
                      <button
                        onClick={() => setError('')}
                        className="text-lg font-bold opacity-70 hover:opacity-100"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Username */}
                  <div className="form-group">
                    <label htmlFor="username" className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-primary-500" />
                      Username
                    </label>
                    <input
                      id="username"
                      type="text"
                      value={username}
                      onChange={(e) => {
                        setUsername(e.target.value);
                        setError('');
                      }}
                      placeholder="Enter your username"
                      className="border-2 border-secondary-200 hover:border-primary-300 focus:border-primary-500"
                    />
                  </div>

                  {/* Password */}
                  <div className="form-group">
                    <label htmlFor="password" className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-primary-500" />
                      Password
                    </label>
                    <input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError('');
                      }}
                      placeholder="Enter your password"
                      className="border-2 border-secondary-200 hover:border-primary-300 focus:border-primary-500"
                    />
                  </div>

                  {/* Role */}
                  <div className="form-group">
                    <label htmlFor="role" className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary-500" />
                      Select Role
                    </label>
                    <select
                      id="role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="border-2 border-secondary-200 hover:border-primary-300 focus:border-primary-500 cursor-pointer"
                    >
                      <option value="Student">Student</option>
                      <option value="Staff">Staff Member</option>
                      <option value="Admin">Administrator</option>
                    </select>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="btn btn-primary w-full group"
                  >
                    Sign In
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>

                {/* Demo Info */}
                <div className="mt-8 p-4 bg-primary-50 border-l-4 border-primary-500 rounded-lg">
                  <p className="font-semibold text-primary-900 mb-2 flex items-center gap-2">
                    <span className="inline-block w-2 h-2 bg-primary-500 rounded-full"></span>
                    Demo Credentials
                  </p>
                  <ul className="text-sm text-primary-800 space-y-1">
                    <li>• Username: <code className="bg-white px-2 py-1 rounded">any text</code></li>
                    <li>• Password: <code className="bg-white px-2 py-1 rounded">any text</code></li>
                    <li>• Role: <code className="bg-white px-2 py-1 rounded">Select from dropdown</code></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer */}
            <p className="text-center text-secondary-600 text-sm mt-6">
              © {new Date().getFullYear()} Principal Appointment Management System
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
