
import { Booking, BookingStatus, TimeSlot } from '../types';
import { PUBLIC_START_HOUR, PUBLIC_END_HOUR } from '../constants';

const STORAGE_KEY = 'devils_soccer_bookings';

export const getBookings = (): Booking[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveBooking = (booking: Booking): void => {
  const bookings = getBookings();
  bookings.push(booking);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
};

export const updateBookingStatus = (id: string, status: BookingStatus): void => {
  const bookings = getBookings();
  const index = bookings.findIndex(b => b.id === id);
  if (index !== -1) {
    bookings[index].status = status;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  }
};

export const deleteBooking = (id: string): void => {
  const bookings = getBookings();
  const filtered = bookings.filter(b => b.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const getAvailability = (date: string, terrainId: number): TimeSlot[] => {
  const bookings = getBookings();
  const dayBookings = bookings.filter(b => b.date === date && b.terrainId === terrainId && b.status !== BookingStatus.CANCELLED);
  
  const slots: TimeSlot[] = [];
  for (let hour = PUBLIC_START_HOUR; hour < PUBLIC_END_HOUR; hour++) {
    const timeStr = `${hour}:00`;
    const booking = dayBookings.find(b => b.startTime === timeStr);
    slots.push({
      time: timeStr,
      available: !booking,
      booking: booking
    });
  }
  return slots;
};

export const generateId = () => Math.random().toString(36).substr(2, 9).toUpperCase();
