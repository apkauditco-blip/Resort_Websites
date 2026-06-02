import React from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HotelIcon from '@mui/icons-material/Hotel';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import CollectionsIcon from '@mui/icons-material/Collections';
import BookOnlineIcon from '@mui/icons-material/BookOnline';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import LogoutIcon from '@mui/icons-material/Logout';

/**
 * Responsive Sidebar Navigation for Admin Panel.
 * Includes module navigation links, unified icon sets, and highlight selectors.
 */
const Sidebar = ({
  activeModule = 'overview',
  onModuleSelect = (module) => console.log('Selected:', module),
  logoText = 'AZURE ADMIN',
  onLogoutClick = () => console.log('Log out trigger'),
}) => {
  const menuItems = [
    { key: 'overview', label: 'Dashboard Overview', icon: <DashboardIcon /> },
    { key: 'bookings', label: 'Bookings Management', icon: <BookOnlineIcon /> },
    { key: 'rooms', label: 'Rooms Management', icon: <HotelIcon /> },
    { key: 'offers', label: 'Offers Management', icon: <LocalOfferIcon /> },
    { key: 'gallery', label: 'Gallery Management', icon: <CollectionsIcon /> },
    { key: 'payments', label: 'Payments Management', icon: <AccountBalanceWalletIcon /> },
  ];

  return (
    <Box
      sx={{
        width: 280,
        height: '100%',
        backgroundColor: '#0a1d37', // Luxury deep navy sidebar
        color: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      {/* Brand Header */}
      <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 0.5, borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <Typography
          variant="h6"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 800,
            letterSpacing: '0.08em',
            color: '#FFB703', // Sand Gold accent logo
          }}
        >
          {logoText}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: 'rgba(255, 255, 255, 0.5)',
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          Resort Operations Desk
        </Typography>
      </Box>

      {/* Navigation List */}
      <List sx={{ px: 2, py: 3, mb: 'auto' }}>
        {menuItems.map((item) => {
          const isActive = activeModule === item.key;
          return (
            <ListItem key={item.key} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => onModuleSelect(item.key)}
                sx={{
                  borderRadius: 2,
                  py: 1.5,
                  backgroundColor: isActive ? 'rgba(255, 183, 3, 0.08)' : 'transparent',
                  borderLeft: isActive ? '4px solid #FFB703' : 'none',
                  color: isActive ? '#FFB703' : 'rgba(255, 255, 255, 0.7)',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    color: '#FFFFFF',
                    '& .MuiListItemIcon-root': { color: '#FFFFFF' },
                  },
                  transition: 'all 0.2s ease',
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? '#FFB703' : 'rgba(255, 255, 255, 0.5)',
                    minWidth: 40,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontFamily: '"Montserrat", sans-serif',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '0.85rem',
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.05)' }} />

      {/* Log out section at the bottom */}
      <Box sx={{ p: 2 }}>
        <ListItemButton
          onClick={onLogoutClick}
          sx={{
            borderRadius: 2,
            py: 1.5,
            color: 'rgba(255, 255, 255, 0.5)',
            '&:hover': {
              backgroundColor: 'rgba(211, 47, 47, 0.08)',
              color: '#ff1744',
              '& .MuiListItemIcon-root': { color: '#ff1744' },
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText
            primary="Sign Out Desk"
            primaryTypographyProps={{
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 600,
              fontSize: '0.85rem',
            }}
          />
        </ListItemButton>
      </Box>
    </Box>
  );
};

Sidebar.propTypes = {
  activeModule: PropTypes.string,
  onModuleSelect: PropTypes.func,
  logoText: PropTypes.string,
  onLogoutClick: PropTypes.func,
};

export default Sidebar;
