import React from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Typography,
  Button,
  Stack,
  Container,
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

/**
 * Full-screen Hero Section inspired by Soneva Resorts.
 * Features:
 * - High-definition looping video background with a fallback visual image overlay.
 * - Deep dark ambient masking for outstanding text contrast.
 * - Soneva-inspired minimal luxury alignment, floating scroll indicators, and quick booking actions.
 */
const Hero = ({
  title = 'Experience the Art of Island Luxury',
  subtitle = 'ANDAMAN RESORT & SPA • HAVELOCK ISLAND',
  tagline = 'Where jungle greens meet ocean blues.',
  videoUrl = '/videos/hero.mp4',
  fallbackImage = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80',
  onDiscoverClick = () => console.log('Discover Clicked'),
  onWhatsAppClick = () => console.log('WhatsApp Clicked'),
}) => {
  return (
    <Box
      sx={{
        height: '100vh',
        width: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        backgroundColor: '#0a1d37', // Deep mask color
      }}
    >
      {/* Background Looping Video */}
      <Box
        component="video"
         autoPlay  
          // Video starts playing automatically when page loads
          // No click needed Works only if video is muted (browser rule)

          loop
          // Video repeats forever, After ending, it restarts automatically
          // Perfect for:Hero background videos/ Beach/ocean loop scenes
          muted
        	// Removes audio from video VERY IMPORTANT because / Browsers block autoplay WITH sound 
          // /Autoplay works ONLY when muted /autoPlay + muted = required combo
          playsInline
          // playsInline = don’t open video full screen, keep it inside the website
          //  Without playsInline:
          // User sees full screen beach video
          // No “Book Now” button visible
          // Looks broken / not professional
          // With playsInline:
          // Video plays behind text
          // “Azure Sands Resort” stays visible
          // “Book Now” button works normally
          preload="auto"
          // ““Download video early so it plays instantly without waiting”
        src={videoUrl}
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
        }}
      />

      {/* Fallback Image if Video fails */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `url(${fallbackImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0,
        }}
      />

      {/* Dark Ambient Luxury Mask */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(10, 29, 55, 0.45)', // Cinematic dimming layer
          backgroundImage: 'linear-gradient(to bottom, rgba(10, 29, 55, 0.5) 0%, rgba(10, 29, 55, 0.3) 50%, rgba(10, 29, 55, 0.7) 100%)',
          zIndex: 2,
        }}
      />

      {/* Hero Contents */}
      <Container
        maxWidth="md"
        sx={{
          position: 'relative',
          zIndex: 3,
          textAlign: 'center',
          color: '#FFFFFF',
          px: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Editorial Subtitle */}
        <Typography
          variant="subtitle2"
          sx={{
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 700,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: '#FFB703', // Sand Gold Accent
            mb: 2.5,
            fontSize: { xs: '0.75rem', sm: '0.9rem' },
            animation: 'fadeInDown 1s ease-out',
            '@keyframes fadeInDown': {
              '0%': { opacity: 0, transform: 'translateY(-20px)' },
              '100%': { opacity: 1, transform: 'translateY(0)' },
            },
          }}
        >
          {subtitle}
        </Typography>

        {/* Playfair Display Title */}
        <Typography
          variant="h1"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            mb: 3,
            fontSize: { xs: '2.5rem', sm: '4rem', md: '5rem' },
            lineHeight: 1.15,
            textShadow: '0 4px 20px rgba(10, 29, 55, 0.4)',
            color: '#FFFFFF',
            animation: 'fadeInUp 1.2s ease-out',
            '@keyframes fadeInUp': {
              '0%': { opacity: 0, transform: 'translateY(30px)' },
              '100%': { opacity: 1, transform: 'translateY(0)' },
            },
          }}
        >
          {title}
        </Typography>

        {/* Narrative Tagline */}
        <Typography
          variant="body1"
          sx={{
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 400,
            mb: 6,
            maxWidth: '640px',
            lineHeight: 1.8,
            fontSize: { xs: '0.9rem', sm: '1.1rem' },
            color: 'rgba(255, 255, 255, 0.85)',
            textShadow: '0 2px 10px rgba(10, 29, 55, 0.3)',
            animation: 'fadeInUp 1.4s ease-out',
          }}
        >
          {tagline}
        </Typography>

        {/* Action Stacks */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={3}
          sx={{
            width: { xs: '100%', sm: 'auto' },
            animation: 'fadeInUp 1.6s ease-out',
          }}
        >
          <Button
            variant="contained"
            color="warning"
            onClick={onDiscoverClick}
            sx={{
              py: 2,
              px: 4.5,
              fontSize: '0.95rem',
              fontWeight: 700,
              borderRadius: 30,
              letterSpacing: '0.08em',
              boxShadow: '0 8px 30px rgba(255, 183, 3, 0.3)',
              backgroundColor: '#FFB703',
              color: '#0a1d37',
              '&:hover': {
                backgroundColor: '#E8A400',
                boxShadow: '0 12px 35px rgba(255, 183, 3, 0.4)',
                transform: 'translateY(-2px)',
              },
            }}
          >
            Explore Villas
          </Button>

          <Button
            variant="outlined"
            onClick={onWhatsAppClick}
            startIcon={<WhatsAppIcon sx={{ color: '#25D366' }} />}
            sx={{
              py: 2,
              px: 4,
              fontSize: '0.95rem',
              fontWeight: 600,
              borderRadius: 30,
              color: '#FFFFFF',
              borderColor: 'rgba(255, 255, 255, 0.4)',
              borderWidth: '2px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(4px)',
              letterSpacing: '0.08em',
              '&:hover': {
                borderColor: '#FFFFFF',
                borderWidth: '2px',
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                transform: 'translateY(-2px)',
              },
            }}
          >
            WhatsApp Booking
          </Button>
        </Stack>
      </Container>

      {/* Floating Scroll Down Indicator */}
      <Box
        onClick={onDiscoverClick}
        sx={{
          position: 'absolute',
          bottom: 30,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 3,
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          color: 'rgba(255, 255, 255, 0.7)',
          transition: 'all 0.3s ease',
          '&:hover': {
            color: '#FFB703',
          },
          animation: 'bounce 2s infinite',
          '@keyframes bounce': {
            '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0) translateX(-50%)' },
            '40%': { transform: 'translateY(-10px) translateX(-50%)' },
            '60%': { transform: 'translateY(-5px) translateX(-50%)' },
          },
        }}
      >
        <Typography
          variant="caption"
          sx={{
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            fontSize: '0.65rem',
            mb: 0.5,
          }}
        >
          Scroll to Discover
        </Typography>
        <KeyboardArrowDownIcon />
      </Box>
    </Box>
  );
};

Hero.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  tagline: PropTypes.string,
  videoUrl: PropTypes.string,
  fallbackImage: PropTypes.string,
  onDiscoverClick: PropTypes.func,
  onWhatsAppClick: PropTypes.func,
};

export default Hero;
