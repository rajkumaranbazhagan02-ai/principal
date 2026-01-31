import React from 'react';
import { useData } from '../context/DataContext';
import { Layout } from '../components/Layout';
import { BarChart3, Users, TrendingUp, Calendar } from 'lucide-react';

export const AdminReports = () => {
  const { appointments } = useData();

  const stats = {
    total: appointments.length,
    active: appointments.filter(a => a.status === 'Active').length,
    completed: appointments.filter(a => a.status === 'Completed').length,
    cancelled: appointments.filter(a => a.status === 'Cancelled').length,
    overridden: appointments.filter(a => a.status === 'Overridden').length,
    students: appointments.filter(a => a.userRole === 'Student').length,
    staff: appointments.filter(a => a.userRole === 'Staff').length,
  };

  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
  const cancellationRate = stats.total > 0 ? Math.round((stats.cancelled / stats.total) * 100) : 0;

  return (
    <Layout role="admin">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900">Reports & Analytics</h1>
        <p className="text-secondary-600 mt-2">System statistics and appointment analytics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { icon: Calendar, label: 'Total Appointments', value: stats.total, color: 'from-primary-500 to-primary-600' },
          { icon: TrendingUp, label: 'Completion Rate', value: `${completionRate}%`, color: 'from-accent-500 to-accent-600' },
          { icon: Users, label: 'Active Users', value: new Set(appointments.map(a => a.userName)).size, color: 'from-blue-500 to-blue-600' },
          { icon: BarChart3, label: 'Cancelled', value: `${cancellationRate}%`, color: 'from-danger-500 to-danger-600' },
        ].map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <div key={idx} className="stat-card">
              <div className={`bg-gradient-to-br ${metric.color} rounded-lg p-4 inline-block mb-4`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <div className="stat-number">{metric.value}</div>
              <div className="stat-label">{metric.label}</div>
            </div>
          );
        })}
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Appointments by User Role */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-bold text-secondary-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary-500" />
              Appointments by User Role
            </h2>
          </div>
          <div className="card-body space-y-5">
            {[
              { label: 'Students', value: stats.students, total: stats.total, color: 'bg-primary-500' },
              { label: 'Staff', value: stats.staff, total: stats.total, color: 'bg-accent-500' },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-secondary-900">{item.label}</span>
                  <span className="font-bold text-primary-600">{item.value} ({Math.round((item.value / item.total) * 100)}%)</span>
                </div>
                <div className="w-full bg-secondary-200 rounded-full h-4 overflow-hidden">
                  <div
                    className={`${item.color} h-full rounded-full transition-all`}
                    style={{ width: `${item.total > 0 ? (item.value / item.total) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Appointments by Status */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-bold text-secondary-900 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-accent-500" />
              Appointments by Status
            </h2>
          </div>
          <div className="card-body space-y-5">
            {[
              { label: 'Active', value: stats.active, total: stats.total, color: 'bg-blue-500' },
              { label: 'Completed', value: stats.completed, total: stats.total, color: 'bg-accent-500' },
              { label: 'Overridden', value: stats.overridden, total: stats.total, color: 'bg-warning-500' },
              { label: 'Cancelled', value: stats.cancelled, total: stats.total, color: 'bg-danger-500' },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-secondary-900">{item.label}</span>
                  <span className="font-bold text-primary-600">{item.value} ({Math.round((item.value / item.total) * 100)}%)</span>
                </div>
                <div className="w-full bg-secondary-200 rounded-full h-4 overflow-hidden">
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

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Appointments', value: stats.total, icon: Calendar, color: 'bg-primary-50 border-primary-200' },
          { label: 'Active', value: stats.active, icon: TrendingUp, color: 'bg-blue-50 border-blue-200' },
          { label: 'Completed', value: stats.completed, icon: Calendar, color: 'bg-accent-50 border-accent-200' },
          { label: 'Cancelled', value: stats.cancelled, icon: Users, color: 'bg-danger-50 border-danger-200' },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className={`card border ${stat.color}`}>
              <div className="card-body">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-secondary-600 text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold text-secondary-900 mt-2">{stat.value}</p>
                  </div>
                  <Icon className="w-12 h-12 text-secondary-200 opacity-50" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Layout>
  );
};
