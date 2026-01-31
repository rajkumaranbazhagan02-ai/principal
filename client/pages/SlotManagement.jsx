import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Layout } from '../components/Layout';
import { Alert } from '../components/Alert';
import { Calendar, Lock, Unlock, AlertCircle } from 'lucide-react';

export const SlotManagement = () => {
  const { blockedSlots, toggleBlockSlot, TIME_SLOTS } = useData();
  const [selectedDate, setSelectedDate] = useState('');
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

  const handleToggleSlot = (slot) => {
    toggleBlockSlot(selectedDate, slot);
    const isBlocking = !blockedSlots[`${selectedDate}-${slot}`];
    setAlert({
      type: 'success',
      message: isBlocking
        ? `✓ Slot ${slot} has been blocked`
        : `✓ Slot ${slot} has been unblocked`,
    });
  };

  const isSlotBlocked = (slot) => {
    return blockedSlots[`${selectedDate}-${slot}`] || false;
  };

  const getBlockedCount = () => {
    if (!selectedDate) return 0;
    return TIME_SLOTS.filter(slot => isSlotBlocked(slot)).length;
  };

  const getAvailableCount = () => {
    if (!selectedDate) return 0;
    return TIME_SLOTS.length - getBlockedCount();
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
    <Layout role="admin">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900">Slot Management</h1>
        <p className="text-secondary-600 mt-2">Block or unblock time slots for appointments</p>
      </div>

      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      {/* Date Selection */}
      <div className="card mb-8">
        <div className="card-header">
          <h2 className="text-lg font-bold text-secondary-900 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary-500" />
            Select Date
          </h2>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="slot-date" className="font-semibold text-secondary-900 mb-3 block">
                Choose a date to manage slots
              </label>
              <input
                id="slot-date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={getMinDate()}
                max={getMaxDate()}
                className="border-2 border-secondary-300"
              />
              <p className="text-sm text-secondary-500 mt-2">
                Select a date between tomorrow and 30 days from now
              </p>
            </div>

            {selectedDate && (
              <div className="flex flex-col justify-center">
                <div className="bg-primary-50 rounded-lg p-6 border-l-4 border-primary-500">
                  <p className="text-sm text-primary-600 mb-1">Selected Date</p>
                  <p className="text-2xl font-bold text-primary-900 mb-4">{displayDate}</p>
                  <div className="flex gap-4">
                    <div>
                      <p className="text-sm text-primary-600">Available</p>
                      <p className="text-xl font-bold text-accent-600">{getAvailableCount()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-primary-600">Blocked</p>
                      <p className="text-xl font-bold text-danger-600">{getBlockedCount()}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Slot Management */}
      {selectedDate && (
        <div className="card animate-fade-in">
          <div className="card-header">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-secondary-900">
                Time Slots for {displayDate}
              </h2>
              <span className="bg-danger-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                {getBlockedCount()} Blocked
              </span>
            </div>
          </div>

          <div className="card-body">
            <p className="text-secondary-600 mb-6 flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
              <span>Click on any slot to toggle between blocked and available. Blocked slots cannot be selected by users.</span>
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {TIME_SLOTS.map(slot => {
                const isBlocked = isSlotBlocked(slot);

                return (
                  <button
                    key={slot}
                    onClick={() => handleToggleSlot(slot)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-between border-2 ${
                      isBlocked
                        ? 'slot-blocked bg-danger-100 border-danger-300 hover:border-danger-400'
                        : 'slot-available bg-accent-50 border-accent-300 hover:border-accent-400 hover:bg-accent-100'
                    }`}
                  >
                    <span className="text-sm">{slot}</span>
                    {isBlocked ? (
                      <Lock className="w-4 h-4 text-danger-600 ml-2" />
                    ) : (
                      <Unlock className="w-4 h-4 text-accent-600 ml-2" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="card-footer">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-secondary-600">Total Slots</p>
                <p className="text-2xl font-bold text-secondary-900">{TIME_SLOTS.length}</p>
              </div>
              <div>
                <p className="text-sm text-secondary-600">Available</p>
                <p className="text-2xl font-bold text-accent-600">{getAvailableCount()}</p>
              </div>
              <div>
                <p className="text-sm text-secondary-600">Blocked</p>
                <p className="text-2xl font-bold text-danger-600">{getBlockedCount()}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {!selectedDate && (
        <div className="card">
          <div className="card-body text-center py-16">
            <Calendar className="w-20 h-20 text-secondary-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-secondary-900 mb-2">Select a date to begin</h3>
            <p className="text-secondary-600">Choose a date above to manage its time slots</p>
          </div>
        </div>
      )}
    </Layout>
  );
};
