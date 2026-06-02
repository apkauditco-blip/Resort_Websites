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
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import DoneIcon from '@mui/icons-material/Done';

/**
 * Reusable Special Offers & Packages Card.
 * Includes custom package tagging, highlight features list, and direct WhatsApp CTAs.
 */
const OfferCard = ({
  id = 'offer-1',
  title = 'Romantic Honeymoon Escapes',
  description = 'Ignite your romance in paradise with beach side dinners and couple spa therapies.',
  image = 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80', // Candlelight oceanfront canopy dinner fallback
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
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        backgroundColor: '#FFFFFF',
      }}
    >
      {/* Dynamic Tag/Badge */}
      <Box
        sx={{
          position: 'absolute',
          top: 20,
          left: 20,
          zIndex: 10,
        }}
      >
        <Chip
          icon={<AutoAwesomeIcon sx={{ fontSize: '14px !important', color: '#0a1d37 !important' }} />}
          label={tag}
          size="small"
          sx={{
            backgroundColor: '#FFB703', // Gold Accent
            color: '#0a1d37',
            fontWeight: 700,
            fontSize: '0.75rem',
            fontFamily: '"Montserrat", sans-serif',
            boxShadow: '0 4px 10px rgba(255, 183, 3, 0.25)',
            border: 'none',
            '& .MuiChip-label': {
              px: 1.5,
            },
          }}
        />
      </Box>

      {/* Package Header Image */}
      <Box sx={{ overflow: 'hidden', position: 'relative', pt: '55%' }}>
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
            transition: 'transform 0.8s ease',
            '&:hover': {
              transform: 'scale(1.06)',
            },
          }}
        />
      </Box>

      {/* Card Contents */}
      <CardContent sx={{ flexGrow: 1, p: 3.5, display: 'flex', flexDirection: 'column' }}>
        {/* Price Detail / Stay duration banner */}
        <Typography
          variant="subtitle2"
          sx={{
            color: 'primary.main',
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            mb: 1,
            fontSize: '0.8rem',
          }}
        >
          {priceDetail}
        </Typography>

        {/* Title */}
        <Typography
          gutterBottom
          variant="h5"
          component="h3"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            mb: 2,
            lineHeight: 1.3,
            color: 'text.primary',
          }}
        >
          {title}
        </Typography>

        {/* Short details */}
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            mb: 3,
            lineHeight: 1.6,
            fontFamily: '"Montserrat", sans-serif',
          }}
        >
          {description}
        </Typography>

        {/* Inclusions Check list */}
        <Stack spacing={1.5} sx={{ mt: 'auto', pt: 2, borderTop: '1px solid rgba(226, 232, 240, 0.8)' }}>
          {inclusions.map((item, idx) => (
            <Stack key={idx} direction="row" spacing={1.25} alignItems="flex-start">
              <DoneIcon sx={{ color: 'secondary.main', fontSize: 18, mt: 0.25 }} />
              <Typography
                variant="body2"
                sx={{
                  fontFamily: '"Montserrat", sans-serif',
                  fontWeight: 500,
                  fontSize: '0.85rem',
                  color: 'text.primary',
                }}
              >
                {item}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </CardContent>

      {/* Direct CTA Action */}
      <CardActions sx={{ px: 3.5, pb: 3.5, pt: 0 }}>
        <Button
          fullWidth
          variant="outlined"
          color="primary"
          onClick={() => onInquireClick(id)}
          sx={{
            py: 1.25,
            fontWeight: 600,
            borderRadius: 30,
            borderWidth: '1.5px',
            '&:hover': {
              borderWidth: '1.5px',
            },
          }}
        >
          Request Package Offer
        </Button>
      </CardActions>
    </Card>
  );
};

OfferCard.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
  image: PropTypes.string,
  tag: PropTypes.string,
  priceDetail: PropTypes.string,
  inclusions: PropTypes.arrayOf(PropTypes.string),
  onInquireClick: PropTypes.func,
};

export default OfferCard;
