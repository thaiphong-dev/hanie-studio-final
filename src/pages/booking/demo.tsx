import React, { useState } from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import SlotSelector from '@/components/SlotSelector';
import { Slot } from '@/hooks/useSlots';

// Mock data for demo
const mockSlots: Slot[] = [
  {
    slot_id: '1',
    slot_time: '2024-01-15T09:00:00Z',
    working_session_id: 'ws1',
    booked_slots: 0,
    max_bookings: 3,
    available_slots: 3,
    is_active: true,
    status: 'available',
    formatted_time: '09:00',
    date: '15/01/2024'
  },
  {
    slot_id: '2',
    slot_time: '2024-01-15T10:00:00Z',
    working_session_id: 'ws1',
    booked_slots: 1,
    max_bookings: 3,
    available_slots: 2,
    is_active: true,
    status: 'available',
    formatted_time: '10:00',
    date: '15/01/2024'
  },
  {
    slot_id: '3',
    slot_time: '2024-01-15T11:00:00Z',
    working_session_id: 'ws1',
    booked_slots: 3,
    max_bookings: 3,
    available_slots: 0,
    is_active: true,
    status: 'full',
    formatted_time: '11:00',
    date: '15/01/2024'
  },
  {
    slot_id: '4',
    slot_time: '2024-01-15T12:00:00Z',
    working_session_id: 'ws1',
    booked_slots: 0,
    max_bookings: 3,
    available_slots: 3,
    is_active: false,
    status: 'disabled',
    formatted_time: '12:00',
    date: '15/01/2024'
  },
  {
    slot_id: '5',
    slot_time: '2024-01-15T13:00:00Z',
    working_session_id: 'ws1',
    booked_slots: 0,
    max_bookings: 3,
    available_slots: 3,
    is_active: true,
    status: 'available',
    formatted_time: '13:00',
    date: '15/01/2024'
  },
  {
    slot_id: '6',
    slot_time: '2024-01-15T14:00:00Z',
    working_session_id: 'ws1',
    booked_slots: 0,
    max_bookings: 3,
    available_slots: 3,
    is_active: true,
    status: 'available',
    formatted_time: '14:00',
    date: '15/01/2024'
  },
  {
    slot_id: '7',
    slot_time: '2024-01-15T15:00:00Z',
    working_session_id: 'ws1',
    booked_slots: 2,
    max_bookings: 3,
    available_slots: 1,
    is_active: true,
    status: 'available',
    formatted_time: '15:00',
    date: '15/01/2024'
  },
  {
    slot_id: '8',
    slot_time: '2024-01-15T16:00:00Z',
    working_session_id: 'ws1',
    booked_slots: 0,
    max_bookings: 3,
    available_slots: 3,
    is_active: true,
    status: 'available',
    formatted_time: '16:00',
    date: '15/01/2024'
  }
];

export default function BookingDemo() {
  const [selectedSlots, setSelectedSlots] = useState<Slot[]>([]);

  const handleSlotSelect = (slot: Slot) => {
    setSelectedSlots(prev => [...prev, slot]);
  };

  const handleSlotDeselect = (slot: Slot) => {
    setSelectedSlots(prev => prev.filter(s => s.slot_id !== slot.slot_id));
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          Booking UI Demo
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Cải thiện UI cho việc chọn khung giờ - Rộng rãi và ưa nhìn hơn
        </Typography>
      </Box>

      <Box sx={{ 
        bgcolor: 'background.paper', 
        borderRadius: 4, 
        p: 4, 
        boxShadow: 3,
        border: '1px solid',
        borderColor: 'divider'
      }}>
        <SlotSelector
          slots={mockSlots}
          selectedSlots={selectedSlots}
          onSlotSelect={handleSlotSelect}
          onSlotDeselect={handleSlotDeselect}
          isLoading={false}
        />
      </Box>

      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="h6" gutterBottom>
          Tính năng mới:
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center', mt: 2 }}>
          <Button variant="outlined" color="success">
            ✅ Chỉ hiển thị Enable/Disable
          </Button>
          <Button variant="outlined" color="primary">
            🎨 UI rộng rãi và ưa nhìn
          </Button>
          <Button variant="outlined" color="secondary">
            📱 Responsive design
          </Button>
          <Button variant="outlined" color="info">
            ⚡ Smooth animations
          </Button>
        </Box>
      </Box>
    </Container>
  );
} 