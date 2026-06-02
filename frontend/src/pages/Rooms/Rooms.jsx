import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  TextField,
  MenuItem,
  Button,
} from '@mui/material';
import MainLayout from '../../layouts/MainLayout';
import RoomCard from '../../components/rooms/RoomCard';
import RoomDetailsCard from '../../components/rooms/RoomDetailsCard';
import WhatsAppButton from '../../components/common/WhatsAppButton';

// Mock Room Details Dataset representing full resort inventories
const ROOMS_DATA = [
  {
    id: 'villa',
    title: 'Oceanfront Private Pool Villa',
    subtitle: 'THE ULTIMATE HA VELOCK SANCTUARY',
    description: 'Perched directly on the water’s edge, our flagship villa features a 15-meter private infinity pool, a sprawling sun deck, and dedicated 24/7 personal butler service.',
    longDescription: 'Immerse yourself in complete seclusion. Engineered with local red padauk woods and glass-walled fronts, the Oceanfront Pool Villa blurs the line between high-end hospitality and Havelock’s untamed nature. Relax on your private teak daybed, rinse off in the private outdoor rainfall shower wrapped in tropical wild orchids, or plunge into your personal pool as the sun sets over the Andaman Sea. Every detail is curated to provide unmatched peace and bespoke luxury.',
    price: 450,
    maxGuests: 3,
    size: '120 sqm',
    view: 'Ocean View',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    ],
    categorizedAmenities: {
      'In-Villa Comforts': ['Private 15m Infinity Pool', 'Teak Sun Deck & Daybeds', 'Outdoor Rain Shower', 'Walk-in Wardrobe'],
      'Services & Privileges': ['24/7 Dedicated Butler Service', 'In-Villa Welcome Champagne', 'Priority Ferry Reservations', 'Complementary Daily Fresh Fruit'],
      'Tech & Entertainment': ['Ultra-Speed Wi-Fi', 'Marshall Bluetooth Speakers', '65" OLED Smart TV', 'Nespresso Coffee Machine'],
    },
    amenities: ['Private Pool', 'Outdoor Shower', 'Personal Butler', 'Oceanfront Deck'],
  },
  {
    id: 'suite',
    title: 'Azure Jacuzzi Suite',
    subtitle: 'MODERN RETREAT WITH LAGOON PANORAMAS',
    description: 'An expansive premium suite featuring a private hot tub jacuzzi, high-end visual systems, and a furnished balcony with sunrise sea views.',
    longDescription: 'Positioned on the highest elevations of the resort crest, the Azure Jacuzzi Suite combines contemporary luxury with soothing lagoons. Relax in the private outdoor balcony jacuzzi, brew gourmet morning drinks in the custom espresso bar, and enjoy the sunrise reflections over the waters of Havelock. Clean modern lines, plush luxury fabrics, and private spaces make this suite perfect for romantic honeymoons or peaceful writing getaways.',
    price: 320,
    maxGuests: 2,
    size: '85 sqm',
    view: 'Lagoon View',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
    ],
    categorizedAmenities: {
      'In-Room Highlights': ['Private Balcony Hot Tub', 'Furnished Outdoor Lounge', 'Spacious Bath with Tub', 'Vanity Counters'],
      'Deluxe Services': ['Turndown Service Privileges', 'Flexible Check-in Hours', 'Priority In-Villa Dining', 'Champagne on Arrival'],
      'Appliances & Tech': ['High-Speed Wi-Fi', 'Nespresso Coffee Station', 'Premium Minibar Inventory', 'Smart Room Integration'],
    },
    amenities: ['Private Jacuzzi', 'Balcony Lounge', 'Gourmet Minibar', 'Espresso Machine'],
  },
  {
    id: 'cottage',
    title: 'Tropical Garden Cottage',
    subtitle: 'NATURE-DRAPED FOREST RETREAT',
    description: 'Immersed in lush Andaman wild gardens, our private timber cottages offer rustic comfort with private gardens and outdoor stone baths.',
    longDescription: 'Perfect for couples or close families who wish to connect directly with Havelock Island’s pristine ecosystem. Constructed with native padauk timbers, each Tropical Garden Cottage features private walkways surrounded by lush local ferns and wild orchids. Rinse off in your outdoor stone garden bath under a canopy of stars, relax in your custom woven hammock, or follow your direct path leading in seconds to the sandy shore. A rustic, serene, and nature-draped sanctuary.',
    price: 220,
    maxGuests: 4,
    size: '70 sqm',
    view: 'Garden View',
    image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    ],
    categorizedAmenities: {
      'Eco-Luxe Comforts': ['Private Timber Sun Deck', 'Lush Enclosed Garden', 'Outdoor Garden Stone Tub', 'Handwoven Cotton Hammocks'],
      'Standard Services': ['Daily Refresh Housekeeping', 'Organic Botanical Soaps', 'Complimentary Herbal Teas', 'VIP Ferry Luggage Courier'],
      'Tech Conveniences': ['Ultra-Speed Wi-Fi', 'Bose Bluetooth Speaker', 'Dimmable Ambient Lighting', 'Electronic Vault Safe'],
    },
    amenities: ['Outdoor Bath', 'Lush Private Garden', 'Double Bed Space', 'Hammock Access'],
  },
];

/**
 * Responsive Rooms Module Page.
 * Switches between Listing View and Details View using internal state.
 * Implements advanced, premium filtering (by Name, View, Pricing, and Guest size).
 */
