import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { Box, Container, Grid, Typography, Link, TextField, Button, IconButton, Stack, Divider } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import PhoneIcon from '@mui/icons-material/Phone';

const Footer = ({
  logoText = 'THE AZURE SANDS',
  tagline = 'Experience raw tropical beauty and unparalleled vintage luxury in Havelock, Andaman.',
  quickLinks = [
    { label: 'The Heritage', path: '/about' },
    { label: 'Signature Villas', path: '/rooms' },
    { label: 'Curated Offers', path: '/offers' },
    { label: 'Visual Archive', path: '/gallery' },
    { label: 'Concierge Contact', path: '/contact' },
  ],
  roomLinks = [
    { label: 'Oceanfront Pool Villa', path: '/rooms' },
    { label: 'Azure Jacuzzi Suite', path: '/rooms' },
    { label: 'Tropical Garden Cottage', path: '/rooms' },
  ],
  contactInfo = {
    address: 'Beach No. 5, Havelock Island, Andaman and Nicobar Islands, India',
    phone: '+91 98765 43210',
    email: 'concierge@azuresandsresort.com',
  },
  onNewsletterSubmit = (email) => {
    alert(`Thank you! Subscription confirmed for ${email}`);
  },
}) => {
  const [emailValue, setEmailValue] = useState('');

  const location = useLocation();
  const navigate = useNavigate();
  const isAtHome = location.pathname === '/';

  const pathToSectionMap = {
    '/': 'hero',
    '/about': 'about',
    '/rooms': 'rooms',
    '/offers': 'offers',
    '/gallery': 'gallery',
    '/contact': 'contact',
  };

  const handleLinkClick = (e, path) => {
    const sectionId = pathToSectionMap[path];
    if (isAtHome && sectionId) {
      e.preventDefault();
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailValue.trim()) {
      onNewsletterSubmit(emailValue);
      setEmailValue('');
    }
  };

  return (
    <Box component="footer" sx={{
      backgroundColor: '#150C07', // Deep espresso / near-black mahogany
      color: '#F5ECD7',
      pt: { xs: 8, md: 10 },
      pb: 4,
      borderTop: '4px solid #B8860B', // Antique gold accent strip
      position: 'relative',
    }}>
      {/* Subtle parchment grain overlay for texture */}
      <Box sx={{
        position: 'absolute', inset: 0, opacity: 0.15, pointerEvents: 'none',
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={5} sx={{ mb: { xs: 6, md: 8 } }}>
          
          {/* Column 1: Brand */}
          <Grid item xs={12} md={4}>
            <Typography variant="h5" sx={{
              fontFamily: '"Cormorant Garamond", serif', fontWeight: 700,
              color: '#C9A84C', letterSpacing: '0.08em', mb: 2,
            }}>
              {logoText}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3, width: 120 }}>
              <Box sx={{ flex: 1, height: '1px', backgroundColor: 'rgba(201,168,76,0.3)' }} />
              <Box sx={{ width: 4, height: 4, border: '1px solid #C9A84C', transform: 'rotate(45deg)' }} />
              <Box sx={{ flex: 1, height: '1px', backgroundColor: 'rgba(201,168,76,0.3)' }} />
            </Box>
            <Typography variant="body2" sx={{
              color: 'rgba(245,236,215,0.7)', mb: 4, lineHeight: 1.8,
              fontFamily: '"EB Garamond", serif', fontSize: '1.05rem', fontStyle: 'italic'
            }}>
              {tagline}
            </Typography>
            
            <Stack direction="row" spacing={1.5}>
              {[
                { icon: <InstagramIcon fontSize="small" />, url: '#' },
                { icon: <FacebookIcon fontSize="small" />, url: '#' },
                { icon: <TwitterIcon fontSize="small" />, url: '#' },
              ].map((item, idx) => (
                <IconButton key={idx} href={item.url} sx={{
                  color: '#D4AF5A', border: '1px solid rgba(212,175,90,0.3)',
                  borderRadius: 0, transition: 'all 0.3s ease',
                  '&:hover': { backgroundColor: '#C9A84C', color: '#150C07', transform: 'translateY(-2px)' },
                }}>
                  {item.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* Column 2: Quick Links */}
          <Grid item xs={6} sm={4} md={2}>
            <Typography variant="subtitle1" sx={{
              fontFamily: '"Montserrat", sans-serif', fontWeight: 600, fontSize: '0.7rem',
              letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A84C', mb: 3,
            }}>
              Exploration
            </Typography>
            <Stack spacing={1.5}>
              {quickLinks.map((link) => (
                <Link key={link.label} component={RouterLink} to={link.path} underline="none"
                  onClick={(e) => handleLinkClick(e, link.path)}
                  sx={{
                    fontFamily: '"EB Garamond", serif', color: 'rgba(245,236,215,0.7)',
                    fontSize: '1rem', transition: 'all 0.2s ease',
                    '&:hover': { color: '#C9A84C', paddingLeft: '4px' },
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Column 3: Villas */}
          <Grid item xs={6} sm={4} md={3}>
            <Typography variant="subtitle1" sx={{
              fontFamily: '"Montserrat", sans-serif', fontWeight: 600, fontSize: '0.7rem',
              letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A84C', mb: 3,
            }}>
              Sanctuaries
            </Typography>
            <Stack spacing={1.5}>
              {roomLinks.map((link) => (
                <Link key={link.label} component={RouterLink} to={link.path} underline="none"
                  onClick={(e) => handleLinkClick(e, link.path)}
                  sx={{
                    fontFamily: '"EB Garamond", serif', color: 'rgba(245,236,215,0.7)',
                    fontSize: '1rem', transition: 'all 0.2s ease',
                    '&:hover': { color: '#C9A84C', paddingLeft: '4px' },
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Grid>


          {/* Column 4: Newsletter */}
          <Grid item xs={12} sm={4} md={3}>
            <Typography variant="subtitle1" sx={{
              fontFamily: '"Montserrat", sans-serif', fontWeight: 600, fontSize: '0.7rem',
              letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A84C', mb: 3,
            }}>
              The Dispatch
            </Typography>
            <Typography variant="body2" sx={{
              color: 'rgba(245,236,215,0.7)', mb: 3, lineHeight: 1.6,
              fontFamily: '"EB Garamond", serif', fontSize: '0.95rem',
            }}>
              Subscribe to unlock seasonal invitations and access to curated island dispatches.
            </Typography>
            <Box component="form" onSubmit={handleSubscribe}>
              <TextField fullWidth variant="outlined" size="small" placeholder="Your email address"
                value={emailValue} onChange={(e) => setEmailValue(e.target.value)} required type="email"
                InputProps={{
                  sx: {
                    color: '#F5ECD7', fontFamily: '"EB Garamond", serif',
                    backgroundColor: 'rgba(245,236,215,0.03)', borderRadius: 0, mb: 1.5,
                    border: '1px solid rgba(201,168,76,0.3)',
                    '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                    '&:hover': { border: '1px solid rgba(201,168,76,0.6)' },
                    '&.Mui-focused': { border: '1px solid #C9A84C' },
                  },
                }}
              />
              <Button type="submit" fullWidth variant="contained" sx={{
                backgroundColor: 'transparent', color: '#C9A84C', border: '1px solid #C9A84C',
                borderRadius: 0, fontFamily: '"Montserrat", sans-serif', fontSize: '0.65rem',
                letterSpacing: '0.15em', fontWeight: 600, py: 1, boxShadow: 'none',
                '&:hover': { backgroundColor: '#C9A84C', color: '#150C07', boxShadow: 'none' },
              }}>
                Join Guestlist
              </Button>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(201,168,76,0.2)', mb: 4 }} />

        {/* Footer Bottom */}
        <Grid container spacing={3} alignItems="center" justifyContent="space-between">
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" sx={{
              color: 'rgba(245,236,215,0.5)', fontFamily: '"Montserrat", sans-serif',
              letterSpacing: '0.05em', display: 'block',
            }}>
              © {new Date().getFullYear()} The Azure Sands Resort & Spa. All rights reserved.
            </Typography>
          </Grid>
          
          <Grid item xs={12} sm={6}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1.5, sm: 3 }}
              justifyContent={{ xs: 'flex-start', sm: 'flex-end' }} sx={{ color: 'rgba(201,168,76,0.8)' }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <PhoneIcon sx={{ fontSize: 14 }} />
                <Typography variant="caption" sx={{ fontFamily: '"Montserrat", sans-serif', letterSpacing: '0.05em' }}>
                  {contactInfo.phone}
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <MailOutlineIcon sx={{ fontSize: 14 }} />
                <Typography variant="caption" sx={{ fontFamily: '"Montserrat", sans-serif', letterSpacing: '0.05em' }}>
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
  logoText: PropTypes.string, tagline: PropTypes.string,
  quickLinks: PropTypes.array, roomLinks: PropTypes.array,
  contactInfo: PropTypes.object, onNewsletterSubmit: PropTypes.func,
};

export default Footer;
