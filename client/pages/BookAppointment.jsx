import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Layout } from '../components/Layout';
import { Alert } from '../components/Alert';
import { Calendar as CalendarComponent } from '../components/Calendar';
import { Calendar, Clock, FileText, ArrowLeft, Send, CheckCircle } from 'lucide-react';

export const BookAppointment = () => {
  const { user } = useAuth();
  const { addAppointment, appointments, isSlotBooked, isSlotBlocked, TIME_SLOTS } = useData();
  const navigate = useNavigate();

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [purpose, setPurpose] = useState('');
  const [alert, setAlert] = useState(null);

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    return maxDate.toISOString().split('T')[0];
  };

  const handleDateSelect = (dateStr) => {
    setSelectedDate(dateStr);
    setSelectedSlot(''); // Reset slot when date changes
  };

  const handleBookAppointment = (e) => {
    e.preventDefault();

    if (!selectedDate) {
      setAlert({ type: 'error', message: 'Please select a date from the calendar' });
      return;
    }

    if (!selectedSlot) {
      setAlert({ type: 'error', message: 'Please select a time slot' });
      return;
    }

    if (!purpose.trim()) {
      setAlert({ type: 'error', message: 'Please provide the purpose of your appointment' });
      return;
    }

    addAppointment({
      userName: user?.username,
      userRole: user?.role,
      date: selectedDate,
      timeSlot: selectedSlot,
      purpose: purpose.trim(),
    });

    setAlert({
      type: 'success',
      message: 'Appointment booked successfully!',
    });

    setSelectedDate('');
    setSelectedSlot('');
    setPurpose('');

    setTimeout(() => {
      navigate('/my-appointments');
    }, 2000);
  };

  const displayDate = selectedDate
    ? new Date(selectedDate).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Select a date';

  return (
    <Layout role="user">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </button>
        <h1 className="text-3xl font-bold text-secondary-900">Book an Appointment</h1>
        <p className="text-secondary-600 mt-2">Schedule a meeting with the Principal's office</p>
      </div>

      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
          autoClose={alert.type === 'success'}
          duration={2000}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-1">
          <CalendarComponent
            appointments={appointments.filter(apt => apt.status === 'Active' || apt.status === 'Overridden')}
            onDateSelect={handleDateSelect}
            selectedDate={selectedDate}
            minDate={getMinDate()}
            maxDate={getMaxDate()}
          />
        </div>

        {/* Booking Form */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="card-body">
              <form onSubmit={handleBookAppointment} className="space-y-6">
                {/* Selected Date Info */}
                <div className="bg-primary-50 border-l-4 border-primary-500 rounded-lg p-4">
                  <p className="text-sm text-primary-600 mb-1">Selected Date</p>
                  <p className="text-2xl font-bold text-primary-900">{displayDate}</p>
                </div>

                {/* Time Slot Selection */}
                {selectedDate && (
                  <div className="animate-fade-in">
                    <label className="flex items-center gap-2 font-semibold text-secondary-900 mb-4">
                      <Clock className="w-5 h-5 text-primary-500" />
                      Select Time Slot (15 min slots)
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                      {TIME_SLOTS.map(slot => {
                        const isBooked = isSlotBooked(selectedDate, slot);
                        const isBlocked = isSlotBlocked(selectedDate, slot);
                        const isDisabled = isBooked || isBlocked;
                        const isSelected = selectedSlot === slot;

                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => !isDisabled && setSelectedSlot(slot)}
                            disabled={isDisabled}
                            className={`py-3 px-2 rounded-lg font-semibold transition-all duration-200 text-sm ${
                              isSelected
                                ? 'ring-2 ring-primary-500 ring-offset-2 bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg'
                                : isBlocked
                                ? 'slot-blocked'
                                : isBooked
                                ? 'slot-booked'
                                : 'slot-available'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Purpose */}
                <div>
                  <label htmlFor="purpose" className="flex items-center gap-2 font-semibold text-secondary-900 mb-3">
                    <FileText className="w-5 h-5 text-primary-500" />
                    Purpose of Appointment
                  </label>
                  <textarea
                    id="purpose"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    placeholder="Describe the purpose of your appointment... (minimum 10 characters)"
                    rows="6"
                    className="border-2 border-secondary-300 resize-none"
                  />
                  <p className="text-sm text-secondary-500 mt-2">
                    {purpose.length} characters
                  </p>
                </div>

                {/* Submit Buttons */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={!selectedDate || !selectedSlot || purpose.trim().length < 10}
                    className="btn btn-primary flex-1 group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Book Appointment
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/dashboard')}
                    className="btn btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Slot Legend */}
          <div className="card mt-6 bg-secondary-50">
            <div className="card-body">
              <h4 className="font-bold text-secondary-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary-500" />
                Time Slot Information
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white border-2 border-accent-300 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-accent-600" />
                  </div>
                  <div>
                    <p className="font-medium text-secondary-900">Available</p>
                    <p className="text-secondary-600">Ready to book</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary-100 border-2 border-secondary-300 rounded-lg opacity-50"></div>
                  <div>
                    <p className="font-medium text-secondary-900">Booked</p>
                    <p className="text-secondary-600">Already scheduled</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-danger-100 border-2 border-danger-300 rounded-lg opacity-50"></div>
                  <div>
                    <p className="font-medium text-secondary-900">Blocked</p>
                    <p className="text-secondary-600">Admin restricted</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};
