import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, TextField, Button, Grid, MenuItem, Typography } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const ContactForm = ({
  roomsList = [
    { value: 'villa',   label: 'Oceanfront Pool Villa ($450/N)' },
    { value: 'suite',   label: 'Azure Jacuzzi Suite ($320/N)' },
    { value: 'cottage', label: 'Tropical Garden Cottage ($220/N)' },
    { value: 'general', label: 'General Booking Inquiry' },
  ],
  whatsappNumber = '917695042440',
  onSuccessSubmit = (d) => console.log('Submitted:', d),
}) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', roomType: 'general', guests: 2, checkIn: '', checkOut: '', message: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    const today = new Date().toISOString().split('T')[0];
    if (!formData.name.trim()) e.name = 'Please provide your full name.';
    if (!formData.email.trim()) e.email = 'Please provide your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Invalid email format.';
    if (!formData.phone.trim()) e.phone = 'Please provide your contact number.';
    else if (formData.phone.replace(/\D/g, '').length < 10) e.phone = 'At least 10 digits required.';
    if (formData.checkIn && formData.checkIn < today) e.checkIn = 'Check-in cannot be in the past.';
    if (formData.checkOut && formData.checkIn && formData.checkOut <= formData.checkIn) e.checkOut = 'Check-out must be after check-in.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (ev) => {
    const { name, value } = ev.target;
    setFormData(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const room = roomsList.find(r => r.value === formData.roomType)?.label || 'General';
    const dates = formData.checkIn ? `\n📅 Check-in: ${formData.checkIn} → ${formData.checkOut || 'TBD'}` : '';
    const text = `🌊 *VILLA INQUIRY — THE AZURE SANDS* 🌊\n\n👤 *Guest:* ${formData.name}\n📞 *Phone:* ${formData.phone}\n✉️ *Email:* ${formData.email}\n🏡 *Room:* ${room}\n👥 *Guests:* ${formData.guests}${dates}\n\n💬 *Notes:* ${formData.message || 'None'}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
    onSuccessSubmit(formData);
  };

  const fieldSx = {
    '& .MuiOutlinedInput-root': {
      '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#B8860B', borderWidth: '2px' },
    },
    '& label.Mui-focused': { color: '#B8860B' },
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{
      backgroundColor: '#FDFAF4',
      border: '1px solid #D9C9A8',
      borderTop: '4px solid #B8860B',
      p: { xs: 4, md: 5 },
      height: '100%',
      display: 'flex', flexDirection: 'column',
      boxShadow: '4px 4px 0 rgba(184,134,11,0.12)',
    }}>

      {/* Header with ornamental line */}
      <Box sx={{ mb: 4 }}>
        <Typography sx={{
          fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
          fontSize: '0.65rem', letterSpacing: '0.28em', textTransform: 'uppercase',
          color: '#B8860B', mb: 1.5,
        }}>
          Reservations & Inquiries
        </Typography>
        <Typography variant="h4" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700, color: '#1A0F0A', mb: 1 }}>
          Secure Your Sanctuary
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 1 }}>
          <Box sx={{ flex: 1, height: '1px', backgroundColor: '#D9C9A8' }} />
          <Box sx={{ width: 5, height: 5, border: '1px solid #B8860B', transform: 'rotate(45deg)', flexShrink: 0 }} />
          <Box sx={{ flex: 1, height: '1px', backgroundColor: '#D9C9A8' }} />
        </Box>
        <Typography variant="body2" sx={{ mt: 2, fontFamily: '"EB Garamond", serif', color: '#5C4033', lineHeight: 1.7 }}>
          Complete the form below and our concierge will compile an instant booking voucher for WhatsApp.
        </Typography>
      </Box>

      <Grid container spacing={2.5} sx={{ flexGrow: 1 }}>
        <Grid item xs={12}>
          <TextField required fullWidth label="Full Name" name="name" value={formData.name}
            onChange={handleChange} error={!!errors.name} helperText={errors.name}
            placeholder="John & Jane Doe" sx={fieldSx} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField required fullWidth type="email" label="Email Address" name="email"
            value={formData.email} onChange={handleChange} error={!!errors.email} helperText={errors.email}
            placeholder="john@example.com" sx={fieldSx} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField required fullWidth label="WhatsApp Number" name="phone"
            value={formData.phone} onChange={handleChange} error={!!errors.phone} helperText={errors.phone}
            placeholder="+91 98765 43210" sx={fieldSx} />
        </Grid>
        <Grid item xs={12} sm={8}>
          <TextField select fullWidth label="Preferred Villa / Room" name="roomType"
            value={formData.roomType} onChange={handleChange} sx={fieldSx}>
            {roomsList.map(o => <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>)}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth type="number" label="Guests" name="guests"
            value={formData.guests} onChange={handleChange}
            InputProps={{ inputProps: { min: 1, max: 10 } }} sx={fieldSx} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth type="date" label="Check-in Date" name="checkIn"
            value={formData.checkIn} onChange={handleChange}
            error={!!errors.checkIn} helperText={errors.checkIn}
            InputLabelProps={{ shrink: true }} sx={fieldSx} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth type="date" label="Check-out Date" name="checkOut"
            value={formData.checkOut} onChange={handleChange}
            error={!!errors.checkOut} helperText={errors.checkOut}
            InputLabelProps={{ shrink: true }} sx={fieldSx} />
        </Grid>
        <Grid item xs={12}>
          <TextField fullWidth multiline rows={3} label="Special Requests" name="message"
            value={formData.message} onChange={handleChange}
            placeholder="Airport pickup, dietary needs, honeymoon arrangements..." sx={fieldSx} />
        </Grid>
        <Grid item xs={12} sx={{ mt: 1 }}>
          <Button type="submit" fullWidth variant="contained" color="warning"
            startIcon={<WhatsAppIcon />}
            sx={{
              py: 2, fontFamily: '"Montserrat", sans-serif',
              fontSize: '0.75rem', letterSpacing: '0.2em',
              '&:hover': { boxShadow: '4px 4px 0 #2C1810' },
            }}>
            Validate & Send via WhatsApp
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

ContactForm.propTypes = {
  roomsList: PropTypes.arrayOf(PropTypes.shape({ value: PropTypes.string.isRequired, label: PropTypes.string.isRequired })),
  whatsappNumber: PropTypes.string,
  onSuccessSubmit: PropTypes.func,
};

export default ContactForm;
