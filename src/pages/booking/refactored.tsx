/* eslint-disable react-hooks/exhaustive-deps */
import type React from "react";
import { useState, useEffect, useRef } from "react";
import { Button, TextField, Checkbox } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

import { useStore } from "@/stores/useStore";
import { translations } from "@/lib/utils";
import Link from "next/link";
import { Check, AccessTime, CalendarMonth } from "@mui/icons-material";
import { formatDuration } from "@/lib/utils";
import Image from "next/image";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import { useAuth } from "@/stores/authStore";
import { useMe } from "@/hooks/useAuth";
import { useSlots, Slot } from "@/hooks/useSlots";
import { useCreateBooking, convertSlotsToBookingDetails } from "@/hooks/useBooking";
import { useCategories, getCategoryName, getCategoryDescription } from "@/hooks/useCategories";
import SlotSelector from "@/components/SlotSelector";

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSlots, setSelectedSlots] = useState<Slot[]>([]);
  const [totalDuration, setTotalDuration] = useState(0);

  // Reference to the steps section
  const stepsRef = useRef<HTMLDivElement>(null);

  // Get authenticated user
  const { user } = useAuth();
  const { data: userData } = useMe();

  const {
    language,
    selectedDate,
    selectDate,
    bookingDetails,
    updateBookingDetails,
    resetBooking,
  } = useStore() as {
    language: "en" | "vi";
    selectedDate: Date | null;
    selectDate: (date: Date | null) => void;
    bookingDetails: {
      name: string;
      phone: string;
      email: string;
      notes: string;
    };
    updateBookingDetails: (details: Partial<typeof bookingDetails>) => void;
    resetBooking: () => void;
  };

  // Fetch slots for selected date
  const { data: slotsData, isLoading: slotsLoading, error: slotsError } = useSlots({
    date: selectedDate || new Date(),
    includeInactive: false,
    enabled: !!selectedDate
  });

  // Create booking mutation
  const createBookingMutation = useCreateBooking();

  // Scroll to top of steps when step changes
  useEffect(() => {
    if (stepsRef.current) {
      stepsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [step]);

  // Pre-fill booking details with user information
  useEffect(() => {
    if (userData && !bookingDetails.name && !bookingDetails.phone) {
      updateBookingDetails({
        name: userData.full_name || "",
        phone: userData.phone || "",
      });
    }
  }, [userData, bookingDetails.name, bookingDetails.phone, updateBookingDetails]);

  // Calculate total duration when categories change
  useEffect(() => {
    const duration = selectedCategories.reduce((total, categoryId) => {
      const category = serviceCategories.find(cat => cat.id === categoryId);
      return total + (category?.duration || 0);
    }, 0);
    setTotalDuration(duration);
  }, [selectedCategories]);

  // Main service categories
  const serviceCategories = [
    {
      id: "eyelash",
      name: { en: "Eyelash Extensions", vi: "Nối Mi" },
      description: {
        en: "Enhance your eyes with our premium eyelash extensions. From classic to volume styles.",
        vi: "Làm nổi bật đôi mắt của bạn với dịch vụ nối mi cao cấp. Từ kiểu classic đến volume.",
      },
      duration: 90,
      price: { en: "From $50", vi: "Từ 500k" },
      image: "/images/services/eyelash/animelash.jpg",
    },
    {
      id: "eyebrow",
      name: { en: "Eyebrow Services", vi: "Dịch Vụ Lông Mày" },
      description: {
        en: "Perfect your brows with our professional eyebrow services including threading and tinting.",
        vi: "Hoàn thiện lông mày với dịch vụ chuyên nghiệp bao gồm nhổ và nhuộm.",
      },
      duration: 60,
      price: { en: "From $30", vi: "Từ 300k" },
      image: "/images/services/eyebrow/taodang.jpg",
    },
    {
      id: "nails",
      name: { en: "Nail Services", vi: "Dịch Vụ Nail" },
      description: {
        en: "Beautiful nails with our comprehensive nail services including gel, acrylic, and nail art.",
        vi: "Làm đẹp móng tay với dịch vụ nail toàn diện bao gồm gel, acrylic và nail art.",
      },
      duration: 120,
      price: { en: "From $40", vi: "Từ 400k" },
      image: "/images/services/nails/nails.jpg",
    },
  ];

  // Handle slot selection
  const handleSlotSelect = (slot: Slot) => {
    setSelectedSlots(prev => [...prev, slot]);
  };

  const handleSlotDeselect = (slot: Slot) => {
    setSelectedSlots(prev => prev.filter(s => s.slot_id !== slot.slot_id));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedCategories.length === 0 || selectedSlots.length === 0) {
      return;
    }

    // Prepare booking data for stored procedure
    const bookingData = {
      user_id: userData?.user_id || user?.id || "anonymous",
      booking_group_id: undefined,
      details: selectedCategories.flatMap(categoryId => 
        convertSlotsToBookingDetails(selectedSlots, categoryId)
      ),
      customer_info: {
        name: bookingDetails.name || userData?.full_name || user?.fullName || "",
        phone: bookingDetails.phone || userData?.phone || user?.phone || "",
        email: bookingDetails.email || "",
        notes: bookingDetails.notes
      }
    };

    createBookingMutation.mutate(bookingData, {
      onSuccess: () => {
        setBookingSuccess(true);
        resetBooking();
        setSelectedSlots([]);
        setSelectedCategories([]);
      }
    });
  };

  // Toggle category selection
  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  // Disable past dates and Sundays
  const disabledDays = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today || date.getDay() === 0;
  };

  if (bookingSuccess) {
    return (
      <ProtectedRoute>
        <div className="flex flex-col min-h-screen">
          <main className="flex-grow pt-24 bg-background text-foreground">
          <div className="container-custom py-20">
            <div className="max-w-md mx-auto text-center">
              <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check fontSize="small" className="mr-2 text-accent" />
              </div>
              <h1 className="heading-lg mb-4 text-accent">
                {translations.booking.success.title[language]}
              </h1>
              <p className="body-base text-muted-foreground mb-8">
                {translations.booking.success.message[language]}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  component={Link}
                  href="/"
                >
                  {translations.booking.success.button[language]}
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  component={Link}
                  href="/me"
                >
                  {language === "en"
                    ? "View My Bookings"
                    : "Xem Lịch Đặt Của Tôi"}
                </Button>
              </div>
            </div>
          </div>
          </main>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="flex flex-col min-h-screen">
        <main className="flex-grow pt-24 bg-background text-foreground">
          <div className="container-custom py-20">
            {/* Steps Progress */}
            <div ref={stepsRef} className="mb-8">
              <div className="flex items-center justify-center space-x-4">
                {[1, 2, 3].map((stepNumber) => (
                  <div
                    key={stepNumber}
                    className={`flex items-center ${
                      stepNumber < 3 ? "flex-1" : ""
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                        step >= stepNumber
                          ? "bg-accent text-white"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {stepNumber}
                    </div>
                    {stepNumber < 3 && (
                      <div
                        className={`flex-1 h-1 mx-4 ${
                          step > stepNumber
                            ? "bg-accent"
                            : "bg-muted"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step 1: Select Services */}
            {step === 1 && (
              <div>
                <h2 className="heading-sm mb-6">
                  {translations.booking.step1.title[language]}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {serviceCategories.map((category) => (
                    <div
                      key={category.id}
                      className="bg-gradient-to-br from-accent/8 to-accent/15 rounded-xl p-6 border border-accent/25 shadow-sm hover:shadow-md transition-all duration-200"
                    >
                      <div className="relative mb-4">
                        <Image
                          src={category.image}
                          alt={category.name[language]}
                          width={300}
                          height={200}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        <Checkbox
                          checked={selectedCategories.includes(category.id)}
                          onChange={() => toggleCategory(category.id)}
                          sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            backgroundColor: 'rgba(255, 255, 255, 0.9)',
                            borderRadius: '50%',
                            '&.Mui-checked': {
                              backgroundColor: 'var(--accent)',
                              color: 'white',
                            },
                          }}
                        />
                      </div>

                      <h3 className="font-semibold text-lg text-foreground mb-2">
                        {category.name[language]}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {category.description[language]}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {formatDuration(category.duration, language)}
                        </span>
                        <span className="font-semibold text-accent">
                          {category.price[language]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => setStep(2)}
                    disabled={selectedCategories.length === 0}
                  >
                    {translations.booking.buttons.continue[language]}
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Select Date and Time */}
            {step === 2 && (
              <div>
                <h2 className="heading-sm mb-6">
                  {translations.booking.step2.title[language]}
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  {/* Date Selection */}
                  <div className="bg-gradient-to-br from-accent/8 to-accent/15 rounded-xl p-6 border border-accent/25 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
                        <CalendarMonth className="text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-foreground">
                          {translations.booking.step2.date[language]}
                        </h3>
                      </div>
                    </div>

                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                      <DatePicker
                        value={selectedDate}
                        onChange={(date: Date | null) => selectDate(date)}
                        disablePast
                        shouldDisableDate={disabledDays}
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            variant: "outlined",
                            sx: {
                              '& .MuiOutlinedInput-root': {
                                backgroundColor: 'var(--background)',
                                borderRadius: '12px',
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                  borderColor: 'var(--accent)',
                                },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                  borderColor: 'var(--accent)',
                                },
                              },
                            },
                          },
                        }}
                      />
                    </LocalizationProvider>
                  </div>

                  {/* Time Slots */}
                  <div className="bg-gradient-to-br from-accent/8 to-accent/15 rounded-xl p-6 border border-accent/25 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
                        <AccessTime className="text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-foreground">
                          {translations.booking.step2.time[language]}
                        </h3>
                      </div>
                    </div>

                    <SlotSelector
                      slots={slotsData?.slots || []}
                      selectedSlots={selectedSlots}
                      onSlotSelect={handleSlotSelect}
                      onSlotDeselect={handleSlotDeselect}
                      isLoading={slotsLoading}
                      error={slotsError?.message}
                    />

                    {selectedSlots.length > 0 && (
                      <div className="mt-4 p-4 bg-background rounded-lg border border-accent/30 shadow-sm">
                        <p className="text-sm text-muted-foreground mb-2">
                          {language === "en" ? "Selected Slots" : "Khung giờ đã chọn"}
                        </p>
                        <div className="space-y-2">
                          {selectedSlots.map((slot) => (
                            <div key={slot.slot_id} className="flex items-center justify-between p-2 bg-accent/10 rounded-md text-sm">
                              <span>{slot.formatted_time}</span>
                              <button
                                onClick={() => handleSlotDeselect(slot)}
                                className="text-accent hover:text-accent-dark"
                              >
                                ✗
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Booking Summary Card */}
                {selectedDate && selectedSlots.length > 0 && (
                  <div className="mb-8 bg-gradient-to-r from-accent/12 to-accent/8 rounded-xl p-6 border border-accent/25 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
                        <span className="text-accent font-bold">📋</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-foreground">
                          {translations.booking.summary.title[language]}
                        </h3>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-accent/20 shadow-sm">
                        <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center">
                          <span className="text-xs text-accent font-bold">📅</span>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-medium">
                            {translations.booking.summary.date[language]}
                          </p>
                          <p className="font-semibold text-foreground">
                            {selectedDate?.toLocaleDateString(language === "en" ? "en-US" : "vi-VN")}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-accent/20 shadow-sm">
                        <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center">
                          <span className="text-xs text-accent font-bold">⏰</span>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-medium">
                            {language === "en" ? "Time" : "Giờ"}
                          </p>
                          <p className="font-semibold text-foreground">
                            {selectedSlots.map(slot => slot.formatted_time).join(', ')}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-accent/20 shadow-sm">
                        <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center">
                          <span className="text-xs text-accent font-bold">⏱</span>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-medium">
                            {language === "en" ? "Duration" : "Thời gian"}
                          </p>
                          <p className="font-semibold text-foreground">
                            {formatDuration(totalDuration, language)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between">
                  <Button variant="outlined" onClick={() => setStep(1)}>
                    {translations.booking.buttons.back[language]}
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => setStep(3)}
                    disabled={!selectedDate || selectedSlots.length === 0}
                  >
                    {translations.booking.buttons.continue[language]}
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Your Details */}
            {step === 3 && (
              <div>
                <h2 className="heading-sm mb-6">
                  {translations.booking.step3.title[language]}
                </h2>

                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-accent/8 to-accent/15 rounded-xl p-6 border border-accent/25 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
                          <span className="text-accent font-bold">👤</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg text-foreground">
                            {translations.booking.step3.fullName[language]}
                          </h3>
                        </div>
                      </div>
                      <TextField
                        id="name"
                        value={bookingDetails.name}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          updateBookingDetails({ name: e.target.value })
                        }
                        required
                        fullWidth
                        variant="outlined"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: 'var(--background)',
                            borderRadius: '12px',
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'var(--accent)',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'var(--accent)',
                            },
                          },
                        }}
                      />
                    </div>

                    <div className="bg-gradient-to-br from-accent/8 to-accent/15 rounded-xl p-6 border border-accent/25 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
                          <span className="text-accent font-bold">📞</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg text-foreground">
                            {translations.booking.step3.phone[language]}
                          </h3>
                        </div>
                      </div>
                      <TextField
                        id="phone"
                        type="tel"
                        value={bookingDetails.phone}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          updateBookingDetails({ phone: e.target.value })
                        }
                        required
                        fullWidth
                        variant="outlined"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: 'var(--background)',
                            borderRadius: '12px',
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'var(--accent)',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'var(--accent)',
                            },
                          },
                        }}
                      />
                    </div>

                    <div className="bg-gradient-to-br from-accent/8 to-accent/15 rounded-xl p-6 border border-accent/25 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
                          <span className="text-accent font-bold">📧</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg text-foreground">
                            {translations.booking.step3.email[language]}
                          </h3>
                        </div>
                      </div>
                      <TextField
                        id="email"
                        type="email"
                        value={bookingDetails.email}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          updateBookingDetails({ email: e.target.value })
                        }
                        fullWidth
                        variant="outlined"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: 'var(--background)',
                            borderRadius: '12px',
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'var(--accent)',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'var(--accent)',
                            },
                          },
                        }}
                      />
                    </div>

                    <div className="bg-gradient-to-br from-accent/8 to-accent/15 rounded-xl p-6 border border-accent/25 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
                          <span className="text-accent font-bold">📝</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg text-foreground">
                            {translations.booking.step3.notes[language]}
                          </h3>
                        </div>
                      </div>
                      <TextField
                        id="notes"
                        multiline
                        rows={4}
                        value={bookingDetails.notes}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          updateBookingDetails({ notes: e.target.value })
                        }
                        fullWidth
                        variant="outlined"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: 'var(--background)',
                            borderRadius: '12px',
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'var(--accent)',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'var(--accent)',
                            },
                          },
                        }}
                      />
                    </div>
                  </div>

                  {/* Final Booking Summary */}
                  {selectedCategories.length > 0 &&
                    selectedDate &&
                    selectedSlots.length > 0 && (
                      <div className="bg-gradient-to-r from-accent/12 to-accent/8 rounded-xl p-6 border border-accent/25 shadow-sm mb-8">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
                            <span className="text-accent font-bold">📋</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg text-foreground">
                              {translations.booking.summary.title[language]}
                            </h3>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-accent/20 shadow-sm">
                            <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center">
                              <span className="text-xs text-accent font-bold">🎯</span>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground font-medium">
                                {translations.booking.summary.services[language]}
                              </p>
                              <p className="font-semibold text-foreground">
                                {selectedCategories
                                  .map(
                                    (categoryId) =>
                                      serviceCategories.find((c) => c.id === categoryId)
                                        ?.name[language]
                                  )
                                  .join(", ")}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-accent/20 shadow-sm">
                            <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center">
                              <span className="text-xs text-accent font-bold">📅</span>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground font-medium">
                                {translations.booking.summary.date[language]}
                              </p>
                              <p className="font-semibold text-foreground">
                                {selectedDate?.toLocaleDateString(language === "en" ? "en-US" : "vi-VN")}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-accent/20 shadow-sm">
                            <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center">
                              <span className="text-xs text-accent font-bold">⏰</span>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground font-medium">
                                {language === "en" ? "Time" : "Giờ"}
                              </p>
                              <p className="font-semibold text-foreground">
                                {selectedSlots.map(slot => slot.formatted_time).join(', ')}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-accent/20 shadow-sm">
                            <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center">
                              <span className="text-xs text-accent font-bold">⏱</span>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground font-medium">
                                {language === "en" ? "Duration" : "Thời gian"}
                              </p>
                              <p className="font-semibold text-foreground">
                                {formatDuration(totalDuration, language)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                  <div className="flex justify-between">
                    <Button variant="outlined" onClick={() => setStep(2)}>
                      {translations.booking.buttons.back[language]}
                    </Button>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      disabled={createBookingMutation.isPending}
                    >
                      {createBookingMutation.isPending
                        ? translations.booking.buttons.creating[language]
                        : translations.booking.buttons.confirm[language]}
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
} 