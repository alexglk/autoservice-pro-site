import { create } from 'zustand';

interface BookingState {
  isOpen: boolean;
  preselectedServiceId: string | null;
  openBooking: (serviceId?: string | null) => void;
  closeBooking: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  isOpen: false,
  preselectedServiceId: null,
  openBooking: (serviceId) => set({ isOpen: true, preselectedServiceId: serviceId ?? null }),
  closeBooking: () => set({ isOpen: false }),
}));
