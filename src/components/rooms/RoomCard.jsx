import React from 'react';
import PropTypes from 'prop-types';
import { Card, CardMedia, CardContent, CardActions, Typography, Button, Box, Stack, Chip } from '@mui/material';
import KingBedIcon from '@mui/icons-material/KingBed';
import PhotoSizeSelectActualIcon from '@mui/icons-material/PhotoSizeSelectActual';
import WavesIcon from '@mui/icons-material/Waves';
import GroupIcon from '@mui/icons-material/Group';

const RoomCard = ({
  id = 'room-1',
  title = 'Oceanfront Pool Villa',
  image = 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
  price = 450,
  maxGuests = 3,
  size = '120 sqm',
  view = '180° Ocean View',
  amenities = ['Private Pool', 'Outdoor Shower', 'Personal Butler'],
  onBookClick = (roomId) => console.log('Book clicked for:', roomId),
}) => {
  return (
    <Card className="luxury-hover-card" sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>

      {/* Price tag — vintage stamp style */}
      <Box sx={{
        position: 'absolute', top: 18, right: 18, zIndex: 10,
        backgroundColor: '#FDFAF4', color: '#1A0F0A',
        px: 2, py: 0.75,
        border: '1px solid #B8860B',
        boxShadow: '3px 3px 0 #2C1810',
      }}>
        <Typography sx={{
          fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
          fontSize: '0.75rem', letterSpacing: '0.08em',
        }}>
          ${price} <span style={{ fontWeight: 600, fontSize: '0.85em', color: '#B8860B' }}>/ NIGHT</span>
        </Typography>
      </Box>

      {/* Image */}
      <Box sx={{ overflow: 'hidden', position: 'relative', pt: '66%' }}>
        <CardMedia component="img" image={image} alt={title} loading="lazy" sx={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', filter: 'sepia(12%) contrast(105%)',
          transition: 'transform 1.2s ease',
          '&:hover': { transform: 'scale(1.06)' },
        }} />
        {/* Subtle warm overlay */}
        <Box sx={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, transparent 60%, rgba(26,15,10,0.35) 100%)',
          pointerEvents: 'none',
        }} />
      </Box>

      {/* Content */}
      <CardContent sx={{ flexGrow: 1, p: 3.5, display: 'flex', flexDirection: 'column', backgroundColor: '#FDFAF4' }}>

        {/* Ornamental rule above title */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <Box sx={{ flex: 1, height: '1px', backgroundColor: '#D9C9A8' }} />
          <Box sx={{ width: 5, height: 5, border: '1px solid #B8860B', transform: 'rotate(45deg)', flexShrink: 0 }} />
          <Box sx={{ flex: 1, height: '1px', backgroundColor: '#D9C9A8' }} />
        </Box>

        <Typography variant="h5" component="h3" sx={{
          fontFamily: '"Cormorant Garamond", serif', fontWeight: 700,
          mb: 2.5, lineHeight: 1.25, color: '#1A0F0A',
          fontSize: '1.3rem',
        }}>
          {title}
        </Typography>

        {/* Specs */}
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5, mb: 2.5, pb: 2.5, borderBottom: '1px solid #D9C9A8' }}>
          {[
            { icon: <GroupIcon sx={{ fontSize: 16 }} />, text: `Max ${maxGuests} Guests` },
            { icon: <PhotoSizeSelectActualIcon sx={{ fontSize: 16 }} />, text: size },
            { icon: <WavesIcon sx={{ fontSize: 16 }} />, text: view },
            { icon: <KingBedIcon sx={{ fontSize: 16 }} />, text: 'King Bed' },
          ].map((spec, i) => (
            <Stack key={i} direction="row" spacing={1} alignItems="center">
              <Box sx={{ color: '#B8860B', display: 'flex' }}>{spec.icon}</Box>
              <Typography sx={{ fontFamily: '"Montserrat", sans-serif', fontSize: '0.72rem', color: '#5C4033', letterSpacing: '0.04em' }}>
                {spec.text}
              </Typography>
            </Stack>
          ))}
        </Box>

        {/* Amenities */}
        <Stack direction="row" spacing={0.75} useFlexGap flexWrap="wrap" sx={{ mt: 'auto' }}>
          {amenities.map((a, i) => (
            <Chip key={i} label={a} size="small" sx={{
              backgroundColor: 'transparent',
              border: '1px solid #D9C9A8', color: '#5C4033',
              fontFamily: '"Montserrat", sans-serif',
              fontSize: '0.65rem', letterSpacing: '0.05em',
              '&:hover': { borderColor: '#B8860B', color: '#B8860B' },
            }} />
          ))}
        </Stack>
      </CardContent>

      <CardActions sx={{ px: 3.5, pb: 3.5, pt: 0, backgroundColor: '#FDFAF4' }}>
        <Button fullWidth variant="contained" color="primary" onClick={() => onBookClick(id)}
          sx={{ py: 1.5, fontFamily: '"Montserrat", sans-serif', fontSize: '0.72rem', letterSpacing: '0.18em' }}>
          Inquire & Book
        </Button>
      </CardActions>
    </Card>
  );
};

RoomCard.propTypes = {
  id: PropTypes.string, title: PropTypes.string, image: PropTypes.string,
  price: PropTypes.number, maxGuests: PropTypes.number, size: PropTypes.string,
  view: PropTypes.string, amenities: PropTypes.arrayOf(PropTypes.string), onBookClick: PropTypes.func,
};

export default React.memo(RoomCard);

