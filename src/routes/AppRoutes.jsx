import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import LoadingSkeleton from '../components/common/LoadingSkeleton';

// Lazy loaded pages
const Home = lazy(() => import('../pages/Home/Home'));
const Rooms = lazy(() => import('../pages/Rooms/Rooms'));
const Contact = lazy(() => import('../pages/Contact/Contact'));
const About = lazy(() => import('../pages/About/About'));
const Gallery = lazy(() => import('../pages/Gallery/Gallery'));
const Dashboard = lazy(() => import('../pages/Admin/Dashboard'));
const Offers = lazy(() => import('../pages/Offers/Offers'));

/**
 * App Routing Map.
 * Mounts the main pages inside the router tree.
 */
const AppRoutes = () => {
  return (
    <Suspense fallback={<LoadingSkeleton />}>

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
