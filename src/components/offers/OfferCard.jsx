import React from 'react';
import PropTypes from 'prop-types';
import { Card, CardMedia, CardContent, CardActions, Typography, Button, Box, Stack, Chip } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import DoneIcon from '@mui/icons-material/Done';

const OfferCard = React.memo(({
  id = 'offer-1',
  title = 'Romantic Honeymoon Escapes',
  description = 'Ignite your romance in paradise with beachside dinners and couple spa therapies.',
  image = 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
  tag = 'Honeymoon Exclusive',
  priceDetail = '5 Days / 4 Nights',
  inclusions = [
    'Complementary Candlelit Beach Dinner',
    '60-Min Aromatherapy Couple Spa',
    'Ferry & Yacht Transfers Included',
  ],
  onInquireClick = (offerId) => console.log('Inquire clicked for offer:', offerId),
}) => {
  return (
    <Card className="luxury-hover-card" sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>

      {/* Vintage package tag */}
      <Box sx={{ position: 'absolute', top: 18, left: 18, zIndex: 10 }}>
        <Chip
          icon={<AutoAwesomeIcon sx={{ fontSize: '12px !important', color: '#2C1810 !important' }} />}
          label={tag}
          size="small"
          sx={{
            backgroundColor: '#C9A84C', color: '#1A0F0A',
            fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
            fontSize: '0.65rem', letterSpacing: '0.08em',
            border: '1px solid #9A7A2E',
            boxShadow: '2px 2px 0 #2C1810',
            borderRadius: 0,
            '& .MuiChip-label': { px: 1.5 },
          }}
        />
      </Box>

      {/* Image with sepia tint */}
      <Box sx={{ overflow: 'hidden', position: 'relative', pt: '56%' }}>
        <CardMedia component="img" image={image} alt={title} loading="lazy" sx={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', filter: 'sepia(15%) contrast(105%)',
          transition: 'transform 1.2s ease',
          '&:hover': { transform: 'scale(1.06)' },
        }} />
        <Box sx={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, transparent 55%, rgba(26,15,10,0.4) 100%)',
          pointerEvents: 'none',
        }} />
      </Box>

      {/* Content */}
      <CardContent sx={{ flexGrow: 1, p: 3.5, display: 'flex', flexDirection: 'column', backgroundColor: '#FDFAF4' }}>

        {/* Duration label */}
        <Typography sx={{
          fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
          fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase',
          color: '#B8860B', mb: 1.5,
        }}>
          {priceDetail}
        </Typography>

        <Typography variant="h5" component="h3" sx={{
          fontFamily: '"Cormorant Garamond", serif', fontWeight: 700,
          mb: 2, lineHeight: 1.25, color: '#1A0F0A', fontSize: '1.3rem',
        }}>
          {title}
        </Typography>

        <Typography variant="body2" sx={{ color: '#5C4033', mb: 3, lineHeight: 1.7, fontFamily: '"EB Garamond", serif', fontSize: '0.95rem' }}>
          {description}
        </Typography>

        {/* Inclusions */}
        <Stack spacing={1.5} sx={{ mt: 'auto', pt: 2.5, borderTop: '1px solid #D9C9A8' }}>
          {inclusions.map((item, idx) => (
            <Stack key={idx} direction="row" spacing={1.5} alignItems="flex-start">
              <DoneIcon sx={{ color: '#B8860B', fontSize: 16, mt: 0.2, flexShrink: 0 }} />
              <Typography sx={{
                fontFamily: '"EB Garamond", serif', fontWeight: 500,
                fontSize: '0.92rem', color: '#2C1810', lineHeight: 1.4,
              }}>
                {item}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </CardContent>

      <CardActions sx={{ px: 3.5, pb: 3.5, pt: 0, backgroundColor: '#FDFAF4' }}>
        <Button fullWidth variant="outlined" color="primary" onClick={() => onInquireClick(id)}
          sx={{ py: 1.5, fontFamily: '"Montserrat", sans-serif', fontSize: '0.72rem', letterSpacing: '0.18em' }}>
          Request Package
        </Button>
      </CardActions>
    </Card>
  );
});

OfferCard.propTypes = {
  id: PropTypes.string, title: PropTypes.string, description: PropTypes.string,
  image: PropTypes.string, tag: PropTypes.string, priceDetail: PropTypes.string,
  inclusions: PropTypes.arrayOf(PropTypes.string), onInquireClick: PropTypes.func,
};

export default OfferCard;
