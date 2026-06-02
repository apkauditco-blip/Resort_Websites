import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Box, CircularProgress, Typography } from '@mui/material';

// Lazy loaded pages
const Home = lazy(() => import('../pages/Home/Home'));
const Rooms = lazy(() => import('../pages/Rooms/Rooms'));
const Contact = lazy(() => import('../pages/Contact/Contact'));
const About = lazy(() => import('../pages/About/About'));
const Gallery = lazy(() => import('../pages/Gallery/Gallery'));
const Dashboard = lazy(() => import('../pages/Admin/Dashboard'));
const Offers = lazy(()=> import('../pages/Offers/Offers'));


// Remaining lazy placeholders

/**
 * App Routing Map.
 * Mounts the main pages inside the router tree.
 */
const AppRoutes = () => {
  return (
    <Suspense
      fallback={
        <Box sx={{ 
          height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', 
          justifyContent: 'center', alignItems: 'center', backgroundColor: '#150C07' 
        }}>
          <CircularProgress sx={{ color: '#C9A84C', mb: 3 }} size={50} thickness={2} />
          <Typography sx={{ 
            fontFamily: '"Montserrat", sans-serif', color: '#D4AF5A', 
            fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase' 
          }}>
            Preparing Your Experience
          </Typography>
        </Box>
      }
    >
      <Routes>
        {/* Primary Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<Dashboard />} />

        {/* Secondary Routes */}
        <Route path="/about" element={<About />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/gallery" element={<Gallery />} />

        {/* Fallback */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
