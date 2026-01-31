import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Layout } from '../components/Layout';
import { Alert } from '../components/Alert';
import { Modal } from '../components/Modal';
import { Calendar as CalendarComponent } from '../components/Calendar';
import { Users, Filter, Trash2, AlertCircle, Search, ChevronDown, Clock } from 'lucide-react';

export const AllAppointments = () => {
  const { appointments, cancelAppointment, overrideAppointment, canOverrideAppointment } = useData();
  const [alert, setAlert] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterRole, setFilterRole] = useState('All');
  const [selectedDateForView, setSelectedDateForView] = useState(null);

  const filteredAppointments = appointments.filter(apt => {
    const statusMatch = filterStatus === 'All' || apt.status === filterStatus;
    const roleMatch = filterRole === 'All' || apt.userRole === filterRole;
    const searchMatch = 
      apt.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.purpose.toLowerCase().includes(searchTerm.toLowerCase());
    const dateMatch = !selectedDateForView || apt.date === selectedDateForView;
    return statusMatch && roleMatch && searchMatch && dateMatch;
  });

  const handleCancel = (appointmentId) => {
    cancelAppointment(appointmentId);
    setAlert({
      type: 'success',
      message: 'Appointment cancelled successfully',
    });
    setSelectedAppointment(null);
  };

  const handleOverride = (appointmentId) => {
    overrideAppointment(appointmentId);
    setAlert({
      type: 'warning',
      message: 'Appointment overridden. User will be notified.',
    });
    setSelectedAppointment(null);
  };

  const getStatusBadge = (status) => {
    const badgeClass = {
      Active: 'badge-info',
      Completed: 'badge-success',
      Cancelled: 'badge-danger',
      Overridden: 'badge-warning',
    }[status] || 'badge-secondary';

    return <span className={`badge ${badgeClass}`}>{status}</span>;
  };

  const appointmentsOnDate = selectedDateForView
    ? appointments.filter(apt => apt.date === selectedDateForView)
    : [];

  return (
    <Layout role="admin">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900">All Appointments</h1>
        <p className="text-secondary-600 mt-2">Manage and review all system appointments</p>
      </div>

      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-1">
          <CalendarComponent
            appointments={appointments}
            onDateSelect={setSelectedDateForView}
            selectedDate={selectedDateForView}
          />
        </div>

        {/* Appointments List */}
        <div className="lg:col-span-2">
          {/* Filters */}
          <div className="card mb-6">
            <div className="card-body">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Search */}
                <div>
                  <label className="flex items-center gap-2 font-semibold text-secondary-900 mb-2">
                    <Search className="w-4 h-4 text-primary-500" />
                    Search
                  </label>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name or purpose..."
                    className="border-2 border-secondary-300"
                  />
                </div>

                {/* Status Filter */}
                <div>
                  <label htmlFor="status-filter" className="flex items-center gap-2 font-semibold text-secondary-900 mb-2">
                    <Filter className="w-4 h-4 text-primary-500" />
                    Status
                  </label>
                  <select
                    id="status-filter"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="border-2 border-secondary-300 cursor-pointer"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                    <option value="Overridden">Overridden</option>
                  </select>
                </div>

                {/* Role Filter */}
                <div>
                  <label htmlFor="role-filter" className="flex items-center gap-2 font-semibold text-secondary-900 mb-2">
                    <Users className="w-4 h-4 text-primary-500" />
                    Role
                  </label>
                  <select
                    id="role-filter"
                    value={filterRole}
                    onChange={(e) => setFilterRole(e.target.value)}
                    className="border-2 border-secondary-300 cursor-pointer"
                  >
                    <option value="All">All Roles</option>
                    <option value="Student">Student</option>
                    <option value="Staff">Staff</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Date Header (if selected) */}
          {selectedDateForView && (
            <div className="card mb-6 bg-gradient-to-r from-primary-500 to-accent-500 text-white animate-fade-in">
              <div className="card-body">
                <button
                  onClick={() => setSelectedDateForView(null)}
                  className="text-primary-100 hover:text-white font-medium mb-3 flex items-center gap-1"
                >
                  <ChevronDown className="w-4 h-4 rotate-90" />
                  Show All Dates
                </button>
                <h2 className="text-2xl font-bold">
                  {new Date(selectedDateForView).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </h2>
                <p className="text-primary-100 mt-1">
                  {appointmentsOnDate.length} total appointment{appointmentsOnDate.length !== 1 ? 's' : ''} |
                  {filteredAppointments.length} matching your filters
                </p>
              </div>
            </div>
          )}

          {/* Appointments Table */}
          <div className="card">
            <div className="card-header">
              <h2 className="text-lg font-bold text-secondary-900">
                {filteredAppointments.length} Appointments Found
              </h2>
            </div>
            <div className="card-body">
              {filteredAppointments.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Role</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Purpose</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAppointments.map(apt => (
                        <tr key={apt.id}>
                          <td className="font-semibold">{apt.userName}</td>
                          <td>
                            <span className={`badge ${apt.userRole === 'Student' ? 'badge-info' : 'badge-secondary'}`}>
                              {apt.userRole}
                            </span>
                          </td>
                          <td>{new Date(apt.date).toLocaleDateString()}</td>
                          <td className="font-medium flex items-center gap-1">
                            <Clock className="w-4 h-4 text-secondary-500" />
                            {apt.timeSlot}
                          </td>
                          <td className="max-w-xs truncate text-secondary-700">{apt.purpose}</td>
                          <td>{getStatusBadge(apt.status)}</td>
                          <td>
                            <button
                              onClick={() => setSelectedAppointment(apt)}
                              className="btn btn-outline btn-sm"
                            >
                              Actions
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <AlertCircle className="w-12 h-12 text-secondary-300 mx-auto mb-3" />
                  <p className="text-secondary-600">No appointments found matching your filters</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Modal */}
      <Modal
        isOpen={!!selectedAppointment}
        onClose={() => setSelectedAppointment(null)}
        title="Appointment Actions"
      >
        {selectedAppointment && (
          <div>
            <div className="mb-6 p-4 bg-secondary-50 rounded-lg border border-secondary-200">
              <p className="mb-2">
                <span className="font-semibold text-secondary-900">{selectedAppointment.userName}</span>
                <span className="text-secondary-600 ml-2">({selectedAppointment.userRole})</span>
              </p>
              <p className="text-sm text-secondary-700 mb-1 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {new Date(selectedAppointment.date).toLocaleDateString()} at {selectedAppointment.timeSlot}
              </p>
              <p className="text-sm text-secondary-600">
                Purpose: {selectedAppointment.purpose}
              </p>
            </div>

            <div className="space-y-3">
              {selectedAppointment.status === 'Active' && (
                <>
                  {canOverrideAppointment(selectedAppointment) && (
                    <button
                      onClick={() => handleOverride(selectedAppointment.id)}
                      className="btn w-full bg-warning-500 hover:bg-warning-600 text-white"
                    >
                      <AlertCircle className="w-4 h-4" />
                      Override Appointment
                    </button>
                  )}
                  <button
                    onClick={() => handleCancel(selectedAppointment.id)}
                    className="btn btn-danger w-full"
                  >
                    <Trash2 className="w-4 h-4" />
                    Cancel Appointment
                  </button>
                </>
              )}

              {selectedAppointment.status !== 'Active' && (
                <p className="text-secondary-600 text-center py-4">
                  No actions available for {selectedAppointment.status.toLowerCase()} appointments
                </p>
              )}

              <button
                onClick={() => setSelectedAppointment(null)}
                className="btn btn-secondary w-full"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </Layout>
  );
};
