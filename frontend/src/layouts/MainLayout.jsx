import React from 'react';
import PropTypes from 'prop-types';
import { Box } from '@mui/material';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

/**
 * Reusable Main Layout framework for The Azure Sands Resort & Spa.
 * Standardizes layout structure across multiple pages.
 * Features:
 * - Fixed/Sticky Navbar at the top (with transparent-to-solid transition support).
 * - Central content window with dynamic vertical grow.
 * - Organized responsive Footer at the bottom.
 */
const MainLayout = ({
  children,
  currentPath = '/',
  isHeroTransparent = false,
  onBookNowClick = () => console.log('Book Now Triggered'),
  onWhatsAppClick = () => console.log('WhatsApp Triggered'),
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: 'background.default',
      }}
    >
      {/* Sticky Top Navbar */}
      <Navbar
        currentPath={currentPath}
        isHeroTransparent={isHeroTransparent}
        onBookNowClick={onBookNowClick}
        onWhatsAppClick={onWhatsAppClick}
      />

      {/* Main Core Page Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          // If the navbar is NOT transparent, add padding-top to prevent text clipping.
          // Mobile headers are 70px high, desktop headers are 90px high.
          pt: isHeroTransparent ? 0 : { xs: '70px', md: '90px' },
          width: '100%',
        }}
      >
        {children}
      </Box>

      {/* Bottom Footer */}
      <Footer />
    </Box>
  );
};

MainLayout.propTypes = {
  children: PropTypes.node.isRequired,
  currentPath: PropTypes.string,
  isHeroTransparent: PropTypes.bool,
  onBookNowClick: PropTypes.func,
  onWhatsAppClick: PropTypes.func,
};

export default MainLayout;
