import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Layout } from '../components/Layout';
import { Calendar, Users, CheckCircle, Trash2, Clock, TrendingUp } from 'lucide-react';

export const AdminDashboard = () => {
  const { appointments } = useData();

  const activeAppointments = appointments.filter(apt => apt.status === 'Active' || apt.status === 'Overridden');
  const completedAppointments = appointments.filter(apt => apt.status === 'Completed');
  const cancelledAppointments = appointments.filter(apt => apt.status === 'Cancelled');
  const studentAppointments = appointments.filter(apt => apt.userRole === 'Student');
  const staffAppointments = appointments.filter(apt => apt.userRole === 'Staff');

  const stats = [
    {
      icon: Calendar,
      label: 'Total Appointments',
      value: appointments.length,
      color: 'from-primary-500 to-primary-600',
      bgColor: 'bg-primary-50',
    },
    {
      icon: Clock,
      label: 'Active',
      value: activeAppointments.length,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: CheckCircle,
      label: 'Completed',
      value: completedAppointments.length,
      color: 'from-accent-500 to-accent-600',
      bgColor: 'bg-accent-50',
    },
    {
      icon: Trash2,
      label: 'Cancelled',
      value: cancelledAppointments.length,
      color: 'from-danger-500 to-danger-600',
      bgColor: 'bg-danger-50',
    },
  ];

  return (
    <Layout role="admin">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900">Admin Dashboard</h1>
        <p className="text-secondary-600 mt-2">Overview of all appointments and system status</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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

      {/* Charts & Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* By Role */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-bold text-secondary-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary-500" />
              Appointments by User Role
            </h2>
          </div>
          <div className="card-body space-y-5">
            {[
              { label: 'Students', value: studentAppointments.length, color: 'bg-primary-500', total: appointments.length },
              { label: 'Staff', value: staffAppointments.length, color: 'bg-accent-500', total: appointments.length },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-secondary-900">{item.label}</span>
                  <span className="font-bold text-primary-600">{item.value}</span>
                </div>
                <div className="w-full bg-secondary-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`${item.color} h-full rounded-full transition-all`}
                    style={{ width: `${item.total > 0 ? (item.value / item.total) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* By Status */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-bold text-secondary-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent-500" />
              Appointments by Status
            </h2>
          </div>
          <div className="card-body space-y-5">
            {[
              { label: 'Active', value: activeAppointments.length, color: 'bg-blue-500', total: appointments.length },
              { label: 'Completed', value: completedAppointments.length, color: 'bg-accent-500', total: appointments.length },
              { label: 'Cancelled', value: cancelledAppointments.length, color: 'bg-danger-500', total: appointments.length },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-secondary-900">{item.label}</span>
                  <span className="font-bold text-primary-600">{item.value}</span>
                </div>
                <div className="w-full bg-secondary-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`${item.color} h-full rounded-full transition-all`}
                    style={{ width: `${item.total > 0 ? (item.value / item.total) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Appointments */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-secondary-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary-500" />
              Recent Appointments
            </h2>
            <Link to="/admin/all-appointments" className="btn btn-primary btn-sm">
              View All
            </Link>
          </div>
        </div>
        <div className="card-body">
          {appointments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Date & Time</th>
                    <th>Purpose</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.slice(-5).reverse().map(apt => (
                    <tr key={apt.id}>
                      <td className="font-semibold">{apt.userName}</td>
                      <td>
                        <span className={`badge ${apt.userRole === 'Student' ? 'badge-info' : 'badge-secondary'}`}>
                          {apt.userRole}
                        </span>
                      </td>
                      <td>
                        <div>
                          <p className="font-medium text-secondary-900">{new Date(apt.date).toLocaleDateString()}</p>
                          <p className="text-sm text-secondary-600">{apt.timeSlot}</p>
                        </div>
                      </td>
                      <td className="max-w-xs truncate text-secondary-700">{apt.purpose}</td>
                      <td>
                        <span
                          className={`badge ${
                            apt.status === 'Active' ? 'badge-info' :
                            apt.status === 'Completed' ? 'badge-success' :
                            apt.status === 'Cancelled' ? 'badge-danger' :
                            'badge-warning'
                          }`}
                        >
                          {apt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-secondary-600 text-center py-8">No appointments yet</p>
          )}
        </div>
      </div>
    </Layout>
  );
};
