import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  Card,
  Button,
} from '@mui/material';
import MainLayout from '../../layouts/MainLayout';
import ContactForm from '../../components/contact/ContactForm';
import WhatsAppButton from '../../components/common/WhatsAppButton';
import useSEO from '../../hooks/useSEO';
import IMAGES from '../../constants/images';
import PhoneIcon from '@mui/icons-material/Phone';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RoomIcon from '@mui/icons-material/Room';

/**
 * Responsive, Premium Contact Page for The Azure Sands Resort & Spa.
 * Incorporates:
 * - Brand contact channels (Phone, VIP Email, Clock Hours, Location).
 * - Interactive Mock Google Map showing Havelock shore coordinates.
 * - Form-validated booking inquiry module (`ContactForm`).
 * - Floating active WhatsApp support.
 */
const Contact = () => {
  const handleWhatsAppDirect = () => {
    window.open('https://wa.me/917695042440?text=Hello%20Azure%20Sands%20Resort!%20I%20am%20inquiring%20about%20a%20luxury%20vacation.', '_blank');
  };

  useSEO({
    title: 'VIP Booking Concierge & Contact | The Azure Sands Resort',
    description: 'Contact our VIP Booking Concierge at The Azure Sands Resort & Spa, Havelock Island. Get directions, phone reservation numbers, and inquire about ferry transfers.',
    keywords: 'contact Azure Sands resort, Havelock hotel contact number, Andaman resort address, book villa Havelock, resort directions Havelock',
    ogImage: IMAGES.beachScenery,
  });

  return (
    <MainLayout
      currentPath="/contact"
      isHeroTransparent={false}
      onBookNowClick={() => {
        const element = document.getElementById('contact-form-section');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }}
      onWhatsAppClick={handleWhatsAppDirect}
    >
      {/* 1. Header Hero Panel */}
      <Box
        sx={{
          backgroundColor: '#0a1d37', // Deep luxury navy
          color: '#FFFFFF',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          backgroundImage: 'linear-gradient(to bottom, rgba(10, 29, 55, 0.9) 0%, rgba(10, 29, 55, 0.75) 100%)',
        }}
      >
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
          <Typography
            variant="subtitle2"
            sx={{
              color: '#FFB703', // Sand Gold Accent
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 700,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              mb: 2,
            }}
          >
            Connect With Havelock Concierge
          </Typography>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 700,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              lineHeight: 1.2,
              mb: 2.5,
              color: '#FFFFFF',
            }}
          >
            Start Your Island Sanctuary Journey
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontFamily: '"Montserrat", sans-serif',
              maxWidth: '640px',
              mx: 'auto',
              color: 'rgba(255, 255, 255, 0.8)',
              lineHeight: 1.8,
            }}
          >
            Have questions about ferry schedules, private yacht transfers, PADI dive certifications, or booking individual villas? 
            Our booking experts are at your immediate service.
          </Typography>
        </Container>
      </Box>

      {/* 2. Main Contact Grid */}
      <Box sx={{ py: { xs: 8, md: 12 }, backgroundColor: 'background.default' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6}>
            {/* Column A: Contact details and simulated map */}
            <Grid item xs={12} md={5} sx={{ display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ mb: 5 }}>
                <Typography variant="h4" sx={{ mb: 2 }}>
                  Direct Contacts
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                  Reach out through our specialized resort channels. Our reservations office coordinates directly with boat captains and ferry transfers.
                </Typography>
              </Box>

              {/* Cards List */}
              <Stack spacing={3.5} sx={{ mb: 5 }}>
                {[
                  { icon: <PhoneIcon />, title: 'Direct Reservations', val: '+91 98765 43210', detail: '24/7 Hotline support for active bookings' },
                  { icon: <MailOutlineIcon />, title: 'VIP Email Inquiries', val: 'bookings@azuresandsresort.com', detail: 'Corporate requests, events, and weddings' },
                  { icon: <AccessTimeIcon />, title: 'Reservations Counter Hours', val: '08:00 AM - 10:00 PM (IST)', detail: 'Live chat & instant confirmations support' },
                  { icon: <RoomIcon />, title: 'Resort Shore Address', val: 'Beach No. 5, Havelock Island, Andaman, India', detail: 'Private shoreline estate near Havelock port' },
                ].map((item, idx) => (
                  <Stack key={idx} direction="row" spacing={3} alignItems="flex-start">
                    <Box
                      sx={{
                        color: 'secondary.main',
                        backgroundColor: '#FFFFFF',
                        p: 2,
                        borderRadius: 3,
                        boxShadow: '0 4px 15px rgba(0, 119, 182, 0.04)',
                        border: '1px solid rgba(226, 232, 240, 0.8)',
                        display: 'flex',
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: '"Montserrat", sans-serif',
                          fontWeight: 700,
                          color: 'text.secondary',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontFamily: '"Montserrat", sans-serif',
                          fontWeight: 650,
                          color: 'text.primary',
                          mt: 0.25,
                        }}
                      >
                        {item.val}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: '"Montserrat", sans-serif',
                          color: 'text.secondary',
                          display: 'block',
                          mt: 0.5,
                        }}
                      >
                        {item.detail}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>

              {/* simulated Google Map Container */}
              <Box
                sx={{
                  flexGrow: 1,
                  minHeight: '260px',
                  borderRadius: 4,
                  overflow: 'hidden',
                  position: 'relative',
                  border: '1px solid rgba(226, 232, 240, 0.8)',
                  boxShadow: '0 12px 32px rgba(30, 41, 59, 0.03)',
                }}
              >
                {/* Visual Map Mockup with Andaman Sea */}
                <Box
                  sx={{
                    width: '100%',
                    height: '100%',
                    backgroundImage: `url(${IMAGES.beachScenery})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'grayscale(20%) contrast(105%)',
                  }}
                />

                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(10, 29, 55, 0.2)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Card
                    sx={{
                      p: 3,
                      maxWidth: '85%',
                      textAlign: 'center',
                      borderRadius: 3,
                      boxShadow: '0 12px 36px rgba(10, 29, 55, 0.25)',
                      backgroundColor: '#FFFFFF',
                      '&:hover': {
                        transform: 'none',
                      },
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700, color: 'text.primary' }}
                    >
                      The Azure Sands Resort
                    </Typography>
                    <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', mb: 2 }}>
                      Beach No. 5, Havelock Island, Andaman, India
                    </Typography>
                    <Button
                      variant="contained"
                      size="small"
                      color="primary"
                      href="https://maps.google.com"
                      target="_blank"
                      sx={{ py: 0.75, px: 2, borderRadius: 2 }}
                    >
                      Open Google Maps
                    </Button>
                  </Card>
                </Box>
              </Box>
            </Grid>

            {/* Column B: Validated Contact Form */}
            <Grid item xs={12} md={7} id="contact-form-section">
              <ContactForm />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Floating Active WhatsApp Concierge Support */}
      <WhatsAppButton />
    </MainLayout>
  );
};

export default Contact;
