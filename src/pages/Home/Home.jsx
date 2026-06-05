import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Grid, Typography, Button, Stack,
  Modal, Rating, Card, CardContent, Fade, Grow,
} from '@mui/material';
import MainLayout from '../../layouts/MainLayout';
import Hero from './Hero';
import RoomCard from '../../components/rooms/RoomCard';
import OfferCard from '../../components/offers/OfferCard';
import GalleryGrid from '../../components/gallery/GalleryGrid';
import ContactForm from '../../components/contact/ContactForm';
import WhatsAppButton from '../../components/common/WhatsAppButton';
import HomepageSectionNav from '../../components/common/HomepageSectionNav';
import IMAGES from '../../constants/images';

import PoolIcon from '@mui/icons-material/Pool';
import WifiIcon from '@mui/icons-material/Wifi';
import AirportShuttleIcon from '@mui/icons-material/AirportShuttle';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
import LandscapeIcon from '@mui/icons-material/Landscape';
import PhoneIcon from '@mui/icons-material/Phone';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import RoomIcon from '@mui/icons-material/Room';
import StarIcon from '@mui/icons-material/Star';

import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import useSEO from '../../hooks/useSEO';

/* ── Scroll Reveal wrapper ─────────────────────────────── */
const ScrollReveal = ({ children, delay = 0, style = {} }) => {
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.08 });
  return (
    <div ref={ref} className={`reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}
      style={{ height: '100%', transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
};

/* ── Ornamental section heading ────────────────────────── */
const SectionHeading = ({ label, title, subtitle }) => (
  <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 9 } }}>
    <Typography sx={{
      fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
      fontSize: '0.65rem', letterSpacing: '0.28em', textTransform: 'uppercase',
      color: '#B8860B', mb: 2,
    }}>
      {label}
    </Typography>
    <Typography variant="h2" sx={{ color: '#1A0F0A', mb: 2, fontStyle: 'italic' }}>
      {title}
    </Typography>
    {/* Ornamental rule */}
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, maxWidth: 340, mx: 'auto', mb: subtitle ? 2.5 : 0 }}>
      <Box sx={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, #B8860B)' }} />
      <Box sx={{ width: 6, height: 6, border: '1px solid #B8860B', transform: 'rotate(45deg)', flexShrink: 0 }} />
      <Box sx={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, #B8860B)' }} />
    </Box>
    {subtitle && (
      <Typography variant="body1" sx={{ maxWidth: 580, mx: 'auto', color: '#5C4033', fontStyle: 'italic' }}>
        {subtitle}
      </Typography>
    )}
  </Box>
);

/* ═══════════════════════════════════════════════════════ */

const Home = () => {
  const [lightboxImage, setLightboxImage] = useState(null);
  const navigate = useNavigate();

  useSEO({
    title: 'The Azure Sands Resort & Spa | Luxury Beach Resort Havelock Andaman',
    description: 'Experience raw tropical beauty and vintage luxury at The Azure Sands Resort & Spa on Beach No. 5, Havelock Island. Book private pool villas and PADI scuba diving packages today.',
    keywords: 'beach resort in Andaman, Havelock luxury hotel, Andaman resort booking, luxury beach villas Havelock, The Azure Sands Resort, Andaman holiday packages',
    ogImage: IMAGES.beachScenery,
  });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openWhatsApp = () =>
    window.open('https://wa.me/917695042440?text=Hello%20Azure%20Sands%20Resort!%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20stay.', '_blank');

  return (
    <MainLayout currentPath="/" isHeroTransparent={true}
      onBookNowClick={() => scrollTo('contact')} onWhatsAppClick={openWhatsApp}>

      {/* 1 ── HERO */}
      <Box id="hero">
        <Hero
          title="Experience the Art of Island Luxury"
          onDiscoverClick={() => scrollTo('about')}
          onWhatsAppClick={openWhatsApp}
        />
      </Box>

      {/* 2 ── ABOUT ─────────────────────────────────────── */}
      <Box id="about" className="parchment-bg" sx={{ py: { xs: 10, md: 14 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={7} alignItems="center">
            <Grid item xs={12} md={6}>
              <ScrollReveal>
                <Typography sx={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#B8860B', mb: 2 }}>
                  A Sanctuary For The Soul
                </Typography>
                <Typography variant="h2" sx={{ mb: 3, lineHeight: 1.2, fontStyle: 'italic' }}>
                  Where Emerald Forests Meet Sapphire Waters
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                  <Box sx={{ flex: 1, height: '1px', backgroundColor: '#D9C9A8' }} />
                  <Box sx={{ width: 5, height: 5, border: '1px solid #B8860B', transform: 'rotate(45deg)', flexShrink: 0 }} />
                  <Box sx={{ flex: 1, height: '1px', backgroundColor: '#D9C9A8' }} />
                </Box>
                <Typography variant="body1" sx={{ mb: 2.5 }}>
                  Tucked away on the exclusive white sands of Beach No. 5 in Havelock Island, <em>The Azure Sands Resort & Spa</em> redefines tropical luxury. Inspired by the raw ecosystem of the Andamans, our resort merges high-end architectural comforts with the ancient tropical majesty of the Bay of Bengal.
                </Typography>
                <Typography variant="body2" sx={{ mb: 4.5 }}>
                  Walk along paths draped in tropical wild orchards, plunge into crystal-clear lagoons teeming with exotic coral marine life, and fall asleep to the gentle whisper of towering padauk palms.
                </Typography>
                <Button variant="outlined" color="primary" onClick={() => navigate('/about')}
                  sx={{ px: 4.5, py: 1.75, fontSize: '0.72rem', letterSpacing: '0.18em', fontWeight: 600 }}>
                  Discover Our Heritage
                </Button>
              </ScrollReveal>
            </Grid>

            {/* Overlapping editorial images */}
            <Grid item xs={12} md={6}>
              <ScrollReveal delay={200}>
                <Box sx={{ position: 'relative', width: '100%', pt: '90%' }}>
                  <Box sx={{
                    position: 'absolute', top: '15%', left: 0, width: '72%', height: '72%',
                    border: '8px solid #FDFAF4', boxShadow: '4px 4px 0 #B8860B', zIndex: 1, overflow: 'hidden',
                  }}>
                    <img src={IMAGES.sunsetHammock}
                      alt="Beach hammock sunset" className="sepia-tint" loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </Box>
                  <Box sx={{
                    position: 'absolute', top: 0, right: 0, width: '72%', height: '72%',
                    border: '8px solid #FDFAF4', boxShadow: '6px 6px 0 #2C1810', zIndex: 2, overflow: 'hidden',
                  }}>
                    <img src={IMAGES.oceanPoolVilla}
                      alt="Ocean pool villa" className="sepia-tint" loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </Box>
                  {/* Year badge */}
                  <Box sx={{
                    position: 'absolute', bottom: '10%', right: '28%', zIndex: 3,
                    backgroundColor: '#FDFAF4', color: '#1A0F0A',
                    p: 2, textAlign: 'center', border: '1px solid #B8860B',
                    boxShadow: '4px 4px 0 #2C1810',
                  }}>
                    <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700, fontSize: '1.8rem', lineHeight: 1 }}>30</Typography>
                    <Typography sx={{ fontFamily: '"Montserrat", sans-serif', fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B8860B' }}>Years of Excellence</Typography>
                  </Box>
                </Box>
              </ScrollReveal>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 3 ── FACILITIES ─────────────────────────────────── */}
      <Box id="facilities" sx={{ py: { xs: 10, md: 14 }, backgroundColor: '#FDFAF4' }}>
        <Container maxWidth="lg">
          <ScrollReveal>
            <SectionHeading
              label="Tailored Guest Conveniences"
              title="Elite Resort Privileges"
              subtitle="A seamless selection of modern luxuries designed to soothe the senses and heighten adventure."
            />
          </ScrollReveal>
          <Grid container spacing={3.5}>
            {[
              { icon: <PoolIcon sx={{ fontSize: 36 }} />, title: 'Infinity Swimming Pool', desc: 'Overlooking azure waves with luxury daybeds and curated cocktails at the water\'s edge.' },
              { icon: <WifiIcon sx={{ fontSize: 36 }} />, title: 'Complimentary Ultra WiFi', desc: 'High-speed connectivity across the beach, all villas, and every communal lounge.' },
              { icon: <AirportShuttleIcon sx={{ fontSize: 36 }} />, title: 'VIP Airport Transfer', desc: 'Seamless private transfers from Port Blair directly to our Havelock lobby.' },
              { icon: <RestaurantIcon sx={{ fontSize: 36 }} />, title: 'Beachfront Fine Dining', desc: 'Gourmet seafood and organic Andaman delicacies under fairy lights at the shoreline.' },
              { icon: <BeachAccessIcon sx={{ fontSize: 36 }} />, title: 'Private Beach Access', desc: 'Step directly from your villa deck onto pristine powdery white sand.' },
              { icon: <LandscapeIcon sx={{ fontSize: 36 }} />, title: 'Scuba Diving Centre', desc: 'Explore world-class Havelock reefs with our certified PADI dive masters.' },
            ].map((f, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <ScrollReveal delay={(i % 3) * 120}>
                  <Box sx={{
                    p: 4, height: '100%', textAlign: 'center',
                    backgroundColor: '#FDFAF4', border: '1px solid #D9C9A8',
                    transition: 'all 0.35s ease',
                    '&:hover': { borderColor: '#B8860B', boxShadow: '4px 4px 0 #B8860B', transform: 'translateY(-3px)' },
                  }}>
                    <Box sx={{ color: '#B8860B', mb: 2.5, display: 'flex', justifyContent: 'center' }}>{f.icon}</Box>
                    <Typography variant="h5" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700, mb: 1.5, fontSize: '1.2rem' }}>
                      {f.title}
                    </Typography>
                    <Box sx={{ width: 30, height: '1px', backgroundColor: '#D9C9A8', mx: 'auto', mb: 1.5 }} />
                    <Typography variant="body2" sx={{ color: '#5C4033', lineHeight: 1.65 }}>{f.desc}</Typography>
                  </Box>
                </ScrollReveal>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 4 ── ROOMS ──────────────────────────────────────── */}
      <Box id="rooms" className="parchment-bg" sx={{ py: { xs: 10, md: 14 } }}>
        <Container maxWidth="lg">
          <ScrollReveal>
            <SectionHeading label="Choose Your Sanctuary" title="Signature Villas & Suites"
              subtitle="Every room is crafted with local padauk wood, glass walls, and spacious sun decks overlooking paradise." />
          </ScrollReveal>
          <Grid container spacing={4}>
            {[
              { id: 'villa', title: 'Oceanfront Private Pool Villa', image: IMAGES.oceanPoolVilla, price: 450, maxGuests: 3, size: '120 sqm', view: '180° Ocean View', amenities: ['Private Pool', 'Outdoor Shower', 'Personal Butler', 'Oceanfront Deck'] },
              { id: 'suite', title: 'Azure Jacuzzi Suite', image: IMAGES.jacuzziSuite, price: 320, maxGuests: 2, size: '85 sqm', view: 'Partial Lagoon View', amenities: ['Private Jacuzzi', 'Balcony Lounge', 'Gourmet Minibar', 'Espresso Machine'] },
              { id: 'cottage', title: 'Tropical Garden Cottage', image: IMAGES.gardenCottage, price: 220, maxGuests: 4, size: '70 sqm', view: 'Tropical Garden View', amenities: ['Outdoor Bath', 'Private Garden', 'Double Bed', 'Hammock Access'] },
            ].map((room, i) => (
              <Grid item xs={12} md={4} key={room.id}>
                <ScrollReveal delay={i * 120}>
                  <RoomCard {...room} onBookClick={() => scrollTo('contact')} />
                </ScrollReveal>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
            <Button variant="outlined" color="primary" onClick={() => navigate('/rooms')}
              sx={{ px: 4.5, py: 1.75, fontSize: '0.72rem', letterSpacing: '0.18em', fontWeight: 600 }}>
              Explore All Sanctuaries
            </Button>
          </Box>
        </Container>
      </Box>

      {/* 5 ── OFFERS ─────────────────────────────────────── */}
      <Box id="offers" sx={{ py: { xs: 10, md: 14 }, backgroundColor: '#FDFAF4' }}>
        <Container maxWidth="lg">
          <ScrollReveal>
            <SectionHeading label="Curated Island Getaways" title="Exclusive Packages & Offers"
              subtitle="Tailored vacation packages built around wellness, diving, and timeless romance." />
          </ScrollReveal>
          <Grid container spacing={4}>
            {[
              { id: 'honeymoon', title: 'Romantic Honeymoon Getaway', description: 'A sensory escape with romantic beach canopy dinners, couple spa therapies, and fresh tropical flowers.', image: IMAGES.sunsetHammock, tag: 'Honeymoon Special', priceDetail: '5 Days / 4 Nights', inclusions: ['Candlelit Dining On Beach', '60-Min Couple Spa', 'Exclusive Ferry Transfers'] },
              { id: 'scuba', title: 'Underwater Scuba Expedition', description: 'World-class Havelock reefs with certified PADI guides, full dive gear, and a luxury villa stay included.', image: IMAGES.scubaAdventure, tag: 'Adventure Special', priceDetail: '6 Days / 5 Nights', inclusions: ['4 Guided Deep Reef Dives', 'Certified PADI Instructors', 'Full Scuba Equipment'] },
              { id: 'family', title: 'Luxury Family Island Retreat', description: 'Unforgettable family memories with multi-bedroom suites, guided island tours, and kids\' beach sports.', image: IMAGES.beachScenery, tag: 'Family Special', priceDetail: '7 Days / 6 Nights', inclusions: ['Guided Havelock Boat Tours', 'Kids Beach Sports', 'Private Island BBQ Night'] },
            ].map((offer, i) => (
              <Grid item xs={12} md={4} key={offer.id}>
                <ScrollReveal delay={i * 120}>
                  <OfferCard {...offer} onInquireClick={() => scrollTo('contact')} />
                </ScrollReveal>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
            <Button variant="outlined" color="primary" onClick={() => navigate('/offers')}
              sx={{ px: 4.5, py: 1.75, fontSize: '0.72rem', letterSpacing: '0.18em', fontWeight: 600 }}>
              View All Curated Offers
            </Button>
          </Box>
        </Container>
      </Box>

      {/* 6 ── GALLERY ────────────────────────────────────── */}
      <Box id="gallery" className="parchment-bg" sx={{ py: { xs: 10, md: 14 } }}>
        <Container maxWidth="lg">
          <ScrollReveal>
            <SectionHeading label="Capturing Island Moments" title="Resort Gallery Preview"
              subtitle="A visual glimpse into the breathtaking settings that await you in Havelock." />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <GalleryGrid onImageClick={(img) => setLightboxImage(img.url)} />
          </ScrollReveal>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
            <Button variant="outlined" color="primary" onClick={() => navigate('/gallery')}
              sx={{ px: 4.5, py: 1.75, fontSize: '0.72rem', letterSpacing: '0.18em', fontWeight: 600 }}>
              Enter Full Visual Archive
            </Button>
          </Box>
        </Container>
      </Box>

      {/* 7 ── TESTIMONIALS ───────────────────────────────── */}
      <Box id="reviews" sx={{ py: { xs: 10, md: 14 }, backgroundColor: '#FDFAF4' }}>
        <Container maxWidth="md">
          <ScrollReveal>
            <SectionHeading label="Voices of Paradise" title="Guest Testimonials" />
          </ScrollReveal>
          <Stack spacing={4}>
            {[
              { name: 'Samantha & Keith', status: 'Honeymoon Couple · Oct 2025', rating: 5, title: 'Absolutely Breathtaking!', comment: 'The private pool villa exceeded all expectations. Stepping directly onto Havelock Beach under padauk trees, the candlelit private dining, and incredible scuba reef — truly an unforgettable dream.' },
              { name: 'Dr. Rahul Sharma', status: 'Family Retreat · Dec 2025', rating: 5, title: 'High-End Hospitality in Untamed Nature', comment: 'The Azure Sands combines five-star hotel luxury with Havelock\'s raw beauty. PADI dive centre was professional, VIP ferry pick-ups completely stress-free, and the oceanfront restaurant was phenomenal.' },
            ].map((rev, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <Card sx={{ p: { xs: 3, md: 5 } }}>
                  <CardContent sx={{ p: 0 }}>
                    <Stack direction="row" spacing={0.5} sx={{ mb: 2 }}>
                      <Rating value={rev.rating} readOnly emptyIcon={<StarIcon style={{ opacity: 0.3 }} />} />
                    </Stack>
                    <Typography variant="h5" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700, fontStyle: 'italic', mb: 2, color: '#1A0F0A' }}>
                      "{rev.title}"
                    </Typography>
                    <Typography variant="body1" sx={{ fontFamily: '"EB Garamond", serif', fontStyle: 'italic', mb: 3, color: '#5C4033', lineHeight: 1.75 }}>
                      {rev.comment}
                    </Typography>
                    <Box sx={{ borderTop: '1px solid #D9C9A8', pt: 2 }}>
                      <Typography sx={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700, fontSize: '0.8rem', color: '#1A0F0A' }}>{rev.name}</Typography>
                      <Typography sx={{ fontFamily: '"Montserrat", sans-serif', fontSize: '0.68rem', color: '#B8860B', letterSpacing: '0.08em', mt: 0.25 }}>{rev.status}</Typography>
                    </Box>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* 8 ── CONTACT ────────────────────────────────────── */}
      <Box id="contact" className="parchment-bg" sx={{ py: { xs: 10, md: 14 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="stretch">
            {/* Contact details */}
            <Grid item xs={12} md={5}>
              <ScrollReveal style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Box sx={{ mb: 5 }}>
                  <Typography sx={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#B8860B', mb: 1.5 }}>
                    Start Your Journey
                  </Typography>
                  <Typography variant="h2" sx={{ mb: 2, fontStyle: 'italic' }}>VIP Booking Concierge</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                    <Box sx={{ flex: 1, height: '1px', backgroundColor: '#D9C9A8' }} />
                    <Box sx={{ width: 5, height: 5, border: '1px solid #B8860B', transform: 'rotate(45deg)', flexShrink: 0 }} />
                    <Box sx={{ flex: 1, height: '1px', backgroundColor: '#D9C9A8' }} />
                  </Box>
                  <Typography variant="body1" sx={{ color: '#5C4033', lineHeight: 1.75 }}>
                    Our team is available 24/7 to craft tailored island experiences, confirm ferry bookings, and arrange private charters.
                  </Typography>
                </Box>

                <Stack spacing={3} sx={{ mb: 5 }}>
                  {[
                    { icon: <PhoneIcon />, title: 'Direct Reservations', val: '+91 98765 43210' },
                    { icon: <MailOutlineIcon />, title: 'VIP Email Inquiries', val: 'bookings@azuresandsresort.com' },
                    { icon: <RoomIcon />, title: 'Resort Location', val: 'Beach No. 5, Havelock Island, Andaman' },
                  ].map((item, i) => (
                    <Stack key={i} direction="row" spacing={2.5} alignItems="flex-start">
                      <Box sx={{ color: '#B8860B', mt: 0.25 }}>{item.icon}</Box>
                      <Box>
                        <Typography sx={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5C4033' }}>{item.title}</Typography>
                        <Typography sx={{ fontFamily: '"EB Garamond", serif', fontSize: '1rem', color: '#1A0F0A', mt: 0.25 }}>{item.val}</Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>

                {/* Map placeholder */}
                <Box sx={{ flexGrow: 1, minHeight: 200, position: 'relative', overflow: 'hidden', border: '1px solid #D9C9A8', boxShadow: '4px 4px 0 rgba(184,134,11,0.15)' }}>
                  <Box sx={{ width: '100%', height: '100%', minHeight: 200, backgroundImage: `url(${IMAGES.beachScenery})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'sepia(30%) contrast(105%)' }} />
                  <Box sx={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(26,15,10,0.3)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Box sx={{ backgroundColor: '#FDFAF4', border: '1px solid #D9C9A8', p: 2.5, textAlign: 'center', boxShadow: '4px 4px 0 #2C1810' }}>
                      <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700, fontSize: '1.1rem', color: '#1A0F0A' }}>The Azure Sands</Typography>
                      <Typography sx={{ fontFamily: '"Montserrat", sans-serif', fontSize: '0.65rem', letterSpacing: '0.1em', color: '#5C4033', mb: 1.5 }}>Havelock Island, Andaman</Typography>
                      <Button variant="contained" color="primary" href="https://maps.google.com" target="_blank" size="small" sx={{ fontSize: '0.65rem', letterSpacing: '0.12em', py: 0.75, px: 2 }}>
                        Get Directions
                      </Button>
                    </Box>
                  </Box>
                </Box>
              </ScrollReveal>
            </Grid>

            {/* Booking form */}
            <Grid item xs={12} md={7}>
              <ScrollReveal delay={200} style={{ height: '100%' }}>
                <ContactForm />
              </ScrollReveal>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <WhatsAppButton />
      <HomepageSectionNav />

      {/* Lightbox with smooth cinematic transitions */}
      <Modal
        open={!!lightboxImage}
        onClose={() => setLightboxImage(null)}
        closeAfterTransition
        slotProps={{ backdrop: { timeout: 500 } }}
        sx={{
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          backdropFilter: 'blur(8px)',
        }}
      >
        <Fade in={!!lightboxImage} timeout={500}>
          <Box sx={{
            position: 'fixed', inset: 0,
            backgroundColor: 'rgba(26,15,10,0.94)',
            display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center',
            outline: 'none',
          }}>
            {/* Close button */}
            <Box
              onClick={() => setLightboxImage(null)}
              sx={{
                position: 'absolute', top: 24, right: 24, zIndex: 10,
                width: 44, height: 44,
                border: '1px solid rgba(201,168,76,0.4)',
                display: 'flex', justifyContent: 'center', alignItems: 'center',
                cursor: 'pointer', color: '#C9A84C',
                fontFamily: '"Cormorant Garamond", serif', fontSize: '1.4rem', fontWeight: 300,
                transition: 'all 0.3s ease',
                '&:hover': { borderColor: '#C9A84C', backgroundColor: 'rgba(201,168,76,0.1)' },
              }}
            >
              ✕
            </Box>

            {/* Image with Grow (scale) transition */}
            <Grow in={!!lightboxImage} timeout={600} style={{ transformOrigin: 'center center' }}>
              <Box
                onClick={() => setLightboxImage(null)}
                sx={{
                  maxWidth: '90vw', maxHeight: '82vh', cursor: 'pointer',
                  position: 'relative',
                }}
              >
                {lightboxImage && (
                  <img src={lightboxImage} alt="Preview"
                    style={{
                      maxWidth: '90vw', maxHeight: '80vh',
                      objectFit: 'contain', display: 'block',
                      border: '3px solid rgba(200,168,76,0.25)',
                      filter: 'sepia(8%)',
                      boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                    }} />
                )}
              </Box>
            </Grow>

            {/* Caption */}
            <Fade in={!!lightboxImage} timeout={800} style={{ transitionDelay: '300ms' }}>
              <Typography sx={{
                textAlign: 'center', color: 'rgba(245,236,215,0.4)', mt: 3,
                fontFamily: '"Montserrat", sans-serif', fontSize: '0.6rem',
                letterSpacing: '0.25em', textTransform: 'uppercase',
              }}>
                Click image or ✕ to close
              </Typography>
            </Fade>
          </Box>
        </Fade>
      </Modal>
    </MainLayout>
  );
};

export default Home;
