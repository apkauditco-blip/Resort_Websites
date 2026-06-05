import React, { useState, useEffect } from 'react';
import { Box, Tooltip } from '@mui/material';

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'rooms', label: 'Villas Preview' },
  { id: 'gallery', label: 'Visual Archive' },
  { id: 'contact', label: 'VIP Concierge' },
];

/**
 * Floating side-dot navigation for the luxury resort Homepage.
 * Displays gold indicators on the right side of the viewport.
 * Tracks the scroll position to highlight the section currently in view.
 */
export const HomepageSectionNav = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const observerOptions = {
      root: null,
      // Focus on the middle-upper part of the viewport for active section tracking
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

    SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => {
      SECTIONS.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleDotClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        right: { xs: 16, md: 32 },
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 1000,
        flexDirection: 'column',
        gap: 2.5,
        alignItems: 'center',
        // Hide on very small screens for clean mobile UI
        display: { xs: 'none', sm: 'flex' },
      }}
    >
      {SECTIONS.map((sec) => {
        const isActive = activeSection === sec.id;
        return (
          <Tooltip
            key={sec.id}
            title={sec.label}
            placement="left"
            arrow
            componentsProps={{
              tooltip: {
                sx: {
                  backgroundColor: '#1A0F0A',
                  color: '#F5ECD7',
                  border: '1px solid #B8860B',
                  fontFamily: '"Montserrat", sans-serif',
                  fontSize: '0.62rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  px: 1.5,
                  py: 0.75,
                  borderRadius: 0,
                  boxShadow: '4px 4px 0 rgba(44,24,16,0.15)',
                },
              },
              arrow: {
                sx: {
                  color: '#1A0F0A',
                },
              },
            }}
          >
            <Box
              onClick={() => handleDotClick(sec.id)}
              sx={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                border: '1px solid #B8860B',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                transform: isActive ? 'scale(1.2)' : 'scale(1)',
                backgroundColor: isActive ? '#B8860B' : 'transparent',
                boxShadow: isActive ? '0 0 10px rgba(184, 134, 11, 0.4)' : 'none',
                '&::after': {
                  content: '""',
                  width: 4,
                  height: 4,
                  borderRadius: '50%',
                  backgroundColor: isActive ? '#FDFAF4' : '#B8860B',
                  transition: 'background-color 0.3s',
                },
                '&:hover': {
                  transform: 'scale(1.25)',
                  borderColor: '#B8860B',
                  backgroundColor: 'rgba(184, 134, 11, 0.15)',
                },
              }}
            />
          </Tooltip>
        );
      })}
    </Box>
  );
};

export default HomepageSectionNav;
