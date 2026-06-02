import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Grid,
  Box,
  Typography,
  Tabs,
  Tab,
  Card,
  CardMedia,
  IconButton,
} from '@mui/material';
import ZoomInIcon from '@mui/icons-material/ZoomIn';

/**
 * Reusable Photo Gallery Component with tab filter buttons.
 * Supports elegant category switches, high-res hover layouts, and full-screen lightbox callbacks.
 */
const GalleryGrid = ({
  images = [
    { title: 'Infinity Ocean Pool', category: 'resort', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80' },
    { title: 'Oceanfront Pool Villa Bedroom', category: 'villas', url: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80' },
    { title: 'Havelock Sunset Shore', category: 'beach', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80' },
    { title: 'Scuba Diving Adventure', category: 'experiences', url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80' },
    { title: 'Private Jacuzzi Suite', category: 'villas', url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80' },
    { title: 'Sunset Candlelit Dinner', category: 'experiences', url: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80' },
  ],
  categories = [
    { key: 'all', label: 'All Media' },
    { key: 'villas', label: 'Villas & Suites' },
    { key: 'resort', label: 'The Resort' },
    { key: 'experiences', label: 'Experiences' },
  ],
  onImageClick = (image) => console.log('Image clicked:', image),
}) => {
  const [activeTab, setActiveTab] = useState('all');

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  // Filter media based on current active tab selection
  const filteredImages = activeTab === 'all'
    ? images
    : images.filter(img => img.category === activeTab);

  return (
    <Box sx={{ width: '100%' }}>
      {/* Category Selection Tabs */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 5 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          centered
          textColor="primary"
          indicatorColor="primary"
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTabs-indicator': {
              height: '3px',
              borderRadius: '3px',
            },
            '& .MuiTab-root': {
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 600,
              fontSize: { xs: '0.8rem', sm: '0.9rem' },
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              px: { xs: 2, sm: 3 },
              color: 'text.secondary',
              '&.Mui-selected': {
                color: 'primary.main',
              },
            },
          }}
        >
          {categories.map((cat) => (
            <Tab key={cat.key} value={cat.key} label={cat.label} />
          ))}
        </Tabs>
      </Box>

      {/* Responsive Masonry/Photo Grid */}
      <Grid container spacing={3}>
        {filteredImages.map((image, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              onClick={() => onImageClick(image)}
              sx={{
                position: 'relative',
                pt: '75%', // 4:3 Aspect Ratio
                cursor: 'pointer',
                borderRadius: 4,
                overflow: 'hidden',
                '&:hover .gallery-overlay': {
                  opacity: 1,
                },
                '&:hover img': {
                  transform: 'scale(1.08)',
                },
              }}
            >
              {/* Media File */}
              <CardMedia
                component="img"
                image={image.url}
                alt={image.title}
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              />

              {/* Hover Dark Overlay Content */}
              <Box
                className="gallery-overlay"
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundColor: 'rgba(10, 29, 55, 0.65)', // Elegant deep ocean dark filter
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  opacity: 0,
                  transition: 'opacity 0.4s ease',
                  zIndex: 2,
                  p: 3,
                  textAlign: 'center',
                }}
              >
                {/* Custom zoom button */}
                <IconButton
                  sx={{
                    color: '#0a1d37',
                    backgroundColor: '#FFB703',
                    mb: 1.5,
                    boxShadow: '0 4px 14px rgba(255, 183, 3, 0.3)',
                    '&:hover': {
                      backgroundColor: '#E8A400',
                    },
                  }}
                >
                  <ZoomInIcon />
                </IconButton>

                {/* Image Details */}
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: '"Playfair Display", serif',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    lineHeight: 1.2,
                  }}
                >
                  {image.title}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.6)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                    mt: 1,
                    fontFamily: '"Montserrat", sans-serif',
                  }}
                >
                  {image.category}
                </Typography>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

GalleryGrid.propTypes = {
  images: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      category: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
    })
  ),
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
  onImageClick: PropTypes.func,
};

export default GalleryGrid;
