import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Stack,
  Modal,
  Rating,
  Card,
  CardContent,
} from '@mui/material';
import MainLayout from '../../layouts/MainLayout';
import Hero from './Hero';
import RoomCard from '../../components/rooms/RoomCard';
import OfferCard from '../../components/offers/OfferCard';
import GalleryGrid from '../../components/gallery/GalleryGrid';
import ContactForm from '../../components/contact/ContactForm';
import WhatsAppButton from '../../components/common/WhatsAppButton';

// Icon Imports
import PoolIcon from '@mui/icons-material/Pool';
import WifiIcon from '@mui/icons-material/Wifi';
import AirportShuttleIcon from '@mui/icons-material/AirportShuttle';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
import LandscapeIcon from '@mui/icons-material/Landscape';
import StarIcon from '@mui/icons-material/Star';
import PhoneIcon from '@mui/icons-material/Phone';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import RoomIcon from '@mui/icons-material/Room';

/**
 * Modern Luxury Andaman Resort Home Page.
 * Styled with inspiration from Soneva Resorts (Hero), LUX Resorts (Layout), and Taj Exotica (Andaman Vibe).
 */
const Home = () => {
  const [lightboxImage, setLightboxImage] = useState(null);

  // Smooth scroll handler
  const handleScrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleWhatsAppDirect = () => {
    window.open('https://wa.me/917695042440?text=Hello%20Azure%20Sands%20Resort!%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20stay.', '_blank');
  };

  return (
    <MainLayout
      currentPath="/"
      isHeroTransparent={true}
      onBookNowClick={() => handleScrollToSection('contact')}
      onWhatsAppClick={handleWhatsAppDirect}
    >
      {/* 1. Full Screen Hero Video (Soneva Style) */}
      <Hero
        title="Experience Paradise in Andaman"
        onDiscoverClick={() => handleScrollToSection('rooms')}
        onWhatsAppClick={handleWhatsAppDirect}
      />

      {/* 2. Why Choose Us / About Section (LUX Vibe) */}
      <Box id="about" sx={{ py: { xs: 10, md: 14 }, backgroundColor: '#FFFFFF' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            {/* Storytelling Content */}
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
                A Sanctuary For The Soul
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  mb: 3,
                  lineHeight: 1.25,
                }}
              >
                Where Emerald Forests Meet Sapphire Waters
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  mb: 3,
                  lineHeight: 1.8,
                }}
              >
                Tucked away on the exclusive white sands of Beach No. 5 in Havelock Island, 
                **The Azure Sands Resort & Spa** redefines tropical luxury. Inspired by the raw ecosystem of the Andamans, 
                our resort merges high-end architectural comforts with the ancient tropical majesty of the Bay of Bengal.
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  mb: 4,
                  lineHeight: 1.8,
                  color: 'text.secondary',
                }}
              >
                Walk along paths draped in tropical wild orchards, plunge into crystal clear lagoons teeming with exotic coral marine life, 
                and fall asleep to the gentle whisper of towering padauk palms. Here, time ceases to exist and pure indulgence begins.
              </Typography>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => handleScrollToSection('contact')}
                sx={{
                  py: 1.5,
                  px: 4,
                  fontWeight: 600,
                  borderColor: 'rgba(0, 119, 182, 0.4)',
                  '&:hover': {
                    borderColor: 'primary.main',
                  },
                }}
              >
                Discover Our Heritage
              </Button>
            </Grid>

            {/* Premium Overlapping Visuals */}
            <Grid item xs={12} md={6}>
              <Box sx={{ position: 'relative', width: '100%', pt: '90%' }}>
                {/* Secondary Offset Image */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: '15%',
                    left: 0,
                    width: '75%',
                    height: '75%',
                    borderRadius: 4,
                    overflow: 'hidden',
                    boxShadow: '0 12px 32px rgba(10, 29, 55, 0.08)',
                    border: '8px solid #FFFFFF',
                    zIndex: 1,
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80"
                    alt="Beach Hammock Sunset"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </Box>
                {/* Primary Forefront Image */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '75%',
                    height: '75%',
                    borderRadius: 4,
                    overflow: 'hidden',
                    boxShadow: '0 20px 48px rgba(10, 29, 55, 0.12)',
                    zIndex: 2,
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=700&q=80"
                    alt="Ocean Pool Villa Overlook"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 3. Luxury Facilities Section */}
      <Box id="facilities" sx={{ py: { xs: 10, md: 14 }, backgroundColor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="subtitle2"
              sx={{
                color: 'secondary.main',
                fontFamily: '"Montserrat", sans-serif',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                mb: 1.5,
              }}
            >
              Tailored Guest Conveniences
            </Typography>
            <Typography variant="h2" sx={{ mb: 2 }}>
              Elite Resort Privileges
            </Typography>
            <Typography variant="body1" sx={{ maxWidth: '600px', mx: 'auto', color: 'text.secondary' }}>
              We curate a seamless selection of modern luxuries designed to soothe your senses and heighten your sense of adventure.
            </Typography>
          </Box>

          <Grid container spacing={3.5}>
            {[
              { icon: <PoolIcon sx={{ fontSize: 40 }} />, title: 'Infinity Swimming Pool', desc: 'Overlooking the azure waves with luxury daybeds and curated cocktails.' },
              { icon: <WifiIcon sx={{ fontSize: 40 }} />, title: 'Complimentary Ultra WiFi', desc: 'High-speed internet connection across the beach, villas, and common lounges.' },
              { icon: <AirportShuttleIcon sx={{ fontSize: 40 }} />, title: 'VIP Airport & Ferry Pickup', desc: 'Seamless private transfers from Port Blair directly to our Havelock lobby.' },
              { icon: <RestaurantIcon sx={{ fontSize: 40 }} />, title: 'Beachfront Fine Dining', desc: 'Gourmet seafood and local organic delicacies under fairy lights at the shore.' },
              { icon: <BeachAccessIcon sx={{ fontSize: 40 }} />, title: 'Direct Private Beach Access', desc: 'Step out from your private deck directly onto raw powdery white sand.' },
              { icon: <LandscapeIcon sx={{ fontSize: 40 }} />, title: 'Professional Scuba Diving', desc: 'Explore famous Andaman reefs with certified PADI dive masters.' },
            ].map((facility, idx) => (
              <Grid item xs={12} sm={6} md={4} key={idx}>
                <Card
                  sx={{
                    height: '100%',
                    p: 4,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                  }}
                >
                  <Box
                    sx={{
                      color: 'primary.main',
                      backgroundColor: 'rgba(0, 119, 182, 0.05)',
                      p: 2.5,
                      borderRadius: '50%',
                      mb: 3,
                      display: 'flex',
                    }}
                  >
                    {facility.icon}
                  </Box>
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      fontFamily: '"Playfair Display", serif',
                      fontWeight: 700,
                      mb: 1.5,
                    }}
                  >
                    {facility.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      fontFamily: '"Montserrat", sans-serif',
                      lineHeight: 1.6,
                    }}
                  >
                    {facility.desc}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 4. Rooms Grid Section */}
      <Box id="rooms" sx={{ py: { xs: 10, md: 6 }, backgroundColor: '#FFFFFF' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="subtitle2"
              sx={{
                color: 'primary.main',
                fontFamily: '"Montserrat", sans-serif',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                mb: 1.5,
              }}
            >
              Choose Your Sanctuary
            </Typography>
            <Typography variant="h2" sx={{ mb: 2 }}>
              Signature Villas & Suites
            </Typography>
            <Typography variant="body1" sx={{ maxWidth: '600px', mx: 'auto', color: 'text.secondary' }}>
              Every room is meticulously designed with local woods, custom glass walls, and spacious sun decks overlooking paradise.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {[
              {
                id: 'villa',
                title: 'Oceanfront Private Pool Villa',
                image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
                price: 450,
                maxGuests: 3,
                size: '120 sqm',
                view: '180° Ocean View',
                amenities: ['Private Pool', 'Outdoor Shower', 'Personal Butler', 'Oceanfront Deck'],
              },
              {
                id: 'suite',
                title: 'Azure Jacuzzi Suite',
                image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
                price: 320,
                maxGuests: 2,
                size: '85 sqm',
                view: 'Partial Lagoon View',
                amenities: ['Private Jacuzzi', 'Balcony Lounge', 'Gourmet Minibar', 'Espresso Machine'],
              },
              {
                id: 'cottage',
                title: 'Tropical Garden Cottage',
                image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80',
                price: 220,
                maxGuests: 4,
                size: '70 sqm',
                view: 'Tropical Garden View',
                amenities: ['Outdoor Bath', 'Lush Private Garden', 'Double Bed Space', 'Hammock Access'],
              },
            ].map((room) => (
              <Grid item xs={12} md={4} key={room.id}>
                <RoomCard
                  id={room.id}
                  title={room.title}
                  image={room.image}
                  price={room.price}
                  maxGuests={room.maxGuests}
                  size={room.size}
                  view={room.view}
                  amenities={room.amenities}
                  onBookClick={() => handleScrollToSection('contact')}
                />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 5. Special Offers & Vouchers */}
      <Box id="offers" sx={{ py: { xs: 10, md: 14 }, backgroundColor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="subtitle2"
              sx={{
                color: 'secondary.main',
                fontFamily: '"Montserrat", sans-serif',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                mb: 1.5,
              }}
            >
              Curated Island Getaways
            </Typography>
            <Typography variant="h2" sx={{ mb: 2 }}>
              Exclusive Packages & Offers
            </Typography>
            <Typography variant="body1" sx={{ maxWidth: '600px', mx: 'auto', color: 'text.secondary' }}>
              Indulge in tailored vacation packages built around wellness, diving adventure, or romantic honeymoons.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {[
              {
                id: 'honeymoon',
                title: 'Romantic Honeymoon Getaway',
                description: 'A custom sensory escape featuring a romantic beach canopy dinner, couple spa therapies, and fresh tropical flowers.',
                image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
                tag: 'Honeymoon Special',
                priceDetail: '5 Days / 4 Nights',
                inclusions: ['Candlelit Dining On Beach', '60-Min Aromatherapy Couple Spa', 'Exclusive Ferry Transfers'],
              },
              {
                id: 'scuba',
                title: 'Underwater Scuba Diving Expedition',
                description: 'Immerse yourself in world-class Havelock reefs. Includes certified PADI guides, full dive gear, and luxury villa stay.',
                image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
                tag: 'Adventure Special',
                priceDetail: '6 Days / 5 Nights',
                inclusions: ['4 Guided Deep Reef Dives', 'Certified PADI Dive Instructors', 'Full Scuba Equipment Provided'],
              },
              {
                id: 'family',
                title: 'Luxury Family Island Retreat',
                description: 'Create unforgettable family memories with multi-bedroom suite privileges, guided island tours, and kids beach sports.',
                image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
                tag: 'Family Special',
                priceDetail: '7 Days / 6 Nights',
                inclusions: ['Guided Havelock Boat Tours', 'Kids Beach Sports Access', 'Private Island BBQ Night'],
              },
            ].map((offer) => (
              <Grid item xs={12} md={4} key={offer.id}>
                <OfferCard
                  id={offer.id}
                  title={offer.title}
                  description={offer.description}
                  image={offer.image}
                  tag={offer.tag}
                  priceDetail={offer.priceDetail}
                  inclusions={offer.inclusions}
                  onInquireClick={() => handleScrollToSection('contact')}
                />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 6. Filterable Photo Gallery (Masonry style lightbox) */}
      <Box id="gallery" sx={{ py: { xs: 10, md: 14 }, backgroundColor: '#FFFFFF' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="subtitle2"
              sx={{
                color: 'primary.main',
                fontFamily: '"Montserrat", sans-serif',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                mb: 1.5,
              }}
            >
              Capturing Island Moments
            </Typography>
            <Typography variant="h2" sx={{ mb: 2 }}>
              Resort Gallery Preview
            </Typography>
            <Typography variant="body1" sx={{ maxWidth: '600px', mx: 'auto', color: 'text.secondary' }}>
              A visual glimpse into the breathtaking settings that await you in Havelock.
            </Typography>
          </Box>

          <GalleryGrid onImageClick={(image) => setLightboxImage(image.url)} />
        </Container>
      </Box>

      {/* 7. Testimonials Section (LUX Vibe) */}
      <Box id="reviews" sx={{ py: { xs: 10, md: 14 }, backgroundColor: 'background.default' }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="subtitle2"
              sx={{
                color: 'secondary.main',
                fontFamily: '"Montserrat", sans-serif',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                mb: 1.5,
              }}
            >
              Voices of Paradise
            </Typography>
            <Typography variant="h2" sx={{ mb: 2 }}>
              Guest Testimonials
            </Typography>
          </Box>

          {/* Testimonial slider cards */}
          <Stack spacing={4}>
            {[
              {
                name: 'Samantha & Keith',
                status: 'Honeymoon Couple • Oct 2025',
                rating: 5,
                title: 'Absolutely Breathtaking Experience!',
                comment: 'The private pool villa exceeded all our expectations. Stepping out directly on Havelock Beach under padauk trees, private candlelit dining, and the incredible scuba diving reef... Truly an unforgettable tropical dream!',
              },
              {
                name: 'Dr. Rahul Sharma',
                status: 'Family Retreat • Dec 2025',
                rating: 5,
                title: 'High-end Hospitality in Untamed Nature',
                comment: 'The Azure Sands combines 5-star hotel luxury with Havelock’s raw beauty. The PADI dive center was professional, VIP ferry pick-ups were completely stress-free, and food at the oceanfront restaurant was phenomenal.',
              },
            ].map((review, index) => (
              <Card key={index} sx={{ p: { xs: 3, md: 5 }, borderRadius: 4 }}>
                <CardContent sx={{ p: 0 }}>
                  <Stack direction="row" spacing={1} sx={{ mb: 2, color: '#FFB703' }}>
                    <Rating value={review.rating} readOnly emptyIcon={<StarIcon style={{ opacity: 0.55 }} />} />
                  </Stack>
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      fontFamily: '"Playfair Display", serif',
                      fontWeight: 700,
                      mb: 2,
                      color: 'text.primary',
                    }}
                  >
                    "{review.title}"
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      fontFamily: '"Montserrat", sans-serif',
                      lineHeight: 1.7,
                      color: 'text.secondary',
                      fontStyle: 'italic',
                      mb: 3,
                    }}
                  >
                    {review.comment}
                  </Typography>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontFamily: '"Montserrat", sans-serif',
                          fontWeight: 700,
                          fontSize: '0.95rem',
                          color: 'text.primary',
                        }}
                      >
                        {review.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: '"Montserrat", sans-serif',
                          color: 'primary.light',
                          fontWeight: 600,
                        }}
                      >
                        {review.status}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* 8. Contact, Form & Map Section */}
      <Box id="contact" sx={{ py: { xs: 10, md: 14 }, backgroundColor: '#FFFFFF' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="stretch">
            {/* VIP Contact Details & Direct Map */}
            <Grid item xs={12} md={5} sx={{ display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ mb: 5 }}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    color: 'primary.main',
                    fontFamily: '"Montserrat", sans-serif',
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    mb: 1.5,
                  }}
                >
                  Start Your Journey
                </Typography>
                <Typography variant="h2" sx={{ mb: 2.5 }}>
                  VIP Booking Concierge
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                  Our team is available 24/7 to construct tailored island experiences, confirm ferry bookings, and arrange private charters.
                </Typography>
              </Box>

              {/* Direct channels */}
              <Stack spacing={3} sx={{ mb: 5 }}>
                {[
                  { icon: <PhoneIcon />, title: 'Direct Reservations', val: '+91 98765 43210' },
                  { icon: <MailOutlineIcon />, title: 'VIP Email Inquiries', val: 'bookings@azuresandsresort.com' },
                  { icon: <RoomIcon />, title: 'Resort Location', val: 'Beach No. 5, Havelock Island, Andaman, India' },
                ].map((item, idx) => (
                  <Stack key={idx} direction="row" spacing={2.5} alignItems="center">
                    <Box
                      sx={{
                        color: 'secondary.main',
                        backgroundColor: 'rgba(0, 180, 216, 0.05)',
                        p: 1.75,
                        borderRadius: 3,
                        display: 'flex',
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: '"Montserrat", sans-serif',
                          fontWeight: 700,
                          color: 'text.secondary',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontFamily: '"Montserrat", sans-serif',
                          fontWeight: 600,
                          color: 'text.primary',
                        }}
                      >
                        {item.val}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>

              {/* Mock Google Map Container */}
              <Box
                sx={{
                  flexGrow: 1,
                  minHeight: '220px',
                  borderRadius: 4,
                  overflow: 'hidden',
                  position: 'relative',
                  border: '1px solid rgba(226, 232, 240, 0.8)',
                  boxShadow: '0 8px 24px rgba(30, 41, 59, 0.02)',
                }}
              >
                {/* Visual Premium Map Mockup with Andaman Sea */}
                <Box
                  sx={{
                    width: '100%',
                    height: '100%',
                    backgroundImage: 'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'grayscale(30%) contrast(110%)',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(10, 29, 55, 0.15)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Card
                    sx={{
                      p: 2,
                      maxWidth: '85%',
                      textAlign: 'center',
                      borderRadius: 3,
                      boxShadow: '0 8px 30px rgba(10, 29, 55, 0.2)',
                    }}
                  >
                    <Typography variant="subtitle2" sx={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700 }}>
                      The Azure Sands Resort
                    </Typography>
                    <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', mb: 1 }}>
                      Havelock Island, Andaman
                    </Typography>
                    <Button
                      variant="contained"
                      size="small"
                      href="https://maps.google.com"
                      target="_blank"
                      sx={{ py: 0.5, borderRadius: 2 }}
                    >
                      Get Directions
                    </Button>
                  </Card>
                </Box>
              </Box>
            </Grid>

            {/* Inquiries WhatsApp form */}
            <Grid item xs={12} md={7}>
              <ContactForm />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Floating Active WhatsApp button */}
      <WhatsAppButton />

      {/* Custom Lightbox Modal */}
      <Modal
        open={!!lightboxImage}
        onClose={() => setLightboxImage(null)}
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(10, 29, 55, 0.9)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <Box
          onClick={() => setLightboxImage(null)}
          sx={{
            maxWidth: '90%',
            maxHeight: '90%',
            outline: 'none',
            position: 'relative',
            cursor: 'pointer',
          }}
        >
          {lightboxImage && (
            <img
              src={lightboxImage}
              alt="High Res Lightbox"
              style={{
                width: '100%',
                maxHeight: '85vh',
                objectFit: 'contain',
                borderRadius: '8px',
                boxShadow: '0 12px 64px rgba(0,0,0,0.5)',
              }}
            />
          )}
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              textAlign: 'center',
              color: 'rgba(255, 255, 255, 0.6)',
              mt: 2,
              fontFamily: '"Montserrat", sans-serif',
            }}
          >
            Click anywhere to close preview
          </Typography>
        </Box>
      </Modal>
    </MainLayout>
  );
};

export default Home;
