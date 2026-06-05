import React, { useState } from 'react';
import { Box, Container, Typography, Modal, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import MainLayout from '../../layouts/MainLayout';
import GalleryGrid from '../../components/gallery/GalleryGrid';
import useSEO from '../../hooks/useSEO';
import IMAGES from '../../constants/images';

const Gallery = () => {
  const [lightboxImage, setLightboxImage] = useState(null);

  const handleImageClick = (image) => {
    setLightboxImage(image.url);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  useSEO({
    title: 'Visual Archive & Photo Gallery | The Azure Sands Resort',
    description: 'Take a visual tour of The Azure Sands Resort in Havelock. Browse photos of our private beach, oceanfront infinity pool, luxury villas, and tropical gardens.',
    keywords: 'Havelock resort photos, Andaman beach gallery, luxury hotel photography, Azure Sands villas pictures, Havelock island scenic views',
    ogImage: IMAGES.oceanPoolVilla,
  });

  return (
    <MainLayout currentPath="/gallery" isHeroTransparent={false}>
      <Box sx={{ pt: { xs: 10, md: 14 }, pb: { xs: 10, md: 16 }, backgroundColor: '#F7F9FC' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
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
            >Resort Gallery</Typography>
            <Typography variant="h2" component="h1" sx={{ mb: 2, lineHeight: 1.2 }}>
              Discover the Azure Sands Experience
            </Typography>

            <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 680, mx: 'auto' }}>
              Explore our curated collection of villas, oceanfront scenes and unforgettable island experiences. Click any image to view it in full-screen detail.
            </Typography>
          </Box>
          <GalleryGrid onImageClick={handleImageClick} />
        </Container>
      </Box>

      <Modal open={Boolean(lightboxImage)} onClose={closeLightbox} closeAfterTransition>
        <Box
          sx={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 'clamp(300px, 90vw, 960px)',
            maxHeight: '90vh',
            outline: 'none',
          }}
        >
          <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', boxShadow: '0 24px 80px rgba(15, 23, 42, 0.25)' }}>
            <IconButton
              onClick={closeLightbox}
              sx={{
                position: 'absolute',
                top: 16,
                right: 16,
                zIndex: 2,
                backgroundColor: 'rgba(255,255,255,0.92)',
                '&:hover': { backgroundColor: 'rgba(255,255,255,1)' },
              }}
            >
              <CloseIcon />
            </IconButton>
            <Box component="img" src={lightboxImage || ''} alt="Gallery Lightbox" sx={{ width: '100%', height: 'auto', display: 'block' }} />
          </Box>
        </Box>
      </Modal>
    </MainLayout>
  );
};

export default Gallery;
