import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  Fab,
  Tooltip,
  Box,
  Typography,
} from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

/**
 * Premium Floating WhatsApp Widget.
 * Features:
 * - Subtle slide-in entry after scroll.
 * - Interactive pulsating notification badge showing "Online".
 * - Bouncing/pulsating micro-animations to catch user intent.
 */
const WhatsAppButton = ({
  phoneNumber = '917695042440',
  defaultMessage = 'Hi Azure Sands Resort! I am interested in inquiring about room availability and exclusive packages.',
  tooltipText = 'Online - Inquire Instantly!',
}) => {
  const [visible, setVisible] = useState(false);

  // Monitor scroll offsets before displaying the floating widget
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleClick = () => {
    const encodedText = encodeURIComponent(defaultMessage);
    const waUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
    window.open(waUrl, '_blank');
  };

  if (!visible) return null;

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: { xs: 20, md: 30 },
        right: { xs: 20, md: 30 },
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        animation: 'slideIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
        '@keyframes slideIn': {
          '0%': { transform: 'translateY(100px) scale(0)', opacity: 0 },
          '100%': { transform: 'translateY(0) scale(1)', opacity: 1 },
        },
      }}
    >
      {/* Dynamic Pulse notification tooltip tag */}
      <Box
        sx={{
          backgroundColor: '#FFFFFF',
          px: 2,
          py: 0.75,
          borderRadius: '20px',
          boxShadow: '0 6px 20px rgba(30, 41, 59, 0.08)',
          border: '1px solid rgba(226, 232, 240, 0.8)',
          display: { xs: 'none', sm: 'flex' },
          alignItems: 'center',
          gap: 1,
        }}
      >
        <Box
          sx={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#25D366',
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              backgroundColor: '#25D366',
              animation: 'pulsate 1.5s infinite ease-out',
            },
            '@keyframes pulsate': {
              '0%': { transform: 'scale(1)', opacity: 1 },
              '100%': { transform: 'scale(2.5)', opacity: 0 },
            },
          }}
        />
        <Typography
          variant="caption"
          sx={{
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 700,
            color: 'text.primary',
            fontSize: '0.7rem',
            letterSpacing: '0.02em',
          }}
        >
          Book via WhatsApp
        </Typography>
      </Box>

      {/* Primary Floating Action Button */}
      <Tooltip title={tooltipText} placement="left" arrow>
        <Fab
          onClick={handleClick}
          aria-label="chat on WhatsApp"
          sx={{
            backgroundColor: '#25D366', // Standard WhatsApp Green
            color: '#FFFFFF',
            width: { xs: 52, md: 60 },
            height: { xs: 52, md: 60 },
            boxShadow: '0 8px 24px rgba(37, 211, 102, 0.35)',
            transition: 'all 0.3s ease',
            '&:hover': {
              backgroundColor: '#20ba5a',
              transform: 'scale(1.08) rotate(8deg)',
              boxShadow: '0 12px 30px rgba(37, 211, 102, 0.45)',
            },
          }}
        >
          <WhatsAppIcon sx={{ fontSize: { xs: 28, md: 32 } }} />
        </Fab>
      </Tooltip>
    </Box>
  );
};

WhatsAppButton.propTypes = {
  phoneNumber: PropTypes.string,
  defaultMessage: PropTypes.string,
  tooltipText: PropTypes.string,
};

export default WhatsAppButton;
