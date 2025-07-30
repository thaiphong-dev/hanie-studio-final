/* eslint-disable react-hooks/exhaustive-deps */
import type React from "react";
import { useState, useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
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


interface BookingData {
  user_id: string;
  booking_group_id: string | null;
  details: Array<{
    category_id: string;
    slot_id: string;
  }>;
  customer_info: {
    name: string;
    phone: string;
    email?: string;
    notes?: string;
  };
}

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [totalDuration, setTotalDuration] = useState(0);

  // Reference to the steps section
  const stepsRef = useRef<HTMLDivElement>(null);

  const {
    language,
    selectedDate,
    selectDate,
    selectedTime,
    selectTime,
    bookingDetails,
    updateBookingDetails,
    resetBooking,
  } = useStore() as {
    language: "en" | "vi";
    selectedDate: Date | null;
    selectDate: (date: Date | null) => void;
    selectedTime: string | null;
    selectTime: (time: string) => void;
    bookingDetails: {
      name: string;
      phone: string;
      email: string;
      notes: string;
    };
    updateBookingDetails: (details: Partial<typeof bookingDetails>) => void;
    resetBooking: () => void;
  };

  // Scroll to top of steps when step changes
  useEffect(() => {
    if (stepsRef.current) {
      stepsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [step]);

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
      image: "/images/services-eyelash.jpg",
    },
    {
      id: "nails",
      name: { en: "Nail Services", vi: "Dịch Vụ Móng" },
      description: {
        en: "Express your style with our creative nail designs and premium treatments.",
        vi: "Thể hiện phong cách của bạn với các thiết kế móng sáng tạo và dịch vụ cao cấp.",
      },
      duration: 45,
      image: "/images/services-nails.jpg",
    },
    {
      id: "eyebrow",
      name: { en: "Eyebrow Styling", vi: "Tạo Dáng Chân Mày" },
      description: {
        en: "Frame your face perfectly with our expert eyebrow shaping and styling services.",
        vi: "Tạo khung cho khuôn mặt hoàn hảo với dịch vụ tạo dáng và định hình chân mày chuyên nghiệp.",
      },
      duration: 30,
      image: "/images/services-eyebrow.jpg",
    },
  ];

  // Calculate total price and duration when selected categories change
  useEffect(() => {
    let duration = 0;

    selectedCategories.forEach((categoryId) => {
      const category = serviceCategories.find((c) => c.id === categoryId);
      if (category) {
        duration += category.duration;
      }
    });

    setTotalDuration(duration);
  }, [selectedCategories]);

  // Available time slots
  const timeSlots = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
  ];

  // Create booking mutation
  const createBookingMutation = useMutation({
    mutationFn: async (bookingData: BookingData) => {
      const response = await fetch('/api/booking/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create booking');
      }
      
      return response.json();
    },
    onSuccess: () => {
      setBookingSuccess(true);
      resetBooking();
    },
  });

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedCategories.length === 0 || !selectedDate || !selectedTime) {
      return;
    }

    // Generate slot_id based on date and time
    const slotId = generateSlotId(selectedDate, selectedTime);
    
    // Prepare booking data for stored procedure
    const bookingData: BookingData = {
      user_id: "anonymous", // You might want to get this from auth context
      booking_group_id: null,
      details: selectedCategories.map(categoryId => ({
        category_id: categoryId,
        slot_id: slotId
      })),
      customer_info: {
        name: bookingDetails.name,
        phone: bookingDetails.phone,
        email: bookingDetails.email,
        notes: bookingDetails.notes
      }
    };

    createBookingMutation.mutate(bookingData);
  };

  // Generate slot_id from date and time
  const generateSlotId = (date: Date, time: string): string => {
    // This is a simplified version - you'll need to implement proper slot mapping
    const dateStr = date.toISOString().split('T')[0];
    const timeStr = time.replace(':', '');
    return `${dateStr}-${timeStr}`;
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
  //   const disabledDays = (date: Date) => {
  //     const today = new Date();
  //     today.setHours(0, 0, 0, 0);
  //     return date < today || date.getDay() === 0;
  //   };

  if (bookingSuccess) {
    return (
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
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow pt-24 bg-background text-foreground">
        <div className="container-custom py-16">
          <div className="max-w-3xl mx-auto">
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
                        const category = serviceCategories.find(
                          (c) => c.id === categoryId
                        );
                        return category ? (
                          <div
                            key={category.id}
                            className="flex items-center justify-between py-2 border-b  last:border-0"
                          >
                            <div>
                              <p className="font-medium">
                                {category.name[language]}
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
                  {serviceCategories.map((category) => (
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
                          src={category.image || "/placeholder.svg"}
                          alt={category.name[language]}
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
                              {category.name[language]}
                            </h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              {category.description[language]}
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
                  ))}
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

            {/* Step 2: Choose Date & Time */}
            {step === 2 && (
              <div>
                <h2 className="heading-sm mb-6">
                  {translations.booking.step2.title[language]}
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  {/* Date Selection */}
                  <div className="bg-gradient-to-br from-accent/8 to-accent/15 rounded-xl p-6 border border-accent/25 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                        <CalendarMonth className="text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-xl text-foreground">
                          {translations.booking.step2.selectDate[language]}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {language === "en" 
                            ? "Choose your preferred date for the appointment" 
                            : "Chọn ngày bạn muốn đặt lịch hẹn"}
                        </p>
                      </div>
                    </div>
                    
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                      <DatePicker
                        value={selectedDate}
                        onChange={(date: Date | null) => selectDate(date)}
                        disablePast
                        shouldDisableDate={(date: Date) => date.getDay() === 0}
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            variant: "outlined",
                            placeholder: "MM/DD/YYYY",
                            sx: {
                              '& .MuiOutlinedInput-root': {
                                backgroundColor: 'var(--background)',
                                borderRadius: '12px',
                                borderColor: 'var(--border)',
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                  borderColor: 'var(--accent)',
                                  borderWidth: '2px',
                                },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                  borderColor: 'var(--accent)',
                                  borderWidth: '2px',
                                },
                              },
                            },
                          },
                        }}
                      />
                    </LocalizationProvider>
                    
                    {selectedDate && (
                      <div className="mt-4 p-4 bg-background rounded-lg border border-accent/30 shadow-sm">
                        <p className="text-sm text-muted-foreground mb-2">
                          {language === "en" ? "Selected Date" : "Ngày đã chọn"}
                        </p>
                        <p className="font-semibold text-accent text-lg">
                          {selectedDate.toLocaleDateString(
                            language === "en" ? "en-US" : "vi-VN",
                            {
                              weekday: "long",
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            }
                          )}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Time Selection */}
                  <div className="bg-gradient-to-br from-accent/8 to-accent/15 rounded-xl p-6 border border-accent/25 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                        <AccessTime className="text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-xl text-foreground">
                          {translations.booking.step2.selectTime[language]}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {language === "en" 
                            ? "Select your preferred time slot" 
                            : "Chọn khung giờ bạn muốn"}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {timeSlots.map((time) => (
                        <Button
                          key={time}
                          type="button"
                          variant={
                            selectedTime === time ? "contained" : "outlined"
                          }
                          onClick={() => selectTime(time)}
                          sx={{
                            borderRadius: '12px',
                            padding: '14px 8px',
                            fontSize: '14px',
                            fontWeight: selectedTime === time ? 600 : 500,
                            backgroundColor: selectedTime === time ? 'var(--accent)' : 'var(--background)',
                            borderColor: selectedTime === time ? 'var(--accent)' : 'var(--border)',
                            color: selectedTime === time ? 'white' : 'var(--foreground)',
                            boxShadow: selectedTime === time ? '0 4px 12px rgba(0,0,0,0.15)' : 'none',
                            '&:hover': {
                              backgroundColor: selectedTime === time ? 'var(--accent)' : 'var(--accent)',
                              borderColor: 'var(--accent)',
                              color: 'white',
                              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                            },
                            transition: 'all 0.2s ease-in-out',
                          }}
                        >
                          {time}
                        </Button>
                      ))}
                    </div>

                    {selectedTime && (
                      <div className="mt-4 p-4 bg-background rounded-lg border border-accent/30 shadow-sm">
                        <p className="text-sm text-muted-foreground mb-2">
                          {language === "en" ? "Selected Time" : "Giờ đã chọn"}
                        </p>
                        <p className="font-semibold text-accent text-lg">
                          {selectedTime}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Booking Summary Card */}
                {selectedDate && selectedTime && (
                  <div className="mb-8 bg-gradient-to-r from-accent/12 to-accent/8 rounded-xl p-6 border border-accent/25 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
                        <Check className="text-accent" fontSize="small" />
                      </div>
                      <h3 className="font-semibold text-xl text-foreground">
                        {language === "en" ? "Appointment Summary" : "Tóm Tắt Lịch Hẹn"}
                      </h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-accent/20 shadow-sm">
                        <CalendarMonth className="text-accent" fontSize="small" />
                        <div>
                          <p className="text-xs text-muted-foreground font-medium">
                            {language === "en" ? "Date" : "Ngày"}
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
                          <p className="font-semibold text-foreground">{selectedTime}</p>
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
                    disabled={!selectedDate || !selectedTime}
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
                    selectedTime && (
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
                                  {translations.booking.summary.time[language]}
                                </p>
                                <p className="font-semibold text-foreground">{selectedTime}</p>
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
                                const category = serviceCategories.find(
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
                                      <p className="font-medium text-foreground">{category.name[language]}</p>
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
  );
}
