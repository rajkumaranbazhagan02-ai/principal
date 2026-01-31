import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Layout } from '../components/Layout';
import { Alert } from '../components/Alert';
import { Modal } from '../components/Modal';
import { Calendar as CalendarComponent } from '../components/Calendar';
import { Calendar, Trash2, CheckCircle, Clock, FileText, Plus, ChevronDown } from 'lucide-react';

export const MyAppointments = () => {
  const { user } = useAuth();
  const { appointments, cancelAppointment } = useData();
  const [alert, setAlert] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [selectedDateForDetails, setSelectedDateForDetails] = useState(null);

  const userAppointments = appointments.filter(apt => apt.userName === user?.username);
  const activeAppointments = userAppointments.filter(apt => apt.status === 'Active' || apt.status === 'Overridden');
  const completedAppointments = userAppointments.filter(apt => apt.status === 'Completed');
  const cancelledAppointments = userAppointments.filter(apt => apt.status === 'Cancelled');

  const handleCancelAppointment = (appointmentId) => {
    cancelAppointment(appointmentId);
    setAlert({
      type: 'success',
      message: 'Appointment cancelled successfully',
    });
    setSelectedAppointment(null);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Active':
        return <Calendar className="w-5 h-5 text-primary-600" />;
      case 'Overridden':
        return <Clock className="w-5 h-5 text-warning-600" />;
      case 'Completed':
        return <CheckCircle className="w-5 h-5 text-accent-600" />;
      case 'Cancelled':
        return <Trash2 className="w-5 h-5 text-danger-600" />;
      default:
        return <Calendar className="w-5 h-5" />;
    }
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

  const appointmentsOnDate = selectedDateForDetails
    ? userAppointments.filter(apt => apt.date === selectedDateForDetails)
    : [];

  const AppointmentDetailCard = ({ apt }) => (
    <div className={`appointment-${apt.status.toLowerCase()} p-5 rounded-xl border border-l-0 group hover:shadow-lg transition-all`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-primary-100 rounded-lg p-3">
              {getStatusIcon(apt.status)}
            </div>
            <div>
              <p className="font-bold text-secondary-900">
                {new Date(apt.date).toLocaleDateString('en-US', {
                  weekday: 'short',
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
              <p className="text-sm text-secondary-600 flex items-center gap-1 mt-1">
                <Clock className="w-4 h-4" />
                {apt.timeSlot}
              </p>
            </div>
          </div>
          <p className="text-secondary-700 text-sm">
            <span className="font-semibold">Purpose:</span> {apt.purpose}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {getStatusBadge(apt.status)}
          {apt.status === 'Active' && (
            <button
              onClick={() => setSelectedAppointment(apt)}
              className="btn btn-danger btn-sm"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <Layout role="user">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-secondary-900">My Appointments</h1>
            <p className="text-secondary-600 mt-2">View and manage all your appointments</p>
          </div>
          <Link to="/book-appointment" className="btn btn-primary hidden sm:inline-flex gap-2">
            <Plus className="w-5 h-5" />
            New Appointment
          </Link>
        </div>
      </div>

      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      {userAppointments.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-1">
            <CalendarComponent
              appointments={userAppointments}
              onDateSelect={setSelectedDateForDetails}
              selectedDate={selectedDateForDetails}
            />
          </div>

          {/* Appointments View */}
          <div className="lg:col-span-2">
            {selectedDateForDetails ? (
              <div className="animate-fade-in">
                {/* Date Header */}
                <div className="card mb-6 bg-gradient-to-r from-primary-500 to-accent-500 text-white">
                  <div className="card-body">
                    <button
                      onClick={() => setSelectedDateForDetails(null)}
                      className="text-primary-100 hover:text-white font-medium mb-3 flex items-center gap-1"
                    >
                      <ChevronDown className="w-4 h-4 rotate-90" />
                      Clear Filter
                    </button>
                    <h2 className="text-2xl font-bold">
                      {new Date(selectedDateForDetails).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </h2>
                    <p className="text-primary-100 mt-1">
                      {appointmentsOnDate.length} appointment{appointmentsOnDate.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                {/* Appointments for Selected Date */}
                {appointmentsOnDate.length > 0 ? (
                  <div className="space-y-4">
                    {appointmentsOnDate.map(apt => (
                      <AppointmentDetailCard key={apt.id} apt={apt} />
                    ))}
                  </div>
                ) : (
                  <div className="card">
                    <div className="card-body text-center py-12">
                      <Calendar className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
                      <p className="text-secondary-600">No appointments on this date</p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Active Appointments */}
                {activeAppointments.length > 0 && (
                  <div className="mb-8 animate-fade-in">
                    <div className="flex items-center gap-2 mb-5">
                      <div className="bg-primary-500 rounded-full px-4 py-2 text-white font-bold text-sm">
                        {activeAppointments.length}
                      </div>
                      <h2 className="text-2xl font-bold text-secondary-900">Active Appointments</h2>
                    </div>
                    <div className="space-y-4">
                      {activeAppointments.map(apt => (
                        <AppointmentDetailCard key={apt.id} apt={apt} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Completed Appointments */}
                {completedAppointments.length > 0 && (
                  <div className="mb-8 animate-fade-in">
                    <div className="flex items-center gap-2 mb-5">
                      <div className="bg-accent-500 rounded-full px-4 py-2 text-white font-bold text-sm">
                        {completedAppointments.length}
                      </div>
                      <h2 className="text-2xl font-bold text-secondary-900">Completed Appointments</h2>
                    </div>
                    <div className="space-y-4">
                      {completedAppointments.map(apt => (
                        <AppointmentDetailCard key={apt.id} apt={apt} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Cancelled Appointments */}
                {cancelledAppointments.length > 0 && (
                  <div className="mb-8 animate-fade-in">
                    <div className="flex items-center gap-2 mb-5">
                      <div className="bg-danger-500 rounded-full px-4 py-2 text-white font-bold text-sm">
                        {cancelledAppointments.length}
                      </div>
                      <h2 className="text-2xl font-bold text-secondary-900">Cancelled Appointments</h2>
                    </div>
                    <div className="space-y-4">
                      {cancelledAppointments.map(apt => (
                        <AppointmentDetailCard key={apt.id} apt={apt} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="card-body text-center py-16">
            <Calendar className="w-20 h-20 text-secondary-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-secondary-900 mb-2">No appointments yet</h3>
            <p className="text-secondary-600 mb-6">Start by booking your first appointment with the Principal's office.</p>
            <Link to="/book-appointment" className="btn btn-primary inline-flex gap-2">
              <Plus className="w-5 h-5" />
              Book Your First Appointment
            </Link>
          </div>
        </div>
      )}

      {/* Cancel Modal */}
      <Modal
        isOpen={!!selectedAppointment}
        onClose={() => setSelectedAppointment(null)}
        title="Cancel Appointment"
      >
        {selectedAppointment && (
          <div>
            <p className="text-gray-700 mb-4">
              Are you sure you want to cancel this appointment scheduled for{' '}
              <strong>
                {new Date(selectedAppointment.date).toLocaleDateString()} at{' '}
                {selectedAppointment.timeSlot}
              </strong>
              ?
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => handleCancelAppointment(selectedAppointment.id)}
                className="btn btn-danger flex-1"
              >
                Yes, Cancel It
              </button>
              <button
                onClick={() => setSelectedAppointment(null)}
                className="btn btn-secondary flex-1"
              >
                No, Keep It
              </button>
            </div>
          </div>
        )}
      </Modal>
    </Layout>
  );
};
