import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Button, Stack, Container } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

/**
 * Vintage Luxury Hero Section.
 * Full-screen video background with warm sepia overlay, Art Deco typography,
 * and a cinematic Netflix-style fade-in once the video is buffered.
 */
const Hero = ({
  title = 'Experience the Art of Island Luxury',
  subtitle = 'Andaman Resort & Spa  ·  Est. 1994  ·  Havelock Island',
  tagline = 'Where jungle greens meet ocean blues in timeless splendour.',
  videoUrl = '/videos/hero.mp4',
  fallbackImage = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80',
  onDiscoverClick = () => {},
  onWhatsAppClick = () => {},
}) => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef(null);

  // Programmatically set muted + trigger play to satisfy browser autoplay policies
  // Also handle cached videos where loadeddata fires before React attaches the handler
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.playsInline = true;

      // If browser already has the video cached, readyState >= 2 means data is available
      if (video.readyState >= 2) {
        setVideoLoaded(true);
      }

      video.play().catch(() => {
        // Autoplay blocked — fallback image is already visible
      });
    }
  }, []);

  return (
    <Box sx={{
      height: '100vh', width: '100%', position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', backgroundColor: '#150C07',
    }}>

      {/* Fallback static image */}
      <Box sx={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `url(${fallbackImage})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        filter: 'sepia(25%) contrast(110%) brightness(0.85)',
        transform: videoLoaded ? 'scale(1.02)' : 'scale(1.08)',
        transition: 'transform 10s ease-out',
      }} />

      {/* Video — native element for reliable autoplay */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onLoadedData={() => setVideoLoaded(true)}
        style={{
          position: 'absolute', top: 0, left: 0, zIndex: 1,
          width: '100%', height: '100%', objectFit: 'cover',
          opacity: videoLoaded ? 1 : 0,
          transition: 'opacity 2s ease',
          filter: 'sepia(18%) contrast(108%) brightness(0.88)',
        }}
      >
        <source src={videoUrl} type="video/mp4" />
      </video>

      {/* Rich vintage dark overlay — vignette gradient */}
      <Box sx={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: `
          radial-gradient(ellipse at center, rgba(26,15,10,0.25) 0%, rgba(26,15,10,0.65) 100%),
          linear-gradient(to bottom, rgba(26,15,10,0.55) 0%, rgba(26,15,10,0.2) 45%, rgba(26,15,10,0.75) 100%)
        `,
      }} />

      {/* Ornamental corner frames */}
      {['topleft','topright','bottomleft','bottomright'].map((pos) => {
        const isTop = pos.includes('top');
        const isLeft = pos.includes('left');
        return (
          <Box key={pos} sx={{
            position: 'absolute', zIndex: 3, width: 60, height: 60,
            top: isTop ? 28 : 'auto', bottom: isTop ? 'auto' : 28,
            left: isLeft ? 28 : 'auto', right: isLeft ? 'auto' : 28,
            borderTop: isTop ? '1px solid rgba(200,168,76,0.5)' : 'none',
            borderBottom: isTop ? 'none' : '1px solid rgba(200,168,76,0.5)',
            borderLeft: isLeft ? '1px solid rgba(200,168,76,0.5)' : 'none',
            borderRight: isLeft ? 'none' : '1px solid rgba(200,168,76,0.5)',
            display: { xs: 'none', md: 'block' },
          }} />
        );
      })}

      {/* Hero content */}
      <Container maxWidth="md" sx={{
        position: 'relative', zIndex: 4,
        textAlign: 'center', color: '#F5ECD7',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        px: { xs: 3, md: 6 },
      }}>

        {/* Ornamental top rule */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3, width: '100%', maxWidth: 420 }}>
          <Box sx={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, rgba(200,168,76,0.7))' }} />
          <Typography sx={{ fontFamily: '"Montserrat", sans-serif', fontSize: '0.6rem', letterSpacing: '0.3em', color: '#C9A84C', textTransform: 'uppercase' }}>
            Est. 1994
          </Typography>
          <Box sx={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, rgba(200,168,76,0.7))' }} />
        </Box>

        {/* Subtitle */}
        <Typography variant="subtitle2" sx={{
          fontFamily: '"Montserrat", sans-serif', fontWeight: 600,
          letterSpacing: '0.28em', color: '#D4AF5A', mb: 3,
          fontSize: { xs: '0.65rem', sm: '0.75rem' },
          animation: 'fadeInDown 1s ease',
        }}>
          {subtitle}
        </Typography>

        {/* Main serif headline */}
        <Typography variant="h1" sx={{
          fontFamily: '"Cormorant Garamond", "Playfair Display", serif',
          fontWeight: 700, mb: 3.5,
          fontSize: { xs: '2.6rem', sm: '3.8rem', md: '4.8rem' },
          lineHeight: 1.1,
          color: '#F5ECD7',
          textShadow: '0 4px 24px rgba(26,15,10,0.6)',
          fontStyle: 'italic',
          animation: 'fadeInUp 1.2s ease',
        }}>
          {title}
        </Typography>

        {/* Tagline */}
        <Typography variant="body1" sx={{
          fontFamily: '"EB Garamond", serif', fontStyle: 'italic',
          mb: 6, maxWidth: 560, lineHeight: 1.7,
          fontSize: { xs: '1rem', sm: '1.2rem' },
          color: 'rgba(245,236,215,0.82)',
          animation: 'fadeInUp 1.4s ease',
        }}>
          {tagline}
        </Typography>

        {/* CTAs */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5}
          sx={{ width: { xs: '100%', sm: 'auto' }, animation: 'fadeInUp 1.6s ease' }}>

          <Button onClick={onDiscoverClick} sx={{
            borderRadius: 0, px: 5, py: 1.75,
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 600, fontSize: '0.72rem', letterSpacing: '0.2em',
            textTransform: 'uppercase',
            backgroundColor: '#C9A84C', color: '#1A0F0A',
            border: '1px solid #C9A84C',
            '&:hover': { backgroundColor: '#B8860B', boxShadow: '4px 4px 0 rgba(245,236,215,0.3)' },
          }}>
            Explore Villas
          </Button>

          <Button onClick={onWhatsAppClick}
            startIcon={<WhatsAppIcon sx={{ color: '#25D366', fontSize: '1rem !important' }} />}
            sx={{
              borderRadius: 0, px: 4, py: 1.75,
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 600, fontSize: '0.72rem', letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#F5ECD7', borderColor: 'rgba(245,236,215,0.4)', borderWidth: '1px',
              border: '1px solid rgba(245,236,215,0.4)',
              backgroundColor: 'rgba(245,236,215,0.06)',
              backdropFilter: 'blur(8px)',
              '&:hover': { borderColor: '#C9A84C', color: '#C9A84C', backgroundColor: 'rgba(200,168,76,0.08)' },
            }}>
            WhatsApp Booking
          </Button>
        </Stack>
      </Container>

      {/* Scroll indicator */}
      <Box onClick={onDiscoverClick} sx={{
        position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
        zIndex: 4, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center',
        color: 'rgba(245,236,215,0.5)',
        transition: 'color 0.3s',
        '&:hover': { color: '#C9A84C' },
        '@keyframes bob': {
          '0%,100%': { transform: 'translateY(0) translateX(-50%)' },
          '50%': { transform: 'translateY(-8px) translateX(-50%)' },
        },
        animation: 'bob 2.5s ease-in-out infinite',
      }}>
        <Typography sx={{ fontFamily: '"Montserrat", sans-serif', fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', mb: 0.5 }}>
          Scroll
        </Typography>
        <KeyboardArrowDownIcon sx={{ fontSize: 20 }} />
      </Box>
    </Box>
  );
};

Hero.propTypes = {
  title: PropTypes.string, subtitle: PropTypes.string, tagline: PropTypes.string,
  videoUrl: PropTypes.string, fallbackImage: PropTypes.string,
  onDiscoverClick: PropTypes.func, onWhatsAppClick: PropTypes.func,
};

export default Hero;
