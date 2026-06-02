import React from 'react';
import PropTypes from 'prop-types';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Stack,
  Chip,
} from '@mui/material';
import KingBedIcon from '@mui/icons-material/KingBed';
import PhotoSizeSelectActualIcon from '@mui/icons-material/PhotoSizeSelectActual';
import WavesIcon from '@mui/icons-material/Waves';
import GroupIcon from '@mui/icons-material/Group';

/**
 * Reusable Luxury Room Card component.
 * Displays room details, amenities, price, and actions.
 * Features elegant hover zooms and clean specifications.
 */
const RoomCard = ({
  id = 'room-1',
  title = 'Oceanfront Pool Villa',
  image = 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80', // Premium tropical beach pool villa Unsplash fallback
  price = 450,
  maxGuests = 3,
  size = '120 sqm',
  view = '180° Ocean View',
  amenities = ['Private Pool', 'Outdoor Shower', 'Personal Butler'],
  onBookClick = (roomId) => console.log('Book clicked for:', roomId),
}) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Price tag badge */}
      <Box
        sx={{
          position: 'absolute',
          top: 20,
          right: 20,
          zIndex: 10,
          backgroundColor: '#0a1d37',
          color: '#FFB703', // Sand Gold accent text
          px: 2,
          py: 0.75,
          borderRadius: 2,
          boxShadow: '0 4px 12px rgba(10, 29, 55, 0.15)',
          border: '1px solid rgba(255, 183, 3, 0.3)',
        }}
      >
        <Typography
          variant="subtitle2"
          sx={{
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 700,
            letterSpacing: '0.05em',
          }}
        >
          ${price} <span style={{ fontWeight: 500, fontSize: '0.8em', color: '#FFFFFF' }}>/ NIGHT</span>
        </Typography>
      </Box>

      {/* Hero Card Image */}
      <Box sx={{ overflow: 'hidden', position: 'relative', pt: '65%' }}>
        <CardMedia
          component="img"
          image={image}
          alt={title}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              transform: 'scale(1.08)',
            },
          }}
        />
      </Box>

      {/* Main Content */}
      <CardContent sx={{ flexGrow: 1, p: 3, display: 'flex', flexDirection: 'column' }}>
        {/* Title */}
        <Typography
          gutterBottom
          variant="h5"
          component="h3"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            mb: 2,
            color: 'text.primary',
            '&:hover': {
              color: 'primary.main',
            },
          }}
        >
          {title}
        </Typography>

        {/* Specifications Icons */}
        <GridSection maxGuests={maxGuests} size={size} view={view} />

        {/* Amenities Chips */}
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mt: 'auto', pt: 2, mb: 1 }}>
          {amenities.map((amenity, index) => (
            <Chip
              key={index}
              label={amenity}
              size="small"
              sx={{
                backgroundColor: 'rgba(0, 180, 216, 0.06)',
                color: 'secondary.dark',
                fontWeight: 600,
                fontSize: '0.75rem',
                fontFamily: '"Montserrat", sans-serif',
                border: '1px solid rgba(0, 180, 216, 0.1)',
                borderRadius: 1,
              }}
            />
          ))}
        </Stack>
      </CardContent>

      {/* Card CTA Actions */}
      <CardActions sx={{ px: 3, pb: 3, pt: 0 }}>
        <Button
          fullWidth
          variant="contained"
          color="primary"
          onClick={() => onBookClick(id)}
          sx={{
            py: 1.5,
            fontWeight: 600,
            letterSpacing: '0.08em',
          }}
        >
          Inquire & Book Now
        </Button>
      </CardActions>
    </Card>
  );
};

/**
 * Specs grid component helper
 */
const GridSection = ({ maxGuests, size, view }) => {
  const specs = [
    { icon: <GroupIcon sx={{ fontSize: 18 }} />, text: `Max Guests: ${maxGuests}` },
    { icon: <PhotoSizeSelectActualIcon sx={{ fontSize: 18 }} />, text: size },
    { icon: <WavesIcon sx={{ fontSize: 18 }} />, text: view },
    { icon: <KingBedIcon sx={{ fontSize: 18 }} />, text: 'King Bed' },
  ];

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 1.5,
        mb: 2.5,
        borderBottom: '1px dashed rgba(226, 232, 240, 0.8)',
        pb: 2.5,
      }}
    >
      {specs.map((item, idx) => (
        <Stack key={idx} direction="row" spacing={1} alignItems="center" sx={{ color: 'text.secondary' }}>
          <Box sx={{ color: 'primary.light', display: 'flex' }}>{item.icon}</Box>
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 500,
              color: 'text.secondary',
            }}
          >
            {item.text}
          </Typography>
        </Stack>
      ))}
    </Box>
  );
};

RoomCard.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string,
  image: PropTypes.string,
  price: PropTypes.number,
  maxGuests: PropTypes.number,
  size: PropTypes.string,
  view: PropTypes.string,
  amenities: PropTypes.arrayOf(PropTypes.string),
  onBookClick: PropTypes.func,
};

export default RoomCard;
