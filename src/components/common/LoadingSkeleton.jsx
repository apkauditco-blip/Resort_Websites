import React from 'react';
import { Box, Container, Grid, Skeleton, Stack } from '@mui/material';

/**
 * Premium, layout-matched Skeleton Loader for routing transitions.
 * Features Art Deco styling, gold/cream borders, and pulsing wave animations.
 * Completely replaces heavy loading spinners for faster perceived load times.
 */
export const LoadingSkeleton = () => {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#FDFAF4', pt: '90px' }}>
      
      {/* 1. Hero / Header Placeholder Banner */}
      <Box sx={{ width: '100%', height: { xs: 260, md: 360 }, backgroundColor: '#1A0F0A', mb: 8, position: 'relative' }}>
        <Skeleton 
          variant="rectangular" 
          animation="wave" 
          sx={{ 
            width: '100%', 
            height: '100%', 
            backgroundColor: 'rgba(184, 134, 11, 0.08)' 
          }} 
        />
        <Container maxWidth="md" sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
          <Skeleton variant="text" animation="wave" width="40%" height={24} sx={{ mx: 'auto', mb: 2, backgroundColor: 'rgba(217, 201, 168, 0.2)' }} />
          <Skeleton variant="text" animation="wave" width="80%" height={60} sx={{ mx: 'auto', backgroundColor: 'rgba(217, 201, 168, 0.3)' }} />
        </Container>
      </Box>

      {/* 2. Page Content & Listing Grid Placeholder */}
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Skeleton variant="text" animation="wave" width="20%" height={20} sx={{ mx: 'auto', mb: 2, backgroundColor: 'rgba(184, 134, 11, 0.15)' }} />
          <Skeleton variant="text" animation="wave" width="50%" height={48} sx={{ mx: 'auto', mb: 3, backgroundColor: 'rgba(26, 15, 10, 0.15)' }} />
          <Skeleton variant="rectangular" animation="wave" width="120px" height={2} sx={{ mx: 'auto', mb: 3, backgroundColor: 'rgba(184, 134, 11, 0.2)' }} />
          <Skeleton variant="text" animation="wave" width="70%" height={24} sx={{ mx: 'auto', backgroundColor: 'rgba(92, 64, 51, 0.15)' }} />
        </Box>

        {/* 3. Grid of Card Placeholders */}
        <Grid container spacing={4} sx={{ mb: 10 }}>
          {[1, 2, 3].map((item) => (
            <Grid item xs={12} md={4} key={item}>
              <Box 
                sx={{ 
                  p: 3, 
                  backgroundColor: '#FDFAF4', 
                  border: '1px solid #D9C9A8', 
                  boxShadow: '2px 2px 0 rgba(184, 134, 11, 0.08)' 
                }}
              >
                {/* Card Media image placeholder */}
                <Skeleton 
                  variant="rectangular" 
                  animation="wave" 
                  height={220} 
                  sx={{ mb: 3, backgroundColor: 'rgba(184, 134, 11, 0.06)' }} 
                />
                {/* Title */}
                <Skeleton variant="text" animation="wave" width="80%" height={28} sx={{ mb: 2, backgroundColor: 'rgba(26, 15, 10, 0.12)' }} />
                {/* Spec row */}
                <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
                  <Skeleton variant="rectangular" animation="wave" width="70px" height={20} sx={{ borderRadius: 1, backgroundColor: 'rgba(184, 134, 11, 0.08)' }} />
                  <Skeleton variant="rectangular" animation="wave" width="70px" height={20} sx={{ borderRadius: 1, backgroundColor: 'rgba(184, 134, 11, 0.08)' }} />
                  <Skeleton variant="rectangular" animation="wave" width="70px" height={20} sx={{ borderRadius: 1, backgroundColor: 'rgba(184, 134, 11, 0.08)' }} />
                </Stack>
                {/* Description */}
                <Skeleton variant="text" animation="wave" width="100%" sx={{ mb: 1, backgroundColor: 'rgba(92, 64, 51, 0.1)' }} />
                <Skeleton variant="text" animation="wave" width="90%" sx={{ mb: 3, backgroundColor: 'rgba(92, 64, 51, 0.1)' }} />
                {/* Button placeholder */}
                <Skeleton variant="rectangular" animation="wave" height={44} sx={{ backgroundColor: 'rgba(184, 134, 11, 0.15)' }} />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default LoadingSkeleton;
