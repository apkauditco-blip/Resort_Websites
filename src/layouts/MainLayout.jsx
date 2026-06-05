import React from 'react';
import PropTypes from 'prop-types';
import { Box } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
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
  onBookNowClick,
  onWhatsAppClick,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const defaultBookNow = () => {
    if (location.pathname === '/') {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (location.pathname === '/contact') {
      const el = document.getElementById('contact-form-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      navigate('/contact');
    }
  };

  const defaultWhatsApp = () => {
    window.open('https://wa.me/917695042440?text=Hello%20Azure%20Sands%20Resort!%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20stay.', '_blank');
  };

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
        onBookNowClick={onBookNowClick || defaultBookNow}
        onWhatsAppClick={onWhatsAppClick || defaultWhatsApp}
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
