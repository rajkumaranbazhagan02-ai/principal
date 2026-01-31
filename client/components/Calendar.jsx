import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

export const Calendar = ({ 
  appointments = [], 
  onDateSelect = () => {}, 
  selectedDate = null,
  minDate = null,
  maxDate = null,
  showAppointmentIndicators = true 
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getAppointmentCount = (dateStr) => {
    return appointments.filter(apt => apt.date === dateStr).length;
  };

  const hasAppointment = (dateStr) => {
    return getAppointmentCount(dateStr) > 0;
  };

  const isDateDisabled = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (date < today) return true;
    if (minDate && date < new Date(minDate)) return true;
    if (maxDate && date > new Date(maxDate)) return true;
    
    return false;
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const handleDateClick = (day) => {
    const dateStr = formatDateStr(new Date(currentDate.getFullYear(), currentDate.getMonth(), day));
    if (!isDateDisabled(dateStr)) {
      onDateSelect(dateStr);
    }
  };

  const formatDateStr = (date) => {
    return date.toISOString().split('T')[0];
  };

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = [];

  // Empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day);
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="card">
      <div className="card-body">
        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-secondary-900 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-primary-500" />
            {monthName}
          </h3>
          <div className="flex gap-2">
            <button
              onClick={previousMonth}
              className="btn btn-secondary btn-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextMonth}
              className="btn btn-secondary btn-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-2 mb-4">
          {weekDays.map(day => (
            <div
              key={day}
              className="text-center font-semibold text-secondary-600 py-2 text-sm"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="aspect-square" />;
            }

            const dateStr = formatDateStr(new Date(currentDate.getFullYear(), currentDate.getMonth(), day));
            const isSelected = selectedDate === dateStr;
            const isDisabled = isDateDisabled(dateStr);
            const appointmentCount = getAppointmentCount(dateStr);
            const hasApt = appointmentCount > 0;

            return (
              <button
                key={day}
                onClick={() => handleDateClick(day)}
                disabled={isDisabled}
                className={`aspect-square p-2 rounded-lg font-semibold text-sm transition-all duration-200 relative group ${
                  isSelected
                    ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg ring-2 ring-primary-300'
                    : hasApt && !isDisabled
                    ? 'bg-accent-50 border-2 border-accent-400 text-accent-900 hover:bg-accent-100'
                    : isDisabled
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white border-2 border-gray-200 text-secondary-900 hover:border-primary-300 hover:bg-primary-50 cursor-pointer'
                }`}
              >
                <div className="flex flex-col items-center justify-center h-full">
                  <span>{day}</span>
                  {hasApt && !isDisabled && (
                    <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-accent-500 rounded-full mt-0.5"></span>
                  )}
                </div>
                
                {/* Tooltip with appointment count */}
                {hasApt && !isDisabled && (
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-secondary-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                    {appointmentCount} appointment{appointmentCount > 1 ? 's' : ''}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 pt-4 border-t border-secondary-200 flex flex-wrap gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-accent-400 rounded"></div>
            <span className="text-secondary-600">Has appointments</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary-500 rounded"></div>
            <span className="text-secondary-600">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-100 rounded"></div>
            <span className="text-secondary-600">Unavailable</span>
          </div>
        </div>
      </div>
    </div>
  );
};
