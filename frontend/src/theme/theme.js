import { createTheme } from '@mui/material/styles';

/**
 * Modern Material UI Theme configuration for The Azure Sands Resort & Spa.
 * Designed with a premium luxury beach resort aesthetic, featuring ocean blues,
 * vibrant turquoise accents, rich sand-gold highlights, and clean typography.
 */
const theme = createTheme({
  // Responsive Breakpoints
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },

  // Color Palette
  palette: {
    mode: 'light',
    primary: {
      main: '#0077B6',       // Deep Ocean Blue
      light: '#4EA8DE',      // Gentle Coastal Blue
      dark: '#005683',       // Abyssal Navy
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#00B4D8',       // Bright Turquoise
      light: '#90E0EF',      // Soft Lagoon Teal
      dark: '#0096C7',       // Shallow Reef Blue
      contrastText: '#FFFFFF',
    },
    warning: {
      main: '#FFB703',       // Warm Sand-Gold Accent
      light: '#FFD166',      // Golden Sunrise
      dark: '#E8A400',       // Deep Sunset Bronze
      contrastText: '#1E293B',
    },
    background: {
      default: '#F8FAFC',    // Soft Slate White (Fresh, clean resort background)
      paper: '#FFFFFF',      // Pure White for Cards and Surfaces
    },
    text: {
      primary: '#1E293B',    // Dark Slate/Navy (Luxury reading experience)
      secondary: '#475569',  // Medium Slate (Legible subtitles)
      disabled: '#94A3B8',   // Light Muted Gray
    },
    divider: '#E2E8F0',      // Soft divider borders
  },

  // Typography System
  typography: {
    fontFamily: '"Montserrat", "Inter", "Helvetica", "Arial", sans-serif',
    
    // Serif styling for luxury editorial headers
    h1: {
      fontFamily: '"Playfair Display", "Georgia", serif',
      fontWeight: 700,
      fontSize: '3.25rem',
      lineHeight: 1.15,
      letterSpacing: '-0.02em',
      color: '#1E293B',
    },
    h2: {
      fontFamily: '"Playfair Display", "Georgia", serif',
      fontWeight: 600,
      fontSize: '2.5rem',
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
      color: '#1E293B',
    },
    h3: {
      fontFamily: '"Playfair Display", "Georgia", serif',
      fontWeight: 600,
      fontSize: '2rem',
      lineHeight: 1.25,
      color: '#1E293B',
    },
    h4: {
      fontFamily: '"Playfair Display", "Georgia", serif',
      fontWeight: 500,
      fontSize: '1.5rem',
      lineHeight: 1.3,
      color: '#1E293B',
    },
    h5: {
      fontFamily: '"Playfair Display", "Georgia", serif',
      fontWeight: 500,
      fontSize: '1.25rem',
      lineHeight: 1.4,
      color: '#1E293B',
    },
    h6: {
      fontFamily: '"Playfair Display", "Georgia", serif',
      fontWeight: 500,
      fontSize: '1.1rem',
      lineHeight: 1.4,
      color: '#1E293B',
    },
    
    // Sans-serif details for high readability
    subtitle1: {
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 500,
      fontSize: '1.05rem',
      lineHeight: 1.5,
      letterSpacing: '0.01em',
    },
    subtitle2: {
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 500,
      fontSize: '0.875rem',
      lineHeight: 1.5,
      letterSpacing: '0.02em',
    },
    body1: {
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 400,
      fontSize: '1rem',
      lineHeight: 1.6,
      letterSpacing: '0.01em',
      color: '#475569',
    },
    body2: {
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 400,
      fontSize: '0.875rem',
      lineHeight: 1.6,
      letterSpacing: '0.01em',
      color: '#475569',
    },
    button: {
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 600,
      fontSize: '0.875rem',
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
    },
    caption: {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '0.75rem',
      letterSpacing: '0.02em',
      color: '#94A3B8',
    },
  },

  // Spacing System (Factor of 8px)
  spacing: 8,

  // Global Border Radius (Soft luxury rounding)
  shape: {
    borderRadius: 12,
  },

  // Component Custom Overrides
  components: {
    // Custom Buttons
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 30, // Elegant rounded capsule layout
          padding: '10px 28px',
          boxShadow: 'none',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 18px rgba(0, 119, 182, 0.15)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #0077B6 0%, #00B4D8 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #005683 0%, #0077B6 100%)',
            boxShadow: '0 8px 24px rgba(0, 119, 182, 0.25)',
          },
        },
        containedWarning: {
          color: '#1E293B',
          background: 'linear-gradient(135deg, #FFB703 0%, #FFD166 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #E8A400 0%, #FFB703 100%)',
            boxShadow: '0 8px 24px rgba(255, 183, 3, 0.25)',
          },
        },
        outlinedPrimary: {
          borderWidth: '1.5px',
          borderColor: '#0077B6',
          '&:hover': {
            borderWidth: '1.5px',
            backgroundColor: 'rgba(0, 119, 182, 0.04)',
          },
        },
      },
    },

    // Custom Cards
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundColor: '#FFFFFF',
          boxShadow: '0 8px 32px rgba(30, 41, 59, 0.03)', // Subtle premium shadows
          border: '1px solid rgba(226, 232, 240, 0.6)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          overflow: 'hidden',
          '&:hover': {
            transform: 'translateY(-6px)',
            boxShadow: '0 20px 40px rgba(0, 119, 182, 0.06)',
            borderColor: 'rgba(0, 180, 216, 0.3)',
          },
        },
      },
    },

    // Paper Surfaces
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
        elevation1: {
          boxShadow: '0 8px 32px rgba(30, 41, 59, 0.03)',
        },
        elevation2: {
          boxShadow: '0 12px 36px rgba(30, 41, 59, 0.05)',
        },
      },
    },

    // Form inputs and selections
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: '#FFFFFF',
          transition: 'all 0.2s ease',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#E2E8F0',
            borderWidth: '1px',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#00B4D8',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderWidth: '2px',
            borderColor: '#0077B6',
          },
        },
      },
    },

    // App Bar customizations
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(12px)', // Premium glassmorphism
          color: '#1E293B',
        },
      },
    },
  },
});

export default theme;
