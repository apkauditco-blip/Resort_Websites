import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';
import MainLayout from '../../layouts/MainLayout';
import OfferCard from '../../components/offers/OfferCard';
import useSEO from '../../hooks/useSEO';
import IMAGES from '../../constants/images';

const sampleOffers = [
  {
    id: 'offer-honeymoon',
    title: 'Romantic Honeymoon Escapes',
    description: 'Ignite your romance in paradise with beach side dinners and couple spa therapies.',
    image: IMAGES.sunsetHammock,
    tag: 'Honeymoon Exclusive',
    priceDetail: '5 Days / 4 Nights',
  },
  {
    id: 'offer-wellness',
    title: 'Wellness Retreat',
    description: 'A restorative stay with daily yoga, spa therapies and curated nature walks.',
    image: IMAGES.wellnessRetreat,
    tag: 'Wellness',
    priceDetail: '3 Days / 2 Nights',
  },
  {
    id: 'offer-adventure',
    title: 'Andaman Adventure Package',
    description: 'Diving, snorkelling, island hopping and guided reef exploration.',
    image: IMAGES.scubaAdventure,
    tag: 'Adventure',
    priceDetail: '4 Days / 3 Nights',
  },
];

const Offers = () => {
  const handleInquire = (offerId) => {
    window.open(
      `https://wa.me/917695042440?text=I'm%20interested%20in%20the%20offer%20${encodeURIComponent(offerId)}`,
      '_blank'
    );
  };

  useSEO({
    title: 'Exclusive Packages & Honeymoon Offers | The Azure Sands Resort',
    description: 'Save on your Havelock Island vacation. Explore our honeymoon specials, PADI scuba diving packages, and wellness retreats at The Azure Sands Resort & Spa.',
    keywords: 'Andaman honeymoon packages, resort offers Havelock, scuba diving packages Andaman, luxury wellness retreat India, hotel deals Havelock',
    ogImage: IMAGES.sunsetHammock,
  });

  return (
    <MainLayout currentPath="/offers" isHeroTransparent={false}>
      <Box sx={{ pt: { xs: 10, md: 14 }, pb: { xs: 10, md: 16 }, backgroundColor: '#FFFFFF' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="subtitle2" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              Exclusive Packages
            </Typography>
            <Typography variant="h2" component="h1" sx={{ mb: 2 }}>
              Handpicked Offers For Every Traveller
            </Typography>
          </Box>


          <Grid container spacing={3}>
            {sampleOffers.map((offer) => (
              <Grid item xs={12} sm={6} md={4} key={offer.id}>
                <OfferCard {...offer} onInquireClick={handleInquire} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </MainLayout>
  );
};

export default Offers;
