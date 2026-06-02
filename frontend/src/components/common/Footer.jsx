import React from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  TextField,
  Button,
  IconButton,
  Stack,
  Divider,
} from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';

/**
 * Reusable, responsive luxury footer component for The Azure Sands Resort & Spa.
 * Incorporates brand details, direct links, custom newsletter sign-up, and SEO content.
 */
const Footer = ({
  logoText = 'THE AZURE SANDS',
  tagline = 'Experience raw tropical beauty and unparalleled luxury in Havelock, Andaman.',
  quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Resort', path: '/about' },
    { label: 'Signature Rooms', path: '/rooms' },
    { label: 'Exclusive Offers', path: '/offers' },
    { label: 'Resort Gallery', path: '/gallery' },
    { label: 'Contact Us', path: '/contact' },
  ],
  roomLinks = [
    { label: 'Oceanfront Pool Villa', path: '/rooms#villa' },
    { label: 'Azure Jacuzzi Suite', path: '/rooms#suite' },
    { label: 'Tropical Garden Cottage', path: '/rooms#cottage' },
  ],
  contactInfo = {
    address: 'Beach No. 5, Havelock Island, Andaman and Nicobar Islands, India',
    phone: '+91 98765 43210',
    email: 'bookings@azuresandsresort.com',
  },
  onNewsletterSubmit = (email) => {
    console.log('Newsletter subscription email:', email);
    alert(`Thank you! Subscription confirmed for ${email}`);
  },
}) => {
  const [emailValue, setEmailValue] = React.useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailValue.trim()) {
      onNewsletterSubmit(emailValue);
      setEmailValue('');
    }
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#0a1d37', // Deep Ocean Navy Background
        color: '#FFFFFF',
        pt: { xs: 8, md: 10 },
        pb: 4,
        borderTop: '5px solid #FFB703', // Sand Gold accent strip
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mb: { xs: 6, md: 8 } }}>
          {/* Column 1: About & Socials */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="h5"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700,
                color: '#FFB703', // Sand Gold logo color
                letterSpacing: '0.08em',
                mb: 2,
              }}
            >
              {logoText}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(255, 255, 255, 0.7)',
                mb: 4,
                lineHeight: 1.7,
                fontFamily: '"Montserrat", sans-serif',
              }}
            >
              {tagline}
            </Typography>
            {/* Social Icons */}
            <Stack direction="row" spacing={1.5}>
              {[
                { icon: <InstagramIcon />, url: 'https://instagram.com' },
                { icon: <FacebookIcon />, url: 'https://facebook.com' },
                { icon: <TwitterIcon />, url: 'https://twitter.com' },
              ].map((item, idx) => (
                <IconButton
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      color: '#0a1d37',
                      backgroundColor: '#FFB703',
                      transform: 'translateY(-3px)',
                    },
                  }}
                >
                  {item.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* Column 2: Quick Links */}
          <Grid item xs={6} sm={4} md={2}>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 600,
                mb: 3,
                color: '#FFFFFF',
              }}
            >
              Explore
            </Typography>
            <Stack spacing={1.5}>
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.path}
                  underline="none"
                  sx={{
                    fontFamily: '"Montserrat", sans-serif',
                    color: 'rgba(255, 255, 255, 0.7)',
                    fontSize: '0.9rem',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      color: '#00B4D8', // Light Turquoise hover
                      paddingLeft: '4px',
                    },
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Column 3: Rooms/Villas */}
          <Grid item xs={6} sm={4} md={3}>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 600,
                mb: 3,
                color: '#FFFFFF',
              }}
            >
              Villas & Suites
            </Typography>
            <Stack spacing={1.5}>
              {roomLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.path}
                  underline="none"
                  sx={{
                    fontFamily: '"Montserrat", sans-serif',
                    color: 'rgba(255, 255, 255, 0.7)',
                    fontSize: '0.9rem',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      color: '#00B4D8',
                      paddingLeft: '4px',
                    },
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Column 4: Newsletter Sign-up */}
          <Grid item xs={12} sm={4} md={3}>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 600,
                mb: 3,
                color: '#FFFFFF',
              }}
            >
              Newsletter
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(255, 255, 255, 0.7)',
                mb: 3,
                fontSize: '0.85rem',
                lineHeight: 1.5,
                fontFamily: '"Montserrat", sans-serif',
              }}
            >
              Subscribe to unlock seasonal offers and access to curated island guides.
            </Typography>
            <Box component="form" onSubmit={handleSubscribe}>
              <TextField
                fullWidth
                variant="outlined"
                size="small"
                placeholder="Your email address"
                value={emailValue}
                onChange={(e) => setEmailValue(e.target.value)}
                required
                type="email"
                InputProps={{
                  sx: {
                    color: '#FFFFFF',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: 2,
                    mb: 1.5,
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    '& .MuiOutlinedInput-notchedOutline': {
                      border: 'none',
                    },
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  },
                }}
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  backgroundColor: '#FFB703',
                  color: '#0a1d37',
                  fontWeight: 600,
                  borderRadius: 2,
                  boxShadow: 'none',
                  '&:hover': {
                    backgroundColor: '#E8A400',
                    boxShadow: 'none',
                  },
                }}
              >
                Subscribe
              </Button>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', mb: 4 }} />

        {/* Footer Bottom info */}
        <Grid container spacing={3} alignItems="center" justifyContent="space-between">
          {/* Copyrights */}
          <Grid item xs={12} sm={6}>
            <Typography
              variant="caption"
              sx={{
                color: 'rgba(255, 255, 255, 0.5)',
                fontFamily: '"Montserrat", sans-serif',
                display: 'block',
              }}
            >
              © {new Date().getFullYear()} The Azure Sands Resort & Spa. All rights reserved.
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: 'rgba(255, 255, 255, 0.3)',
                fontFamily: '"Montserrat", sans-serif',
                mt: 0.5,
                display: 'block',
              }}
            >
              Beach resort booking in Havelock Island, Andaman.
            </Typography>
          </Grid>

          {/* Contact Snips */}
          <Grid item xs={12} sm={6}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={{ xs: 1.5, sm: 3 }}
              justifyContent={{ xs: 'flex-start', sm: 'flex-end' }}
              sx={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.85rem' }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <PhoneIcon sx={{ fontSize: 16, color: '#00B4D8' }} />
                <Typography variant="caption" sx={{ fontFamily: '"Montserrat", sans-serif' }}>
                  {contactInfo.phone}
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <MailOutlineIcon sx={{ fontSize: 16, color: '#00B4D8' }} />
                <Typography variant="caption" sx={{ fontFamily: '"Montserrat", sans-serif' }}>
                  {contactInfo.email}
                </Typography>
              </Stack>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

Footer.propTypes = {
  logoText: PropTypes.string,
  tagline: PropTypes.string,
  quickLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      path: PropTypes.string.isRequired,
    })
  ),
  roomLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      path: PropTypes.string.isRequired,
    })
  ),
  contactInfo: PropTypes.shape({
    address: PropTypes.string,
    phone: PropTypes.string,
    email: PropTypes.string,
  }),
  onNewsletterSubmit: PropTypes.func,
};

export default Footer;
