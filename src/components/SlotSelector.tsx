import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Chip } from '@mui/material';
import { CheckCircle } from '@mui/icons-material';
import { Slot } from '@/hooks/useSlots';

interface SlotSelectorProps {
  slots: Slot[];
  selectedSlots: Slot[];
  onSlotSelect: (slot: Slot) => void;
  onSlotDeselect: (slot: Slot) => void;
  isLoading?: boolean;
  error?: string;
}

const SlotSelector: React.FC<SlotSelectorProps> = ({
  slots,
  selectedSlots,
  onSlotSelect,
  onSlotDeselect,
  isLoading = false,
  error
}) => {
  const isSlotSelected = (slot: Slot) => {
    return selectedSlots.some(selected => selected.slot_id === slot.slot_id);
  };

  const getSlotStatus = (slot: Slot) => {
    // Check if slot is disabled or full
    if (!slot.is_active || slot.booked_slots >= slot.max_bookings || slot.available_slots <= 0) {
      return 'disabled';
    }
    return 'available';
  };

  const handleSlotClick = (slot: Slot) => {
    const status = getSlotStatus(slot);
    if (status === 'available') {
      if (isSlotSelected(slot)) {
        onSlotDeselect(slot);
      } else {
        onSlotSelect(slot);
      }
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          Đang tải khung giờ...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography color="error" variant="h6">
          Lỗi: {error}
        </Typography>
      </Box>
    );
  }

  if (!slots || slots.length === 0) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          Không có khung giờ nào cho ngày này
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
        Chọn khung giờ phù hợp
      </Typography>
      
      <Grid container spacing={3}>
        {slots.map((slot) => {
          const status = getSlotStatus(slot);
          const isSelected = isSlotSelected(slot);
          
          return (
            <Grid item xs={12} sm={6} md={8} lg={3} key={slot.slot_id}>
              <Card 
                sx={{ 
                  cursor: status === 'available' ? 'pointer' : 'default',
                  border: isSelected ? 3 : 1,
                  borderColor: isSelected ? 'primary.main' : 'divider',
                  borderRadius: 3,
                  opacity: status === 'disabled' ? 0.6 : 1,
                  transition: 'all 0.3s ease',
                  '&:hover': status === 'available' ? {
                    boxShadow: 8,
                    transform: 'translateY(-4px)',
                    borderColor: 'primary.main'
                  } : {},
                  position: 'relative',
                  overflow: 'hidden',
                                     background: isSelected 
                     ? 'linear-gradient(135deg, #f8f9ff 0%, #e3f2fd 100%)'
                     : status === 'disabled'
                     ? 'linear-gradient(135deg, #f5f5f5 0%, #eeeeee 100%)'
                     : 'linear-gradient(135deg, #ffffff 0%, #fafafa 100%)'
                }}
                onClick={() => handleSlotClick(slot)}
              >
                {/* Selection indicator */}
                {isSelected && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      width: 0,
                      height: 0,
                      borderStyle: 'solid',
                      zIndex: 1
                    }}
                  />
                )}

                <CardContent sx={{ p: 2 , pt:4, textAlign: 'center', position: 'relative' }}>
                  {/* Time display */}
                  <Box >
                    <Typography 
                      variant="h5" 
                      component="div" 
                      sx={{ 
                        fontWeight: 600,
                                                 color: isSelected ? 'primary.main' : 
                                status === 'disabled' ? 'text.disabled' : 'text.primary'
                      }}
                    >
                      {slot.formatted_time}
                    </Typography>
                  </Box>
                  
                 
                  
                  {/* Selection indicator */}
                  {isSelected && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 2,
                        right: 2,
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        bgcolor: 'primary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 2
                      }}
                    >
                      <CheckCircle sx={{ color: 'white', fontSize: 16 }} />
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
      
      {/* Selected slots summary */}
      {selectedSlots.length > 0 && (
        <Box sx={{ 
          mt: 4, 
          p: 3, 
          bgcolor: 'primary.50', 
          borderRadius: 3,
          border: '2px solid',
          borderColor: 'primary.200'
        }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'primary.main' }}>
            Khung giờ đã chọn ({selectedSlots.length})
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
            {selectedSlots.map((slot) => (
              <Chip
                key={slot.slot_id}
                label={slot.formatted_time}
                onDelete={() => onSlotDeselect(slot)}
                color="primary"
                variant="filled"
                sx={{ 
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  height: 36,
                  '& .MuiChip-deleteIcon': {
                    color: 'white',
                    '&:hover': {
                      color: 'white',
                      opacity: 0.8
                    }
                  }
                }}
              />
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default SlotSelector; 