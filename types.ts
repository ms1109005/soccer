
export enum BookingStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  BLOCKED = 'BLOCKED'
}

export interface Booking {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  date: string; // ISO format
  startTime: string; // "16:00"
  endTime: string; // "17:00"
  terrainId: number;
  status: BookingStatus;
  totalPrice: number;
  paymentMethod: string;
  createdAt: string;
}

export interface Terrain {
  id: number;
  name: string;
  type: string;
  description: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
  booking?: Booking;
}
