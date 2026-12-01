import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Booking {
  id: string;
  hotelId: number;
  hotelTitle: string;
  hotelImage: string;
  roomId: number;
  roomTitle: string;
  checkIn: string;
  checkOut: string;
  checkInTime: string;
  guests: string;
  price: number;
}

interface BookingState {
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  removeBooking: (id: string) => void;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set) => ({
      bookings: [],
      addBooking: (booking) =>
        set((s) => ({ bookings: [booking, ...s.bookings] })),
      removeBooking: (id) =>
        set((s) => ({ bookings: s.bookings.filter((b) => b.id !== id) })),
    }),
    { name: 'bookings-storage' }
  )
);
