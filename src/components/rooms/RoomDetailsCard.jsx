import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Typography,
  Grid,
  Button,
  Stack,
  Chip,
  Card,
  Divider,
  Breadcrumbs,
  Link,
  TextField,
} from '@mui/material';
import KingBedIcon from '@mui/icons-material/KingBed';
import PhotoSizeSelectActualIcon from '@mui/icons-material/PhotoSizeSelectActual';
import WavesIcon from '@mui/icons-material/Waves';
import GroupIcon from '@mui/icons-material/Group';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

/**
 * Reusable Room Details Presentation Component (Six Senses & Marriott style).
 * Displays a multi-image gallery, detailed descriptions, categorized amenities,
 * and a sticky WhatsApp booking card.
 */
const RoomDetailsCard = ({
  room = {
    id: 'villa',
    title: 'Oceanfront Private Pool Villa',
    subtitle: 'THE ULTIMATE HA VELOCK SANCTUARY',
    description: 'Perched directly on the water’s edge, our flagship villa features a 15-meter private infinity pool, a sprawling sun deck, and dedicated 24/7 personal butler service.',
    longDescription: 'Immerse yourself in complete seclusion. Engineered with local red padauk woods and glass-walled fronts, the Oceanfront Pool Villa blurs the line between high-end hospitality and Havelock’s untamed nature. Relax on your private teak daybed, rinse off in the private outdoor rainfall shower wrapped in tropical wild orchids, or plunge into your personal pool as the sun sets over the Andaman Sea. Every detail is curated to provide unmatched peace and bespoke luxury.',
    price: 450,
    maxGuests: 3,
    size: '120 sqm',
    view: '180° Ocean View',
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80', // Bedroom overlooking pool
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80', // Premium lounge
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80', // Premium bathroom
    ],
    categorizedAmenities: {
      'In-Villa Comforts': ['Private 15m Infinity Pool', 'Teak Sun Deck & Daybeds', 'Outdoor Rain Shower', 'Walk-in Wardrobe'],
      'Services & Privileges': ['24/7 Dedicated Butler Service', 'In-Villa Welcome Champagne', 'Priority Ferry Reservations', 'Complementary Daily Fresh Fruit'],
      'Tech & Entertainment': ['Ultra-Speed Wi-Fi', 'Marshall Bluetooth Speakers', '65" OLED Smart TV', 'Nespresso Coffee Machine'],
    },
  },
  onBackClick = () => console.log('Back to listing'),
  whatsappNumber = '7695042440',
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 2,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppBooking = (e) => {
    e.preventDefault();
    const checkInDate = bookingData.checkIn ? `Check-in: ${bookingData.checkIn}` : 'Not Specified';
    const checkOutDate = bookingData.checkOut ? `Check-out: ${bookingData.checkOut}` : 'Not Specified';

    const textPayload = `🌊 *VILLA BOOKING REQUEST - THE AZURE SANDS* 🌊\n\n🏡 *Sanctuary:* ${room.title}\n💵 *Nightly Rate:* $${room.price}/night\n👥 *Number of Guests:* ${bookingData.guests}\n📅 *Check-in Date:* ${checkInDate}\n📅 *Check-out Date:* ${checkOutDate}\n\n_Please confirm availability and arrange ferry/airport transfers._`;
    const encodedText = encodeURIComponent(textPayload);
    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
    window.open(waUrl, '_blank');
  };

  return (
    <Box sx={{ width: '100%' }}>
      {/* Breadcrumbs Navigation */}
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 4, fontFamily: '"Montserrat", sans-serif' }}>
        <Link underline="hover" color="inherit" href="/" onClick={(e) => { e.preventDefault(); onBackClick(); }}>
          Home
        </Link>
        <Link underline="hover" color="inherit" href="/rooms" onClick={(e) => { e.preventDefault(); onBackClick(); }}>
          Signature Rooms
        </Link>
        <Typography color="text.primary" sx={{ fontWeight: 600 }}>
          {room.title}
        </Typography>
      </Breadcrumbs>

      {/* Back Button */}
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={onBackClick}
        sx={{
          mb: 4,
          fontFamily: '"Montserrat", sans-serif',
          fontWeight: 600,
          color: 'text.primary',
          borderColor: 'rgba(30, 41, 59, 0.2)',
          borderRadius: '30px',
          px: 3,
          '&:hover': {
            backgroundColor: 'rgba(0, 119, 182, 0.04)',
          },
        }}
        variant="outlined"
      >
        Back to Sanctuaries
      </Button>

      {/* Main Grid: Gallery & Specs vs Sticky Booking Card */}
      <Grid container spacing={5}>
        {/* Left Column: Gallery & Details */}
        <Grid item xs={12} lg={8}>
          {/* 1. Interactive Image Gallery */}
          <Box sx={{ mb: 4 }}>
            {/* Active Main View */}
            <Card
              sx={{
                position: 'relative',
                pt: '55%',
                borderRadius: 4,
                overflow: 'hidden',
                mb: 2,
                boxShadow: '0 8px 30px rgba(0, 119, 182, 0.05)',
                '&:hover': {
                  transform: 'none',
                  boxShadow: '0 8px 30px rgba(0, 119, 182, 0.05)',
                },
              }}
            >
              <Box
                component="img"
                src={room.images[activeImageIndex]}
                alt={room.title}
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'opacity 0.4s ease-in-out',
                }}
              />
            </Card>

            {/* Thumbnail Row */}
            <Stack direction="row" spacing={2} sx={{ overflowX: 'auto', pb: 1 }}>
              {room.images.map((img, idx) => (
                <Box
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  sx={{
                    width: { xs: 80, sm: 110 },
                    height: { xs: 60, sm: 80 },
                    borderRadius: 2,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    border: '3px solid',
                    borderColor: activeImageIndex === idx ? 'primary.main' : 'transparent',
                    boxShadow: activeImageIndex === idx ? '0 4px 12px rgba(0, 119, 182, 0.2)' : 'none',
                    transition: 'all 0.2s ease',
                    opacity: activeImageIndex === idx ? 1 : 0.7,
                    '&:hover': {
                      opacity: 1,
                    },
                  }}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
              ))}
            </Stack>
          </Box>

          {/* 2. Room Storytelling Narrative */}
          <Box sx={{ mb: 6 }}>
            <Typography
              variant="subtitle2"
              sx={{
                color: 'secondary.main',
                fontFamily: '"Montserrat", sans-serif',
                fontWeight: 700,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                mb: 1.5,
              }}
            >
              {room.subtitle || 'EXCLUSIVE HAVELOCK SANCTUARY'}
            </Typography>
            <Typography variant="h3" sx={{ mb: 3 }}>
              {room.title}
            </Typography>

            {/* Core specs row */}
            <Stack direction="row" spacing={3} useFlexGap flexWrap="wrap" sx={{ mb: 4 }}>
              <Chip icon={<GroupIcon />} label={`Max Guests: ${room.maxGuests}`} variant="outlined" sx={{ borderRadius: 2 }} />
              <Chip icon={<PhotoSizeSelectActualIcon />} label={room.size} variant="outlined" sx={{ borderRadius: 2 }} />
              <Chip icon={<WavesIcon />} label={room.view} variant="outlined" sx={{ borderRadius: 2 }} />
              <Chip icon={<KingBedIcon />} label="King Bed" variant="outlined" sx={{ borderRadius: 2 }} />
            </Stack>

            <Typography variant="body1" sx={{ mb: 3, fontSize: '1.05rem', lineHeight: 1.8, color: 'text.primary', fontWeight: 500 }}>
              {room.description}
            </Typography>
            <Typography variant="body2" sx={{ lineHeight: 1.8, color: 'text.secondary', fontSize: '0.95rem' }}>
              {room.longDescription}
            </Typography>
          </Box>

          {/* 3. Categorized Luxury Amenities */}
          <Box>
            <Typography variant="h4" sx={{ mb: 4 }}>
              Villa Inclusions & Amenities
            </Typography>

            <Grid container spacing={4}>
              {Object.entries(room.categorizedAmenities).map(([category, items]) => (
                <Grid item xs={12} sm={6} md={6} key={category}>
                  <Card sx={{ p: 4, height: '100%', backgroundColor: '#FFFFFF', '&:hover': { transform: 'none' } }}>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontFamily: '"Montserrat", sans-serif',
                        fontWeight: 700,
                        color: 'primary.main',
                        mb: 2.5,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {category}
                    </Typography>
                    <Stack spacing={1.5}>
                      {items.map((item, idx) => (
                        <Stack key={idx} direction="row" spacing={1.25} alignItems="center">
                          <CheckCircleOutlineIcon sx={{ color: 'secondary.main', fontSize: 18 }} />
                          <Typography variant="body2" sx={{ fontFamily: '"Montserrat", sans-serif', color: 'text.primary', fontWeight: 500 }}>
                            {item}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Grid>

        {/* Right Column: Sticky Pricing & Booking Form */}
        <Grid item xs={12} lg={4}>
          <Box sx={{ position: 'sticky', top: { xs: 90, md: 110 }, zIndex: 10 }}>
            <Card
              sx={{
                p: 4,
                backgroundColor: '#0a1d37', // Deep luxury navy background
                color: '#FFFFFF',
                borderRadius: 4,
                boxShadow: '0 20px 48px rgba(10, 29, 55, 0.15)',
                border: '1px solid rgba(255, 183, 3, 0.2)',
                '&:hover': {
                  transform: 'none',
                  borderColor: 'rgba(255, 183, 3, 0.3)',
                },
              }}
            >
              {/* Price Indicator */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 3 }}>
                <Typography variant="h6" sx={{ fontFamily: '"Montserrat", sans-serif', color: 'rgba(255, 255, 255, 0.6)', fontWeight: 600 }}>
                  Nightly Privilege
                </Typography>
                <Typography variant="h4" sx={{ fontFamily: '"Montserrat", sans-serif', color: '#FFB703', fontWeight: 800 }}>
                  ${room.price} <span style={{ fontSize: '0.5em', color: '#FFFFFF', fontWeight: 500 }}>/ NIGHT</span>
                </Typography>
              </Box>

              <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', mb: 3 }} />

              {/* In-Villa Quick Request Form */}
              <Box component="form" onSubmit={handleWhatsAppBooking}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontFamily: '"Montserrat", sans-serif',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: '#FFFFFF',
                    mb: 2.5,
                  }}
                >
                  Direct Inquiry & Reservation
                </Typography>

                <Stack spacing={2.5}>
                  {/* Dates input */}
                  <TextField
                    type="date"
                    label="Desired Check-in"
                    name="checkIn"
                    required
                    value={bookingData.checkIn}
                    onChange={handleInputChange}
                    InputLabelProps={{ shrink: true }}
                    InputProps={{
                      sx: {
                        color: '#FFFFFF',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        '& input': { color: '#FFFFFF' },
                        '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                      },
                    }}
                  />
                  <TextField
                    type="date"
                    label="Desired Check-out"
                    name="checkOut"
                    required
                    value={bookingData.checkOut}
                    onChange={handleInputChange}
                    InputLabelProps={{ shrink: true }}
                    InputProps={{
                      sx: {
                        color: '#FFFFFF',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        '& input': { color: '#FFFFFF' },
                        '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                      },
                    }}
                  />

                  {/* Guests count */}
                  <TextField
                    type="number"
                    label="Guests Size"
                    name="guests"
                    value={bookingData.guests}
                    onChange={handleInputChange}
                    InputProps={{
                      inputProps: { min: 1, max: room.maxGuests },
                      sx: {
                        color: '#FFFFFF',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        '& input': { color: '#FFFFFF' },
                        '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                      },
                    }}
                  />

                  {/* Direct WhatsApp Call Action */}
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    color="warning"
                    startIcon={<WhatsAppIcon />}
                    sx={{
                      py: 1.75,
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      borderRadius: 30,
                      letterSpacing: '0.05em',
                      backgroundColor: '#FFB703',
                      color: '#0a1d37',
                      mt: 1,
                      '&:hover': {
                        backgroundColor: '#E8A400',
                      },
                    }}
                  >
                    Request Reservation via WA
                  </Button>
                </Stack>
              </Box>

              {/* Sub-text policy indicators */}
              <Box sx={{ mt: 3.5, textAlign: 'center', color: 'rgba(255, 255, 255, 0.5)' }}>
                <Typography variant="caption" sx={{ fontFamily: '"Montserrat", sans-serif', display: 'block', mb: 0.5 }}>
                  🛡️ Best Price Guarantee & Direct Assistance
                </Typography>
                <Typography variant="caption" sx={{ fontFamily: '"Montserrat", sans-serif', display: 'block' }}>
                  🔄 Free transfers included with stays over 3 nights
                </Typography>
              </Box>
            </Card>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

RoomDetailsCard.propTypes = {
  room: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string,
    description: PropTypes.string.isRequired,
    longDescription: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    maxGuests: PropTypes.number.isRequired,
    size: PropTypes.string.isRequired,
    view: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(PropTypes.string).isRequired,
    categorizedAmenities: PropTypes.object.isRequired,
  }),
  onBackClick: PropTypes.func,
  whatsappNumber: PropTypes.string,
};

export default RoomDetailsCard;
