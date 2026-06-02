import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

/**
 * Reusable Responsive Luxury Navbar.
 * Supports:
 * - `isHeroTransparent`: If true, displays transparent on hero section, converting to solid white on scroll.
 * - Sticky placement, custom actions, and mobile overlay drawers.
 */
const Navbar = ({
  logoText = 'THE AZURE SANDS',
  navItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Rooms', path: '/rooms' },
    { label: 'Offers', path: '/offers' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ],
  onBookNowClick = () => console.log('Book Now Clicked'),
  onWhatsAppClick = () => console.log('WhatsApp Booking Clicked'),
  currentPath = '/',
  isHeroTransparent = false,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll offsets dynamically
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    if (isHeroTransparent) {
      window.addEventListener('scroll', handleScroll);
      // Run once on load to ensure state correctness
      handleScroll();
    } else {
      setScrolled(true);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isHeroTransparent]);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  // Determine styles dynamically based on scroll state
  const isNavbarWhite = !isHeroTransparent || scrolled;

  const appBarStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    zIndex: 1100,
    boxShadow: isNavbarWhite ? '0 4px 20px rgba(0, 119, 182, 0.06)' : 'none',
    backgroundColor: isNavbarWhite ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
    backdropFilter: isNavbarWhite ? 'blur(12px)' : 'none',
    borderBottom: isNavbarWhite ? '1px solid rgba(226, 232, 240, 0.8)' : '1px solid rgba(255, 255, 255, 0.1)',
    color: isNavbarWhite ? '#1E293B' : '#FFFFFF',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  };

  const navLinkStyle = {
    color: isNavbarWhite ? 'text.primary' : '#FFFFFF',
    fontFamily: '"Montserrat", sans-serif',
    fontWeight: 500,
    fontSize: '0.9rem',
    letterSpacing: '0.05em',
    position: 'relative',
    padding: '6px 12px',
    borderRadius: 0,
    backgroundColor: 'transparent',
    '&:hover': {
      color: 'primary.main',
      backgroundColor: 'transparent',
      '&::after': {
        width: '80%',
      },
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      bottom: 0,
      left: '10%',
      width: '0%',
      height: '2px',
      backgroundColor: '#0077B6',
      transition: 'width 0.3s ease',
    },
  };

  // Styled Mobile Drawer
  const drawerContent = (
    <Box sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Drawer Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography
          variant="h5"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            color: 'primary.main',
            letterSpacing: '0.05em',
          }}
        >
          {logoText}
        </Typography>
        <IconButton onClick={handleDrawerToggle} color="primary">
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Navigation List */}
      <List sx={{ mb: 'auto' }}>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton
              onClick={handleDrawerToggle}
              sx={{
                borderRadius: 2,
                mb: 1,
                backgroundColor: currentPath === item.path ? 'rgba(0, 119, 182, 0.08)' : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(0, 119, 182, 0.04)',
                },
              }}
            >
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontFamily: '"Montserrat", sans-serif',
                  fontWeight: currentPath === item.path ? 600 : 500,
                  color: currentPath === item.path ? 'primary.main' : 'text.primary',
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* CTA Buttons in Drawer */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 4 }}>
        <Button
          variant="outlined"
          color="primary"
          startIcon={<WhatsAppIcon />}
          onClick={() => {
            handleDrawerToggle();
            onWhatsAppClick();
          }}
          sx={{ width: '100%', borderColor: 'secondary.main', color: 'secondary.main' }}
        >
          WhatsApp Booking
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={() => {
            handleDrawerToggle();
            onBookNowClick();
          }}
          sx={{ width: '100%' }}
        >
          Book Now
        </Button>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar sx={appBarStyle} elevation={0}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ height: { xs: 70, md: 90 }, transition: 'height 0.3s ease' }}>
            {/* Logo */}
            <Typography
              variant="h5"
              noWrap
              component="a"
              href="/"
              sx={{
                mr: 2,
                display: 'flex',
                fontFamily: '"Playfair Display", serif',
                fontWeight: 800,
                letterSpacing: '.08em',
                color: 'inherit',
                textDecoration: 'none',
                flexGrow: { xs: 1, md: 0 },
              }}
            >
              {logoText}
            </Typography>

            {/* Desktop Nav Items */}
            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center', gap: 3 }}>
              {navItems.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <Button
                    key={item.label}
                    href={item.path}
                    sx={{
                      ...navLinkStyle,
                      color: isActive
                        ? '#0077B6'
                        : isNavbarWhite
                        ? 'text.primary'
                        : 'rgba(255, 255, 255, 0.9)',
                      fontWeight: isActive ? 600 : 500,
                      '&::after': {
                        ...navLinkStyle['&::after'],
                        width: isActive ? '80%' : '0%',
                        backgroundColor: isActive ? '#0077B6' : (isNavbarWhite ? '#0077B6' : '#FFFFFF'),
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            {/* Desktop Action CTAs */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
              <Button
                variant="outlined"
                onClick={onWhatsAppClick}
                startIcon={<WhatsAppIcon />}
                sx={{
                  borderColor: isNavbarWhite ? 'rgba(0, 119, 182, 0.4)' : 'rgba(255, 255, 255, 0.4)',
                  color: isNavbarWhite ? 'text.primary' : '#FFFFFF',
                  borderRadius: 30,
                  '&:hover': {
                    borderColor: isNavbarWhite ? '#0077B6' : '#FFFFFF',
                    backgroundColor: isNavbarWhite ? 'rgba(0, 119, 182, 0.04)' : 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                WhatsApp
              </Button>
              <Button
                variant="contained"
                onClick={onBookNowClick}
                sx={{
                  borderRadius: 30,
                  backgroundColor: isNavbarWhite ? 'primary.main' : '#FFFFFF',
                  color: isNavbarWhite ? '#FFFFFF' : '#0077B6',
                  '&:hover': {
                    backgroundColor: isNavbarWhite ? 'primary.dark' : 'rgba(255, 255, 255, 0.9)',
                  },
                }}
              >
                Book Now
              </Button>
            </Box>

            {/* Mobile Menu Icon */}
            <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
              <IconButton
                size="large"
                aria-label="navigation menu"
                onClick={handleDrawerToggle}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Drawer Overlay */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        PaperProps={{
          sx: {
            width: { xs: '280px', sm: '360px' },
            boxShadow: '-8px 0 32px rgba(30, 41, 59, 0.08)',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

Navbar.propTypes = {
  logoText: PropTypes.string,
  navItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      path: PropTypes.string.isRequired,
    })
  ),
  onBookNowClick: PropTypes.func,
  onWhatsAppClick: PropTypes.func,
  currentPath: PropTypes.string,
  isHeroTransparent: PropTypes.bool,
};

export default Navbar;
