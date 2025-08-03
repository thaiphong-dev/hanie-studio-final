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

  // Fetch categories from database
  const { data: categoriesData } = useCategories();

  // Fetch slots for selected date (including disabled ones for better UX)
  const { data: slotsData, isLoading: slotsLoading, error: slotsError } = useSlots({
    date: selectedDate || new Date(),
    includeInactive: true,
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
    if (categoriesData?.categories) {
      const duration = selectedCategories.reduce((total, categoryId) => {
        const category = categoriesData.categories.find(cat => cat.id === categoryId);
        return total + (category?.duration || 0);
      }, 0);
      setTotalDuration(duration);
    }
  }, [selectedCategories, categoriesData]);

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
        <div className="container-custom py-16">
          <div className="max-w-[1200px] mx-auto">
            <h1 className="heading-lg text-center mb-10">
              {translations.booking.title[language]}
            </h1>

            {/* Booking Steps - Reference added here */}
            <div ref={stepsRef} className="flex justify-between mb-12 relative">
              <div className="absolute top-[30%] left-0 right-0 h-0.5 bg-border -translate-y-1/2 z-0"></div>

              <div
                className={`relative z-10 flex flex-col items-center ${
                  step >= 1 ? "text-accent" : "text-muted-foreground"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                    step >= 1
                      ? "bg-accent text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  1
                </div>
                <span className="text-sm font-medium">
                  {translations.booking.step1.title[language]}
                </span>
              </div>

              <div
                className={`relative z-10 flex flex-col items-center ${
                  step >= 2 ? "text-accent" : "text-muted-foreground"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                    step >= 2
                      ? "bg-accent text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  2
                </div>
                <span className="text-sm font-medium">
                  {translations.booking.step2.title[language]}
                </span>
              </div>

              <div
                className={`relative z-10 flex flex-col items-center ${
                  step >= 3 ? "text-accent" : "text-muted-foreground"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                    step >= 3
                      ? "bg-accent text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  3
                </div>
                <span className="text-sm font-medium">
                  {translations.booking.step3.title[language]}
                </span>
              </div>
            </div>

            {/* Step 1: Select Services */}
            {step === 1 && (
              <div>
                <h2 className="heading-sm mb-6">
                  {translations.booking.step1.title[language]}
                </h2>

                {/* Selected Services Summary */}
                {selectedCategories.length > 0 && (
                  <div className="mb-6 p-4 bg-accent/5 rounded-lg border border-accent/20">
                    <h3 className="font-medium mb-2 flex items-center">
                      <Check fontSize="small" />
                    </h3>
                    <div className="space-y-2">
                      {selectedCategories.map((categoryId) => {
                        const category = categoriesData?.categories.find(
                          (c) => c.id === categoryId
                        );
                        return category ? (
                          <div
                            key={category.id}
                            className="flex items-center justify-between py-2 border-b  last:border-0"
                          >
                            <div>
                              <p className="font-medium">
                                {getCategoryName(category, language)}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {formatDuration(category.duration, language)}
                              </p>
                            </div>
                          </div>
                        ) : null;
                      })}
                      <div className="flex justify-between pt-2 font-medium">
                        <div>
                          <p>
                            {language === "en" ? "Total" : "Tổng thời gian"}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {formatDuration(totalDuration, language)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                  {/* Services Selection */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {categoriesData?.categories ? (
                      categoriesData.categories.map((category) => (
                        <div
                          key={category.id}
                          className={`relative overflow-hidden rounded-lg border cursor-pointer transition-all ${
                            selectedCategories.includes(category.id)
                              ? "border-accent shadow-md"
                              : " hover:border-accent/50"
                          }`}
                          onClick={() => toggleCategory(category.id)}
                        >
                          <div className="aspect-[4/3] relative">
                            <Image
                              src={category.image_url || "/placeholder.svg"}
                              alt={getCategoryName(category, language)}
                              fill
                              className="object-cover"
                            />
                            {selectedCategories.includes(category.id) && (
                              <div className="absolute top-2 right-2 bg-accent text-white rounded-full p-1">
                                <Check fontSize="small" />
                              </div>
                            )}
                          </div>
                          <div className="p-4">
                            <div className="flex items-start gap-3">
                              <div className="pt-0.5">
                                <Checkbox
                                  checked={selectedCategories.includes(category.id)}
                                  onChange={() => toggleCategory(category.id)}
                                  color="primary"
                                />
                              </div>
                              <div>
                                <h3 className="font-medium mb-1">
                                  {getCategoryName(category, language)}
                                </h3>
                                <p className="text-sm text-muted-foreground mb-2">
                                  {getCategoryDescription(category, language)}
                                </p>
                                <div className="flex justify-between">
                                  <p className="text-sm text-muted-foreground">
                                    {formatDuration(category.duration, language)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="col-span-3 text-center py-8">
                        <p className="text-lg text-muted-foreground">
                          Đang tải danh sách dịch vụ...
                        </p>
                      </div>
                    )}
                </div>

                <div className="flex justify-between">
                  <Button variant="outlined" onClick={() => setStep(1)}>
                    {translations.booking.buttons.back[language]}
                  </Button>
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
                <h2 className="heading-sm mb-8 text-center">
                  {translations.booking.step2.title[language]}
                </h2>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8 ">
                  {/* Date Selection */}
                  <div className="bg-gradient-to-br from-accent/8 to-accent/15 rounded-2xl p-8 border border-accent/25 shadow-lg">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                        <CalendarMonth className="text-accent text-xl" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-xl text-foreground">
                          {translations.booking.step2.selectDate[language]}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Chọn ngày bạn muốn đặt lịch
                        </p>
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
                                borderRadius: '16px',
                                fontSize: '1.1rem',
                                padding: '12px 16px',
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

                    {selectedDate && (
                      <div className="mt-4 p-4 bg-accent/10 rounded-xl">
                        <p className="text-sm text-muted-foreground mb-1">Ngày đã chọn:</p>
                        <p className="font-semibold text-accent">
                          {selectedDate?.toLocaleDateString(language === "en" ? "en-US" : "vi-VN", {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Time Slots */}
                  <div className="w-[100%] bg-gradient-to-br from-accent/8 to-accent/15 rounded-2xl p-8 border border-accent/25 shadow-lg">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                        <AccessTime className="text-accent text-xl" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-xl text-foreground">
                          {translations.booking.step2.selectTime[language]}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Chọn khung giờ phù hợp với bạn
                        </p>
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

                  
                  </div>
                </div>

                {/* Booking Summary Card */}
                {selectedDate && selectedSlots.length > 0 && (
                  <div className="mb-8 bg-gradient-to-r from-accent/12 to-accent/8 rounded-2xl p-8 border border-accent/25 shadow-lg">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                        <span className="text-accent font-bold text-xl">📋</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-xl text-foreground">
                          {translations.booking.summary.title[language]}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Xem lại thông tin đặt lịch của bạn
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="flex items-center gap-4 p-6 bg-background rounded-xl border border-accent/20 shadow-sm">
                        <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
                          <span className="text-accent font-bold text-lg">📅</span>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground font-medium mb-1">
                            {translations.booking.summary.date[language]}
                          </p>
                          <p className="font-semibold text-foreground text-lg">
                            {selectedDate?.toLocaleDateString(language === "en" ? "en-US" : "vi-VN")}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 p-6 bg-background rounded-xl border border-accent/20 shadow-sm">
                        <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
                          <span className="text-accent font-bold text-lg">⏰</span>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground font-medium mb-1">
                            {language === "en" ? "Time" : "Giờ"}
                          </p>
                          <p className="font-semibold text-foreground text-lg">
                            {selectedSlots.map(slot => slot.formatted_time).join(', ')}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 p-6 bg-background rounded-xl border border-accent/20 shadow-sm">
                        <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
                          <span className="text-accent font-bold text-lg">⏱</span>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground font-medium mb-1">
                            {language === "en" ? "Duration" : "Thời gian"}
                          </p>
                          <p className="font-semibold text-foreground text-lg">
                            {formatDuration(totalDuration, language)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between">
                  <Button 
                    variant="outlined" 
                    onClick={() => setStep(1)}
                    sx={{
                      borderRadius: 3,
                      padding: '12px 24px',
                      fontSize: '1rem',
                      fontWeight: 600
                    }}
                  >
                    {translations.booking.buttons.back[language]}
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => setStep(3)}
                    disabled={!selectedDate || selectedSlots.length === 0}
                    sx={{
                      borderRadius: 3,
                      padding: '12px 32px',
                      fontSize: '1rem',
                      fontWeight: 600,
                      boxShadow: 3
                    }}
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

                 

                    <div className="md:col-span-2 bg-gradient-to-br from-accent/8 to-accent/15 rounded-xl p-6 border border-accent/25 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
                          <span className="text-accent font-bold">📝</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg text-foreground">
                            {translations.booking.step3.notes[language]}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {translations.booking.step3.notesPlaceholder[language]}
                          </p>
                        </div>
                      </div>
                      <TextField
                        id="notes"
                        value={bookingDetails.notes}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          updateBookingDetails({ notes: e.target.value })
                        }
                        rows={4}
                        fullWidth
                        multiline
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

                  {/* Booking Summary */}
                  {selectedCategories.length > 0 &&
                    selectedDate &&
                    selectedSlots.length > 0 && (
                      <div className="bg-gradient-to-r from-accent/12 to-accent/8 rounded-xl p-6 border border-accent/25 shadow-sm mb-8">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
                            <Check className="text-accent" fontSize="small" />
                          </div>
                          <h3 className="font-semibold text-xl text-foreground">
                            {translations.booking.summary.title[language]}
                          </h3>
                        </div>

                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-accent/20 shadow-sm">
                              <CalendarMonth className="text-accent" fontSize="small" />
                              <div>
                                <p className="text-xs text-muted-foreground font-medium">
                                  {translations.booking.summary.date[language]}
                                </p>
                                <p className="font-semibold text-foreground">
                                  {selectedDate.toLocaleDateString(
                                    language === "en" ? "en-US" : "vi-VN",
                                    {
                                      weekday: "short",
                                      day: "numeric",
                                      month: "short",
                                      year: "numeric",
                                    }
                                  )}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-accent/20 shadow-sm">
                              <AccessTime className="text-accent" fontSize="small" />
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

                          <div>
                            <p className="text-sm text-muted-foreground font-medium mb-3">
                              {translations.booking.summary.service[language]}
                            </p>
                            <div className="space-y-2">
                              {selectedCategories.map((categoryId) => {
                                const category = categoriesData?.categories.find(
                                  (c) => c.id === categoryId
                                );
                                return category ? (
                                  <div
                                    key={category.id}
                                    className="flex justify-between items-center p-3 bg-background rounded-lg border border-accent/20 shadow-sm"
                                  >
                                    <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                                        <span className="text-accent text-xs font-bold">
                                          {category.id.charAt(0).toUpperCase()}
                                        </span>
                                      </div>
                                      <p className="font-medium text-foreground">{getCategoryName(category, language)}</p>
                                    </div>
                                  </div>
                                ) : null;
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                  <div className="flex justify-between">
                    <Button 
                      variant="outlined" 
                      onClick={() => setStep(2)}
                      // sx={{
                      //   borderRadius: '12px',
                      //   padding: '12px 24px',
                      //   borderColor: 'var(--border)',
                      //   color: 'var(--foreground)',
                      //   '&:hover': {
                      //     borderColor: 'var(--accent)',
                      //     backgroundColor: 'var(--accent)',
                      //     color: 'white',
                      //   },
                      // }}
                    >
                      {translations.booking.buttons.back[language]}
                    </Button>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      disabled={
                        !bookingDetails.name ||
                        !bookingDetails.phone ||
                        // !bookingDetails.email ||
                        createBookingMutation.isPending
                      }
                      // sx={{
                      //   borderRadius: '12px',
                      //   padding: '12px 32px',
                      //   backgroundColor: 'var(--accent)',
                      //   '&:hover': {
                      //     backgroundColor: 'var(--accent)',
                      //     opacity: 0.9,
                      //   },
                      //   '&:disabled': {
                      //     backgroundColor: 'var(--muted)',
                      //     color: 'var(--muted-foreground)',
                      //   },
                      // }}
                    >
                      {createBookingMutation.isPending
                        ? translations.booking.buttons.confirming[language]
                        : translations.booking.buttons.confirm[language]}
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
    </ProtectedRoute>
  );
}
