import React, { createContext, useState, useContext, useEffect } from 'react';

const DataContext = createContext(null);

// Mock initial appointments data
const INITIAL_APPOINTMENTS = [
  {
    id: '1',
    userName: 'John Doe',
    userRole: 'Student',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 1).toISOString().split('T')[0],
    timeSlot: '10:00-10:15',
    purpose: 'Course enrollment discussion',
    status: 'Active',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    userName: 'Jane Smith',
    userRole: 'Staff',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 2).toISOString().split('T')[0],
    timeSlot: '14:00-14:15',
    purpose: 'Budget allocation meeting',
    status: 'Active',
    createdAt: new Date().toISOString(),
  },
];

// Available time slots
const TIME_SLOTS = [
  '10:00-10:15',
  '10:15-10:30',
  '10:30-10:45',
  '10:45-11:00',
  '11:00-11:15',
  '11:15-11:30',
  '14:00-14:15',
  '14:15-14:30',
  '14:30-14:45',
  '14:45-15:00',
  '15:00-15:15',
  '15:15-15:30',
];

export const DataProvider = ({ children }) => {
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [blockedSlots, setBlockedSlots] = useState({});

  // Load data from localStorage on mount
  useEffect(() => {
    const savedAppointments = localStorage.getItem('appointments');
    const savedBlockedSlots = localStorage.getItem('blockedSlots');
    
    if (savedAppointments) {
      setAppointments(JSON.parse(savedAppointments));
    }
    if (savedBlockedSlots) {
      setBlockedSlots(JSON.parse(savedBlockedSlots));
    }
  }, []);

  // Save appointments to localStorage
  useEffect(() => {
    localStorage.setItem('appointments', JSON.stringify(appointments));
  }, [appointments]);

  // Save blocked slots to localStorage
  useEffect(() => {
    localStorage.setItem('blockedSlots', JSON.stringify(blockedSlots));
  }, [blockedSlots]);

  // Check and update appointment statuses based on time
  const updateAppointmentStatus = () => {
    const now = new Date();
    const updatedAppointments = appointments.map(apt => {
      if (apt.status !== 'Completed' && apt.status !== 'Cancelled') {
        const [date, time] = [apt.date, apt.timeSlot];
        const [startHour, startMin] = time.split('-')[0].split(':').map(Number);
        const appointmentTime = new Date(date + 'T' + startHour.toString().padStart(2, '0') + ':' + startMin.toString().padStart(2, '0') + ':00');
        
        if (now > appointmentTime) {
          return { ...apt, status: 'Completed' };
        }
      }
      return apt;
    });
    
    if (JSON.stringify(updatedAppointments) !== JSON.stringify(appointments)) {
      setAppointments(updatedAppointments);
    }
  };

  // Run status check periodically
  useEffect(() => {
    updateAppointmentStatus();
    const interval = setInterval(updateAppointmentStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [appointments]);

  const addAppointment = (newAppointment) => {
    const appointment = {
      ...newAppointment,
      id: Date.now().toString(),
      status: 'Active',
      createdAt: new Date().toISOString(),
    };
    setAppointments([...appointments, appointment]);
    return appointment;
  };

  const cancelAppointment = (appointmentId) => {
    setAppointments(
      appointments.map(apt =>
        apt.id === appointmentId ? { ...apt, status: 'Cancelled' } : apt
      )
    );
  };

  const overrideAppointment = (appointmentId) => {
    setAppointments(
      appointments.map(apt =>
        apt.id === appointmentId ? { ...apt, status: 'Overridden' } : apt
      )
    );
  };

  const toggleBlockSlot = (date, timeSlot) => {
    const key = `${date}-${timeSlot}`;
    setBlockedSlots(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const isSlotBooked = (date, timeSlot) => {
    return appointments.some(
      apt => apt.date === date && apt.timeSlot === timeSlot && 
      (apt.status === 'Active' || apt.status === 'Overridden')
    );
  };

  const isSlotBlocked = (date, timeSlot) => {
    const key = `${date}-${timeSlot}`;
    return blockedSlots[key] || false;
  };

  const getAppointmentsForUser = (username) => {
    return appointments.filter(apt => apt.userName === username);
  };

  const canOverrideAppointment = (appointment) => {
    const [date, time] = [appointment.date, appointment.timeSlot];
    const [startHour, startMin] = time.split('-')[0].split(':').map(Number);
    const appointmentTime = new Date(date + 'T' + startHour.toString().padStart(2, '0') + ':' + startMin.toString().padStart(2, '0') + ':00');
    const now = new Date();
    const diffMinutes = (appointmentTime - now) / (1000 * 60);
    return diffMinutes > 15;
  };

  return (
    <DataContext.Provider
      value={{
        appointments,
        blockedSlots,
        addAppointment,
        cancelAppointment,
        overrideAppointment,
        toggleBlockSlot,
        isSlotBooked,
        isSlotBlocked,
        getAppointmentsForUser,
        canOverrideAppointment,
        TIME_SLOTS,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};
