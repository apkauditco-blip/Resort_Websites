import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Button,
  Stack,
  IconButton,
  Toolbar,
  AppBar,
  Drawer,
  Card,
  CardContent,
  Avatar,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

// Components
import Sidebar from '../../components/dashboard/Sidebar';
import StatCard from '../../components/dashboard/StatCard';
import BookingTable from '../../components/dashboard/BookingTable';

// Icons for Stat Cards
import BookOnlineIcon from '@mui/icons-material/BookOnline';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import HotelIcon from '@mui/icons-material/Hotel';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import useSEO from '../../hooks/useSEO';

/**
 * Responsive, Premium Admin Dashboard Page.
 * Switches between Overview, Bookings, Rooms, Offers, Gallery, and Payments modules.
 * Connects statistical StatCards and BookingTables into a seamless operations suite.
 */
const Dashboard = () => {
  const [activeModule, setActiveModule] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);

  useSEO({
    title: 'Operations Desk & Concierge | The Azure Sands Resort',
    description: 'Internal resort reservations dashboard.',
    keywords: 'admin, operations, concierge',
  });

  // Inject robots noindex, nofollow to prevent search engine indexing of the admin panel
  useEffect(() => {
    let robotsEl = document.querySelector('meta[name="robots"]');
    if (!robotsEl) {
      robotsEl = document.createElement('meta');
      robotsEl.setAttribute('name', 'robots');
      document.head.appendChild(robotsEl);
    }
    robotsEl.setAttribute('content', 'noindex, nofollow');
    return () => {
      if (robotsEl) robotsEl.setAttribute('content', 'index, follow');
    };
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleModuleSelect = (module) => {
    setActiveModule(module);
    setMobileOpen(false); // Close sidebar on mobile
  };

  const handleLogout = () => {
    alert('Logged out from operations desk.');
    window.location.href = '/';
  };


  // Dynamic Header title mapper
  const getHeaderTitle = () => {
    const titles = {
      overview: 'Operational Overview',
      bookings: 'Reservations & Inquiry Log',
      rooms: 'Signature Sanctuary inventory',
      offers: 'Curated Holiday Vouchers',
      gallery: 'Visual Media Assets',
      payments: 'Transaction Ledger',
    };
    return titles[activeModule] || 'Admin Console';
  };

  /* =======================================
     VIEW 1: OVERVIEW BLOCK (MAIN WORKSPACE)
     ======================================= */
  const renderOverviewContent = () => (
    <Stack spacing={4}>
      {/* 5-KPI Stats Card Grid */}
      <Grid container spacing={3}>
        {/* KPI 1: Total Bookings */}
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard
            title="Total Bookings"
            value="1,248"
            icon={<BookOnlineIcon />}
            trend="+12.5%"
            isPositive={true}
            color="#0077B6"
            bgColor="rgba(0, 119, 182, 0.08)"
          />
        </Grid>

        {/* KPI 2: Total Revenue */}
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard
            title="Total Revenue"
            value="$452,800"
            icon={<AttachMoneyIcon />}
            trend="+18.2%"
            isPositive={true}
            color="#00B4D8"
            bgColor="rgba(0, 180, 216, 0.08)"
          />
        </Grid>

        {/* KPI 3: Pending Payments */}
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard
            title="Pending Ledger"
            value="$18,250"
            icon={<HourglassEmptyIcon />}
            trend="-4.1%"
            isPositive={false}
            color="#FFB703"
            bgColor="rgba(255, 183, 3, 0.08)"
          />
        </Grid>

        {/* KPI 4: Total Rooms */}
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard
            title="Rooms Inventory"
            value="3 Villas"
            icon={<HotelIcon />}
            trend="100% Active"
            isPositive={true}
            color="#2a9d8f"
            bgColor="rgba(42, 157, 143, 0.08)"
          />
        </Grid>

        {/* KPI 5: Active Offers */}
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard
            title="Active Packages"
            value="3 Active"
            icon={<LocalOfferIcon />}
            trend="New Release"
            isPositive={true}
            color="#9b5de5"
            bgColor="rgba(155, 93, 229, 0.08)"
          />
        </Grid>
      </Grid>

      {/* Quick Booking Log Table */}
      <Card sx={{ p: 4 }}>
        <Typography variant="h5" sx={{ mb: 3, fontFamily: '"Playfair Display", serif', fontWeight: 700 }}>
          Recent Resort Bookings
        </Typography>
        <BookingTable
          onActionClick={(action, id) => {
            alert(`Resort Operations: Triggered "${action}" approval checklist on Booking ID: ${id}`);
          }}
        />
      </Card>
    </Stack>
  );

  /* =======================================
     VIEW 2: DUMMY BLOCKS FOR SECONDARY TAB
     ======================================= */
  const renderSecondaryContent = (moduleKey) => (
    <Card sx={{ p: 5, textAlign: 'center' }}>
      <CardContent>
        <Typography variant="h4" sx={{ mb: 2, textTransform: 'capitalize' }}>
          {moduleKey} Dashboard Module
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: '500px', mx: 'auto', mb: 4 }}>
          This operations pane is configured inside the production directory framework. Connect models and REST APIs to enable active CRUD.
        </Typography>
        <Button variant="contained" color="primary" onClick={() => setActiveModule('overview')}>
          Return to Overview
        </Button>
      </CardContent>
    </Card>
  );

  const renderContentWorkspace = () => {
    switch (activeModule) {
      case 'overview':
        return renderOverviewContent();
      case 'bookings':
        return (
          <Card sx={{ p: 4 }}>
            <BookingTable
              onActionClick={(action, id) => {
                alert(`Operations: Action "${action}" completed for ${id}`);
              }}
            />
          </Card>
        );
      default:
        return renderSecondaryContent(activeModule);
    }
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'background.default' }}>
      {/* 1. Desktop Sticky Navigation Drawer */}
      <Box
        component="nav"
        sx={{ width: { lg: 280 }, flexShrink: { lg: 0 }, display: { xs: 'none', lg: 'block' } }}
      >
        <Sidebar activeModule={activeModule} onModuleSelect={handleModuleSelect} onLogoutClick={handleLogout} />
      </Box>

      {/* 2. Responsive Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }} // Better mobile performance
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { width: 280, boxShadow: '8px 0 24px rgba(0,0,0,0.1)' },
        }}
      >
        <Sidebar activeModule={activeModule} onModuleSelect={handleModuleSelect} onLogoutClick={handleLogout} />
      </Drawer>

      {/* 3. Main Frame Area */}
      <Box
        sx={{
          flexGrow: 1,
          width: { lg: `calc(100% - 280px)` },
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top Operational Action Bar */}
        <AppBar
          position="sticky"
          sx={{
            backgroundColor: '#FFFFFF',
            color: 'text.primary',
            boxShadow: '0 4px 12px rgba(30, 41, 59, 0.02)',
            borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
          }}
          elevation={0}
        >
          <Toolbar sx={{ justifyContent: 'space-between', height: 80, px: { xs: 2, lg: 4 } }}>
            <Stack direction="row" alignItems="center" spacing={1.5}>
              {/* Mobile hamburger menu */}
              <IconButton
                color="inherit"
                aria-label="open operations drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 1, display: { lg: 'none' } }}
              >
                <MenuIcon />
              </IconButton>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontWeight: 800,
                  fontSize: { xs: '1.25rem', sm: '1.5rem' },
                }}
              >
                {getHeaderTitle()}
              </Typography>
            </Stack>

            {/* Profile Avatar Snip */}
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'right' }}>
                <Typography variant="subtitle2" sx={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700 }}>
                  Admin Concierge
                </Typography>
                <Typography variant="caption" sx={{ color: 'primary.light', fontWeight: 600 }}>
                  Operations Specialist
                </Typography>
              </Box>
              <Avatar
                src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=60&fm=webp"
                alt="Profile Admin"
                sx={{
                  border: '2px solid rgba(0, 119, 182, 0.3)',
                  boxShadow: '0 4px 10px rgba(0, 119, 182, 0.1)',
                }}
              />

            </Stack>
          </Toolbar>
        </AppBar>

        {/* 4. Active Workspace Content */}
        <Box sx={{ p: { xs: 3, lg: 5 }, flexGrow: 1 }}>{renderContentWorkspace()}</Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
