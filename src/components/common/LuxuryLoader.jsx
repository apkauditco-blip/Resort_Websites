import React, { useState, useEffect } from 'react';
import { Box, Typography, Fade } from '@mui/material';

const LuxuryLoader = ({ duration = 5000, onComplete }) => {
  const [show, setShow] = useState(true);
  const [stage, setStage] = useState(0); // For sequenced animations

  useEffect(() => {
    // Reveal text stages
    const t1 = setTimeout(() => setStage(1), 500);
    const t2 = setTimeout(() => setStage(2), 2000);
    const t3 = setTimeout(() => setStage(3), 3500);
    
    // Hide loader
    const t4 = setTimeout(() => setShow(false), duration - 500); // Start fade out slightly before completion
    
    // Trigger completion callback
    const t5 = setTimeout(() => onComplete(), duration);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [duration, onComplete]);

  return (
    <Fade in={show} timeout={800}>
      <Box
        sx={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          backgroundColor: '#150C07', // Deep espresso black
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Subtle radial glow behind the logo */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at center, rgba(200, 168, 76, 0.15) 0%, transparent 60%)',
            pointerEvents: 'none',
          }}
        />

        {/* Vintage Ornamental Divider Top */}
        <Fade in={stage >= 1} timeout={1000}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4, width: 200, opacity: 0.8 }}>
            <Box sx={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, #C9A84C)' }} />
            <Box sx={{ width: 6, height: 6, border: '1px solid #C9A84C', transform: 'rotate(45deg)', flexShrink: 0 }} />
            <Box sx={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, #C9A84C)' }} />
          </Box>
        </Fade>

        {/* Main Logo Text */}
        <Fade in={stage >= 1} timeout={1500}>
          <Typography
            variant="h2"
            sx={{
              fontFamily: '"Cormorant Garamond", "Playfair Display", serif',
              fontWeight: 700,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              color: '#F5ECD7',
              textAlign: 'center',
              letterSpacing: '0.05em',
              mb: 1,
              textShadow: '0 4px 20px rgba(200, 168, 76, 0.3)',
            }}
          >
            THE AZURE SANDS
          </Typography>
        </Fade>

        {/* Subtitle / Est. */}
        <Fade in={stage >= 2} timeout={1000}>
          <Typography
            sx={{
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 600,
              fontSize: '0.7rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: '#D4AF5A',
              mb: 4,
            }}
          >
            Havelock Island · Est. 1994
          </Typography>
        </Fade>

        {/* Vintage Ornamental Divider Bottom */}
        <Fade in={stage >= 1} timeout={1000}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 6, width: 200, opacity: 0.8 }}>
            <Box sx={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, #C9A84C)' }} />
            <Box sx={{ width: 6, height: 6, border: '1px solid #C9A84C', transform: 'rotate(45deg)', flexShrink: 0 }} />
            <Box sx={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, #C9A84C)' }} />
          </Box>
        </Fade>

        {/* Luxury Progress Bar */}
        <Fade in={stage >= 3} timeout={800}>
          <Box sx={{ width: 140, height: 2, backgroundColor: 'rgba(245, 236, 215, 0.1)', overflow: 'hidden' }}>
            <Box
              sx={{
                width: '100%',
                height: '100%',
                backgroundColor: '#C9A84C',
                '@keyframes luxuryLoad': {
                  '0%': { transform: 'translateX(-100%)' },
                  '100%': { transform: 'translateX(0)' },
                },
                animation: `luxuryLoad ${duration - 3500}ms cubic-bezier(0.4, 0, 0.2, 1) forwards`,
              }}
            />
          </Box>
        </Fade>
      </Box>
    </Fade>
  );
};

export default LuxuryLoader;
