import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Button, IconButton, Box,
  Container, Drawer, List, ListItem, ListItemButton, ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const pathToSectionMap = {
  '/': 'hero',
  '/about': 'about',
  '/rooms': 'rooms',
  '/offers': 'offers',
  '/gallery': 'gallery',
  '/contact': 'contact',
};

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
  onBookNowClick = () => {},
  onWhatsAppClick = () => {},
  currentPath = '/',
  isHeroTransparent = false,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const location = useLocation();
  const navigate = useNavigate();
  const isAtHome = location.pathname === '/';

  // Toggle solid/transparent navbar style based on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    if (isHeroTransparent) {
      window.addEventListener('scroll', handleScroll);
      handleScroll();
    } else {
      setScrolled(true);
    }
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHeroTransparent]);

  // Active section tracking via IntersectionObserver (Homepage scroll highlighting)
  useEffect(() => {
    if (!isAtHome) return;

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0.1,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const ids = Object.values(pathToSectionMap);
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [isAtHome]);

  const isOpaque = !isHeroTransparent || scrolled;

  const appBarSx = {
    position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1100,
    backgroundColor: isOpaque ? 'rgba(253, 250, 244, 0.96)' : 'rgba(26, 15, 10, 0.25)',
    backdropFilter: 'blur(16px)',
    borderBottom: isOpaque ? '1px solid #D9C9A8' : '1px solid rgba(255,255,255,0.12)',
    boxShadow: isOpaque ? '0 2px 20px rgba(44,24,16,0.06)' : 'none',
    color: isOpaque ? '#1A0F0A' : '#F5ECD7',
    transition: 'all 0.4s ease',
  };

  const linkColor = isOpaque ? '#1A0F0A' : 'rgba(245,236,215,0.9)';
  const activeColor = '#B8860B';

  const handleNavClick = (e, path) => {
    const sectionId = pathToSectionMap[path];
    if (isAtHome && sectionId) {
      // Home page: perform smooth scrolling to section
      e.preventDefault();
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      setMobileOpen(false);
    } else {
      // Other pages: perform standard client-side React Router navigation
      e.preventDefault();
      navigate(path);
      setMobileOpen(false);
    }
  };

  const checkIsActive = (item) => {
    if (isAtHome) {
      const sectionId = pathToSectionMap[item.path];
      if (sectionId) {
        return activeSection === sectionId;
      }
      return location.pathname === item.path;
    } else {
      return location.pathname === item.path;
    }
  };

  const drawerContent = (
    <Box sx={{ p: 4, height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#FDFAF4' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, pb: 3, borderBottom: '1px solid #D9C9A8' }}>
        <Typography variant="h5" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700, color: '#2C1810', letterSpacing: '0.08em' }}>
          {logoText}
        </Typography>
        <IconButton onClick={() => setMobileOpen(false)} sx={{ color: '#2C1810' }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <List sx={{ mb: 'auto' }}>
        {navItems.map((item) => {
          const isActive = checkIsActive(item);
          return (
            <ListItem key={item.label} disablePadding>
              <ListItemButton
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
                sx={{
                  py: 1.5, mb: 0.5,
                  borderLeft: isActive ? '3px solid #B8860B' : '3px solid transparent',
                  pl: 2,
                  '&:hover': { backgroundColor: 'rgba(184,134,11,0.05)', borderLeftColor: '#B8860B' },
                }}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontFamily: '"Montserrat", sans-serif',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '0.78rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: isActive ? '#B8860B' : '#2C1810',
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 4, pt: 3, borderTop: '1px solid #D9C9A8' }}>
        <Button variant="outlined" color="primary" startIcon={<WhatsAppIcon sx={{ color: '#25D366' }} />}
          onClick={() => { setMobileOpen(false); onWhatsAppClick(); }} fullWidth>
          WhatsApp Booking
        </Button>
        <Button variant="contained" color="primary"
          onClick={() => { setMobileOpen(false); onBookNowClick(); }} fullWidth>
          Book Now
        </Button>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar sx={appBarSx} elevation={0}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ height: { xs: 68, md: 88 }, transition: 'height 0.3s ease' }}>

            {/* Logo */}
            <Typography
              component="a"
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              variant="h5"
              noWrap
              sx={{
                mr: 3, flexGrow: { xs: 1, md: 0 }, textDecoration: 'none', color: 'inherit',
                fontFamily: '"Cormorant Garamond", serif', fontWeight: 700, letterSpacing: '0.12em',
                fontSize: { xs: '1rem', md: '1.2rem' },
              }}
            >
              {logoText}
            </Typography>

            {/* Thin separator — desktop only */}
            <Box sx={{ display: { xs: 'none', md: 'block' }, width: '1px', height: 32, backgroundColor: '#D9C9A8', mr: 3 }} />

            {/* Desktop Nav */}
            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center', gap: 0.5 }}>
              {navItems.map((item) => {
                const isActive = checkIsActive(item);
                return (
                  <Button
                    key={item.label}
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item.path)}
                    sx={{
                      borderRadius: 0,
                      fontFamily: '"Montserrat", sans-serif',
                      fontWeight: isActive ? 700 : 500,
                      fontSize: '0.72rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      px: 2, py: 1,
                      color: isActive ? activeColor : linkColor,
                      position: 'relative',
                      backgroundColor: 'transparent',
                      '&:hover': { color: activeColor, backgroundColor: 'transparent' },
                      '&::after': {
                        content: '""', position: 'absolute', bottom: 4, left: '20%',
                        width: isActive ? '60%' : '0%', height: '1px',
                        backgroundColor: '#B8860B',
                        transition: 'width 0.3s ease',
                      },
                      '&:hover::after': { width: '60%' },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            {/* Desktop CTAs */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1.5, alignItems: 'center' }}>
              <Button variant="outlined" color="primary" onClick={onWhatsAppClick}
                startIcon={<WhatsAppIcon sx={{ color: '#25D366', fontSize: '1rem' }} />}
                sx={{ fontSize: '0.68rem', letterSpacing: '0.14em', px: 2.5, py: 1,
                  borderColor: isOpaque ? '#D9C9A8' : 'rgba(245,236,215,0.35)',
                  color: isOpaque ? '#2C1810' : '#F5ECD7',
                  '&:hover': { borderColor: '#B8860B', backgroundColor: 'rgba(184,134,11,0.05)', boxShadow: '3px 3px 0 #B8860B' },
                }}>
                WhatsApp
              </Button>
              <Button variant="contained" color="primary" onClick={onBookNowClick}
                sx={{ fontSize: '0.68rem', letterSpacing: '0.14em', px: 3, py: 1 }}>
                Book Now
              </Button>
            </Box>

            {/* Mobile hamburger */}
            <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
              <IconButton onClick={() => setMobileOpen(true)} color="inherit" size="large">
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={mobileOpen} onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        PaperProps={{ sx: { width: { xs: 290, sm: 360 }, boxShadow: '-6px 0 30px rgba(44,24,16,0.12)' } }}>
        {drawerContent}
      </Drawer>
    </>
  );
};

Navbar.propTypes = {
  logoText: PropTypes.string,
  navItems: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string.isRequired, path: PropTypes.string.isRequired })),
  onBookNowClick: PropTypes.func,
  onWhatsAppClick: PropTypes.func,
  currentPath: PropTypes.string,
  isHeroTransparent: PropTypes.bool,
};

export default Navbar;