const Rooms = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    view: 'all',
    guests: 'all',
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    setFilters({ search: '', view: 'all', guests: 'all' });
  };

  // Perform filtering logic
  const filteredRooms = ROOMS_DATA.filter((room) => {
    const matchesSearch = room.title.toLowerCase().includes(filters.search.toLowerCase());
    const matchesView = filters.view === 'all' || room.view === filters.view;
    const matchesGuests = filters.guests === 'all' || room.maxGuests >= parseInt(filters.guests, 10);
    return matchesSearch && matchesView && matchesGuests;
  });

  const handleWhatsAppRedirect = () => {
    window.open('https://wa.me/917695042440?text=Hello%20Azure%20Sands%20Resort!%20I%20would%20like%20to%20inquire%20about%20villa%20availability.', '_blank');
  };

  return (
    <MainLayout
      currentPath="/rooms"
      isHeroTransparent={false}
      onBookNowClick={() => setSelectedRoom(ROOMS_DATA[0])}
      onWhatsAppClick={handleWhatsAppRedirect}
    >
      <Box sx={{ py: { xs: 6, md: 10 } }}>
        <Container maxWidth="lg">
          {selectedRoom ? (
            /* =======================================
               STATE A: DETAILS VIEW
               ======================================= */
            <RoomDetailsCard
              room={selectedRoom}
              onBackClick={() => {
                setSelectedRoom(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : (
            /* =======================================
               STATE B: LISTING VIEW
               ======================================= */
            <Box>
              {/* Header Titles */}
              <Box sx={{ textAlign: 'center', mb: 8 }}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    color: 'primary.main',
                    fontFamily: '"Montserrat", sans-serif',
                    fontWeight: 700,
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    mb: 1.5,
                  }}
                >
                  Our Curated Sanctuaries
                </Typography>
                <Typography variant="h2" sx={{ mb: 2.5 }}>
                  Signature Villas & Private Suites
                </Typography>
                <Typography variant="body1" sx={{ maxWidth: '640px', mx: 'auto', color: 'text.secondary' }}>
                  Explore our luxury pads in Havelock, Andaman. Every sanctuary incorporates natural red padauk timbers, 
                  glass-enclosed living spaces, and sweeping panoramas of paradise.
                </Typography>
              </Box>

              {/* Six Senses Inspired Filter & Search Bar */}
              <Box
                sx={{
                  backgroundColor: '#FFFFFF',
                  p: 3,
                  borderRadius: 3,
                  boxShadow: '0 8px 30px rgba(30, 41, 59, 0.02)',
                  border: '1px solid rgba(226, 232, 240, 0.8)',
                  mb: 6,
                }}
              >
                <Grid container spacing={3.5} alignItems="center">
                  {/* Search Input */}
                  <Grid item xs={12} sm={4} md={4}>
                    <TextField
                      fullWidth
                      label="Search Sanctuary"
                      name="search"
                      value={filters.search}
                      onChange={handleFilterChange}
                      placeholder="e.g. Pool Villa..."
                    />
                  </Grid>

                  {/* Filter View */}
                  <Grid item xs={12} sm={3} md={3}>
                    <TextField
                      select
                      fullWidth
                      label="Sanctuary View"
                      name="view"
                      value={filters.view}
                      onChange={handleFilterChange}
                    >
                      <MenuItem value="all">All Scenic Views</MenuItem>
                      <MenuItem value="Ocean View">180° Ocean View</MenuItem>
                      <MenuItem value="Lagoon View">Lagoon Sunset View</MenuItem>
                      <MenuItem value="Garden View">Tropical Garden View</MenuItem>
                    </TextField>
                  </Grid>

                  {/* Filter Guest Capacity */}
                  <Grid item xs={12} sm={3} md={3}>
                    <TextField
                      select
                      fullWidth
                      label="Guest Capacity"
                      name="guests"
                      value={filters.guests}
                      onChange={handleFilterChange}
                    >
                      <MenuItem value="all">Any Guest Size</MenuItem>
                      <MenuItem value="2">2+ Guests</MenuItem>
                      <MenuItem value="3">3+ Guests</MenuItem>
                      <MenuItem value="4">4+ Guests</MenuItem>
                    </TextField>
                  </Grid>

                  {/* Action buttons */}
                  <Grid item xs={12} sm={2} md={2}>
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={resetFilters}
                      sx={{
                        py: 1.5,
                        borderRadius: '8px',
                        color: 'text.secondary',
                        borderColor: 'rgba(30, 41, 59, 0.2)',
                        '&:hover': {
                          borderColor: 'primary.main',
                          color: 'primary.main',
                        },
                      }}
                    >
                      Clear Filters
                    </Button>
                  </Grid>
                </Grid>
              </Box>

              {/* Dynamic Empty State Indicator */}
              {filteredRooms.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 10, px: 4 }}>
                  <Typography variant="h5" sx={{ mb: 2, fontFamily: '"Playfair Display", serif', fontWeight: 600 }}>
                    No Sanctuaries Found
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4 }}>
                    We could not find any signature rooms matching your active filters. Try search adjustments!
                  </Typography>
                  <Button variant="contained" onClick={resetFilters}>
                    Reset Search Filters
                  </Button>
                </Box>
              ) : (
                /* Rooms Grid Listing */
                <Grid container spacing={4}>
                  {filteredRooms.map((room) => (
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
                        onBookClick={() => {
                          setSelectedRoom(room);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      />
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          )}
        </Container>
      </Box>

      {/* Floating Active WhatsApp Support Widget */}
      <WhatsAppButton />
    </MainLayout>
  );
};

export default Rooms;
