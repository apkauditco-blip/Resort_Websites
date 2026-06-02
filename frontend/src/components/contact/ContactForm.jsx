import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  TextField,
  Button,
  Grid,
  MenuItem,
  Typography,
} from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

/**
 * Reusable VIP Booking & Contact Inquiry Form with robust Material UI Form Validation.
 * Features:
 * - Real-time email validation format checks.
 * - Phone digit requirements checks.
 * - Logical check-in & check-out date checks (Check-out must be after check-in, check-in must be future).
 * - Automatic, beautiful WhatsApp reservation compiling on successful validation.
 */
const ContactForm = ({
  roomsList = [
    { value: 'villa', label: 'Oceanfront Pool Villa ($450/N)' },
    { value: 'suite', label: 'Azure Jacuzzi Suite ($320/N)' },
    { value: 'cottage', label: 'Tropical Garden Cottage ($220/N)' },
    { value: 'general', label: 'General Booking Inquiry' },
  ],
  whatsappNumber = '917695042440',
  onSuccessSubmit = (formData) => console.log('Successfully validated and submitted:', formData),
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    roomType: 'general',
    guests: 2,
    checkIn: '',
    checkOut: '',
    message: '',
  });

  const [errors, setErrors] = useState({});

  // Core payload validator
  const validateForm = () => {
    const newErrors = {};
    const today = new Date().toISOString().split('T')[0];

    // Name Check
    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your full name.';
    }

    // Email Check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }

    // Phone Check (min 10 digits)
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide your contact number.';
    } else if (phoneDigits.length < 10) {
      newErrors.phone = 'Phone number must contain at least 10 digits.';
    }

    // Date Logic Checks
    if (formData.checkIn) {
      if (formData.checkIn < today) {
        newErrors.checkIn = 'Check-in date cannot be in the past.';
      }
    }

    if (formData.checkOut) {
      if (formData.checkIn && formData.checkOut <= formData.checkIn) {
        newErrors.checkOut = 'Check-out date must be after check-in.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-specific error as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    // Trigger validation
    const isValid = validateForm();
    if (!isValid) {
      return;
    }

    // Dynamic elegant WhatsApp compiler on validation success
    const selectedRoomText = roomsList.find(r => r.value === formData.roomType)?.label || 'General Inquiry';
    const checkInDate = formData.checkIn ? `Check-in: ${formData.checkIn}` : 'Flexible';
    const checkOutDate = formData.checkOut ? `Check-out: ${formData.checkOut}` : 'Flexible';
    const dateLine = formData.checkIn || formData.checkOut ? `\n📅 Dates: ${checkInDate} to ${checkOutDate}` : '';

    const textPayload = `🌊 *VILLAS INQUIRY - THE AZURE SANDS* 🌊\n\n👤 *Guest Name:* ${formData.name}\n📞 *Phone:* ${formData.phone}\n✉️ *Email:* ${formData.email}\n🏡 *Room Type:* ${selectedRoomText}\n👥 *Number of Guests:* ${formData.guests}${dateLine}\n\n💬 *Special Requests:*\n"${formData.message || 'No special requests.'}"\n\n_Please confirm rates and package availability for our stay._`;

    const encodedText = encodeURIComponent(textPayload);
    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    // Callback on success
    onSuccessSubmit(formData);

    // Open WhatsApp
    window.open(waUrl, '_blank');
  };

  return (
    <Box
      component="form"
      onSubmit={handleFormSubmit}
      noValidate
      sx={{
        backgroundColor: '#FFFFFF',
        p: { xs: 3.5, md: 5 },
        borderRadius: 4,
        boxShadow: '0 12px 48px rgba(30, 41, 59, 0.03)',
        border: '1px solid rgba(226, 232, 240, 0.8)',
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontFamily: '"Playfair Display", serif',
          fontWeight: 700,
          color: 'text.primary',
          mb: 1,
        }}
      >
        Inquire About A Stay
      </Typography>
      <Typography
        variant="body2"
        sx={{
          fontFamily: '"Montserrat", sans-serif',
          color: 'text.secondary',
          mb: 4,
        }}
      >
        Provide your travel details to validate your inquiry, and compile an instant booking voucher for our WhatsApp concierge.
      </Typography>

      <Grid container spacing={3}>
        {/* Full Name */}
        <Grid item xs={12}>
          <TextField
            required
            fullWidth
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={!!errors.name}
            helperText={errors.name}
            placeholder="John Doe"
          />
        </Grid>

        {/* Email & Phone */}
        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            type="email"
            label="Email Address"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
            placeholder="john@example.com"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            label="WhatsApp Contact Number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            error={!!errors.phone}
            helperText={errors.phone}
            placeholder="e.g. +91 98765 43210"
          />
        </Grid>

        {/* Room Type & Guest Size */}
        <Grid item xs={12} sm={8}>
          <TextField
            select
            fullWidth
            label="Preferred Room / Villa"
            name="roomType"
            value={formData.roomType}
            onChange={handleChange}
          >
            {roomsList.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            type="number"
            label="Guests Size"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            InputProps={{ inputProps: { min: 1, max: 10 } }}
          />
        </Grid>

        {/* Check-In & Check-Out */}
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            type="date"
            label="Check-in Date"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
            error={!!errors.checkIn}
            helperText={errors.checkIn}
            InputLabelProps={{ shrink: true }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            type="date"
            label="Check-out Date"
            name="checkOut"
            value={formData.checkOut}
            onChange={handleChange}
            error={!!errors.checkOut}
            helperText={errors.checkOut}
            InputLabelProps={{ shrink: true }}
          />
        </Grid>

        {/* Special Message */}
        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Special Requests / Messages"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Airport/Ferry pickup details, room configurations, dietary allergies, honeymoon wishes..."
          />
        </Grid>

        {/* Action Button */}
        <Grid item xs={12}>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="warning"
            startIcon={<WhatsAppIcon />}
            sx={{
              py: 1.75,
              fontWeight: 700,
              fontSize: '1rem',
              borderRadius: 30,
              letterSpacing: '0.05em',
            }}
          >
            Validate & Inquire via WhatsApp
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

ContactForm.propTypes = {
  roomsList: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
  whatsappNumber: PropTypes.string,
  onSuccessSubmit: PropTypes.func,
};

export default ContactForm;
