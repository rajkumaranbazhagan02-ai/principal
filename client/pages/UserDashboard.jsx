import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Layout } from '../components/Layout';
import { Calendar, CheckCircle, Clock, ArrowRight, BookOpen, Plus } from 'lucide-react';

export const UserDashboard = () => {
  const { user } = useAuth();
  const { appointments } = useData();

  const userAppointments = appointments.filter(apt => apt.userName === user?.username);
  const activeAppointments = userAppointments.filter(apt => apt.status === 'Active' || apt.status === 'Overridden');
  const completedAppointments = userAppointments.filter(apt => apt.status === 'Completed');

  const stats = [
    {
      icon: Calendar,
      label: 'Active Appointments',
      value: activeAppointments.length,
      color: 'from-primary-500 to-primary-600',
      bgColor: 'bg-primary-50',
    },
    {
      icon: CheckCircle,
      label: 'Completed',
      value: completedAppointments.length,
      color: 'from-accent-500 to-accent-600',
      bgColor: 'bg-accent-50',
    },
    {
      icon: Clock,
      label: 'Total Appointments',
      value: userAppointments.length,
      color: 'from-secondary-500 to-secondary-600',
      bgColor: 'bg-secondary-50',
    },
  ];

  return (
    <Layout role="user">
      {/* Welcome Section */}
      <div className="mb-8">
        <div className="card bg-gradient-to-r from-primary-500 to-accent-500 text-white">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.username}! 👋</h1>
                <p className="text-primary-100">Manage your appointments with the Principal's office efficiently.</p>
              </div>
              <BookOpen className="w-16 h-16 opacity-20" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="stat-card">
              <div className={`bg-gradient-to-br ${stat.color} rounded-lg p-4 inline-block mb-4`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <div className="stat-number">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Upcoming Appointments */}
      <div className="card mb-8">
        <div className="card-header">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-secondary-900 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-primary-500" />
              Your Upcoming Appointments
            </h2>
            <Link to="/book-appointment" className="btn btn-primary btn-sm">
              <Plus className="w-4 h-4" />
              New Appointment
            </Link>
          </div>
        </div>

        <div className="card-body">
          {activeAppointments.length > 0 ? (
            <div className="space-y-4">
              {activeAppointments.map(apt => (
                <div key={apt.id} className="appointment-active p-5 rounded-xl">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="bg-primary-100 rounded-lg p-2">
                          <Calendar className="w-5 h-5 text-primary-600" />
                        </div>
                        <div>
                          <p className="font-bold text-secondary-900">
                            {new Date(apt.date).toLocaleDateString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                          <p className="text-sm text-secondary-600">{apt.timeSlot}</p>
                        </div>
                      </div>
                      <p className="text-secondary-700 mt-2"><strong>Purpose:</strong> {apt.purpose}</p>
                    </div>
                    <span className="badge badge-success">{apt.status}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
              <p className="text-secondary-600 text-lg mb-4">No upcoming appointments</p>
              <Link to="/book-appointment" className="btn btn-primary inline-flex gap-2">
                Book Your First Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* How to Use */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-bold text-secondary-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary-500" />
              How to Use
            </h3>
          </div>
          <div className="card-body">
            <ol className="space-y-3">
              {[
                'Click "Book Appointment" in the sidebar',
                'Select a date and available time slot',
                'Enter the purpose of your appointment',
                'View all your appointments in "My Appointments"',
              ].map((step, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {idx + 1}
                  </span>
                  <span className="text-secondary-700 pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Recent Completions */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-bold text-secondary-900 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent-500" />
              Recently Completed
            </h3>
          </div>
          <div className="card-body">
            {completedAppointments.length > 0 ? (
              <div className="space-y-3">
                {completedAppointments.slice(-3).reverse().map(apt => (
                  <div key={apt.id} className="p-3 bg-accent-50 rounded-lg border border-accent-200">
                    <p className="font-semibold text-secondary-900 text-sm">
                      {new Date(apt.date).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-secondary-600 truncate">{apt.purpose}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-secondary-600 text-center py-6">No completed appointments yet</p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};
