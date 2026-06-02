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
          variant="scrollable" // removed "centered" to fix MUI console warning
          scrollButtons="auto"
          sx={{
            '& .MuiTabs-indicator': {
              height: '1px',
              backgroundColor: '#B8860B',
            },
            '& .MuiTab-root': {
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 600,
              fontSize: { xs: '0.65rem', sm: '0.75rem' },
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              px: { xs: 2, sm: 3 },
              color: '#5C4033',
              transition: 'color 0.3s',
              '&.Mui-selected': {
                color: '#1A0F0A',
              },
            },
          }}
        >
          {categories.map((cat) => (
            <Tab key={cat.key} value={cat.key} label={cat.label} disableRipple />
          ))}
        </Tabs>
      </Box>

      {/* Grid */}
      <Grid container spacing={3}>
        {filteredImages.map((image, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              className="luxury-hover-card"
              onClick={() => onImageClick(image)}
              sx={{
                position: 'relative',
                pt: '75%', // 4:3 Aspect Ratio
                cursor: 'pointer',
                borderRadius: 0,
                border: '1px solid #D9C9A8',
                overflow: 'hidden',
                backgroundColor: '#FDFAF4',
                '&:hover .gallery-overlay': { opacity: 1 },
                '&:hover img': { transform: 'scale(1.06)' },
              }}
            >
              <CardMedia
                component="img"
                image={image.url}
                alt={image.title}
                sx={{
                  position: 'absolute', inset: 0, width: '100%', height: '100%',
                  objectFit: 'cover', filter: 'sepia(15%) contrast(105%)',
                  transition: 'transform 0.8s ease',
                }}
              />

              {/* Hover Dark Overlay Content */}
              <Box
                className="gallery-overlay"
                sx={{
                  position: 'absolute', inset: 0,
                  backgroundColor: 'rgba(26, 15, 10, 0.75)', // Deep espresso overlay
                  display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
                  opacity: 0, transition: 'opacity 0.4s ease', zIndex: 2, p: 3, textAlign: 'center',
                }}
              >
                {/* Vintage ornamental divider top */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2, width: 100 }}>
                  <Box sx={{ flex: 1, height: '1px', backgroundColor: 'rgba(201,168,76,0.5)' }} />
                  <Box sx={{ width: 4, height: 4, border: '1px solid #C9A84C', transform: 'rotate(45deg)' }} />
                  <Box sx={{ flex: 1, height: '1px', backgroundColor: 'rgba(201,168,76,0.5)' }} />
                </Box>

                <Typography variant="h6" sx={{
                  fontFamily: '"Cormorant Garamond", serif', fontWeight: 700,
                  color: '#F5ECD7', lineHeight: 1.2, mb: 1,
                }}>
                  {image.title}
                </Typography>
                
                <Typography variant="caption" sx={{
                  color: '#C9A84C', textTransform: 'uppercase', letterSpacing: '0.2em',
                  fontSize: '0.65rem', mb: 2.5, fontFamily: '"Montserrat", sans-serif',
                }}>
                  {image.category}
                </Typography>

                <IconButton sx={{
                  color: '#F5ECD7', backgroundColor: 'transparent',
                  border: '1px solid rgba(245,236,215,0.4)', borderRadius: 0, p: 1,
                  '&:hover': { backgroundColor: '#C9A84C', color: '#1A0F0A', borderColor: '#C9A84C' },
                }}>
                  <ZoomInIcon fontSize="small" />
                </IconButton>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

GalleryGrid.propTypes = {
  images: PropTypes.arrayOf(PropTypes.object),
  categories: PropTypes.arrayOf(PropTypes.object),
  onImageClick: PropTypes.func,
};

export default GalleryGrid;
