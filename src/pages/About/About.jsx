import React from 'react';
import { Box, Container, Grid, Typography, Button } from '@mui/material';
import MainLayout from '../../layouts/MainLayout';
import useSEO from '../../hooks/useSEO';
import IMAGES from '../../constants/images';

const About = () => {
  const handleWhatsAppDirect = () => {
    window.open(
      'https://wa.me/917695042440?text=Hello%20Azure%20Sands%20Resort!%20I%20am%20inquiring%20about%20your%20story%20and%20heritage.',
      '_blank'
    );
  };

  useSEO({
    title: 'Our Heritage & Eco-Luxury Story | The Azure Sands Resort',
    description: 'Learn about the heritage of The Azure Sands Resort & Spa. Established in 1994, we combine eco-luxury architectural design with sustainable island preservation in Havelock.',
    keywords: 'The Azure Sands history, eco-friendly resort Havelock, sustainable luxury hotel Andaman, Havelock resort reviews, Andaman resort heritage',
    ogImage: IMAGES.sunsetHammock,
  });

  return (
    <MainLayout currentPath="/about" isHeroTransparent={false} onWhatsAppClick={handleWhatsAppDirect}>
      <Box sx={{ pt: { xs: 10, md: 14 }, pb: { xs: 12, md: 16 }, backgroundColor: '#F9FBFF' }}>
        <Container maxWidth="lg">
          <Grid container spacing={8} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                variant="subtitle2"
                sx={{
                  color: 'primary.main',
                  fontFamily: '"Montserrat", sans-serif',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  mb: 2,
                }}
              >
                Crafted For Timeless Journeys
              </Typography>
              <Typography variant="h2" component="h1" sx={{ mb: 3, lineHeight: 1.2 }}>
                The Story Behind Azure Sands Resort & Spa
              </Typography>

              <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                Nestled on the pristine shores of Havelock Island, Azure Sands Resort blends inspired local design with world-class hospitality.
                Every villa, walkway and poolside retreat has been created to honor the natural beauty of the Andaman Sea while offering modern comforts.
              </Typography>
              <Typography variant="body2" sx={{ mb: 4, lineHeight: 1.8, color: 'text.secondary' }}>
                From our signature wellness rituals to bespoke island excursions, our mission is to deliver a relaxed, intimate escape where every moment feels effortless.
              </Typography>
              <Button
                variant="contained"
                color="primary"
                onClick={handleWhatsAppDirect}
                sx={{ py: 1.75, px: 5, fontWeight: 700 }}
              >
                Connect With Our Concierge
              </Button>
            </Grid>

            <Grid item xs={12} md={6}>
              <Grid container spacing={3}>
                {[
                  {
                    title: 'Eco-Luxury Design',
                    description: 'Handcrafted villas and communal spaces that celebrate the island’s lush ecosystem.',
                  },
                  {
                    title: 'Island-Ready Service',
                    description: 'Personalized guest experiences, local excursions, and private dining curated daily.',
                  },
                  {
                    title: 'Wellness & Adventure',
                    description: 'Rejuvenating spa therapies, coral reef snorkeling, and guided nature trails.',
                  },
                ].map((item) => (
                  <Grid item xs={12} key={item.title}>
                    <Box
                      sx={{
                        p: 4,
                        borderRadius: 3,
                        backgroundColor: '#FFFFFF',
                        boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)',
                        height: '100%',
                      }}
                    >
                      <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 700 }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                        {item.description}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </MainLayout>
  );
};

export default About;
