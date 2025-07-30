import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ServiceCategory } from "@/types";

export type Theme = "light" | "dark";
export type Language = "en" | "vi";
interface StoreState {
  // UI State
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;

  // Language and Theme
  language: Language;
  setLanguage: (language: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;

  // Service Filters
  selectedCategory: ServiceCategory | "all";
  setSelectedCategory: (category: ServiceCategory | "all") => void;

  // Booking State
  selectedServiceCategory: ServiceCategory | null;
  selectedDate: Date | null;
  selectedTime: string | null;
  bookingDetails: {
    name: string;
    email: string;
    phone: string;
    notes: string;
  };

  // Actions
  selectServiceCategory: (category: ServiceCategory | null) => void;
  selectDate: (date: Date | null) => void;
  selectTime: (time: string | null) => void;
  updateBookingDetails: (
    details: Partial<StoreState["bookingDetails"]>
  ) => void;
  resetBooking: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      // UI State
      mobileMenuOpen: false,
      setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),

      // Language and Theme
      language: "vi",
      setLanguage: (language) => set({ language }),
      theme: "light",
      setTheme: (theme) => set({ theme }),

      // Service Filters
      selectedCategory: "all",
      setSelectedCategory: (category) => set({ selectedCategory: category }),

      // Booking State
      selectedServiceCategory: null,
      selectedDate: null,
      selectedTime: null,
      bookingDetails: {
        name: "",
        email: "",
        phone: "",
        notes: "",
      },

      // Actions
      selectServiceCategory: (category) =>
        set({ selectedServiceCategory: category }),
      selectDate: (date) => set({ selectedDate: date }),
      selectTime: (time) => set({ selectedTime: time }),
      updateBookingDetails: (details) =>
        set((state) => ({
          bookingDetails: { ...state.bookingDetails, ...details },
        })),
      resetBooking: () =>
        set({
          selectedServiceCategory: null,
          selectedDate: null,
          selectedTime: null,
          bookingDetails: {
            name: "",
            email: "",
            phone: "",
            notes: "",
          },
        }),
    }),
    {
      name: "hanie-studio-store",
      partialize: (state) => ({
        language: state.language,
        theme: state.theme,
      }),
    }
  )
);
