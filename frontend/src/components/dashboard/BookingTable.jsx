import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  Box,
  TextField,
  InputAdornment,
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import SearchIcon from '@mui/icons-material/Search';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import CancelIcon from '@mui/icons-material/Cancel';

/**
 * Responsive, Interactive Bookings & Inquiries Data Table.
 * Supports:
 * - Real-time filtering search by Guest Name.
 * - Dynamic Status Chips (Payment: Paid/Pending; Booking: Confirmed/Pending).
 * - Action trigger events.
 */
const BookingTable = ({
  bookings = [
    { id: 'RS-1001', guest: 'Dr. Rahul Sharma', room: 'Oceanfront Pool Villa', dates: '2026-06-10 to 2026-06-15', payment: 'Paid', status: 'Confirmed', price: 2250 },
    { id: 'RS-1002', guest: 'Samantha & Keith', room: 'Azure Jacuzzi Suite', dates: '2026-06-18 to 2026-06-22', payment: 'Paid', status: 'Confirmed', price: 1280 },
    { id: 'RS-1003', guest: 'Amelia Chen', room: 'Oceanfront Pool Villa', dates: '2026-06-25 to 2026-06-28', payment: 'Pending', status: 'Pending', price: 1350 },
    { id: 'RS-1004', guest: 'David Miller', room: 'Tropical Garden Cottage', dates: '2026-07-02 to 2026-07-09', payment: 'Pending', status: 'Inquired', price: 1540 },
    { id: 'RS-1005', guest: 'Elena Rostova', room: 'Azure Jacuzzi Suite', dates: '2026-07-12 to 2026-07-15', payment: 'Failed', status: 'Cancelled', price: 960 },
  ],
  onActionClick = (action, bookingId) => console.log('Trigger action:', action, 'on booking:', bookingId),
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const handleOpenMenu = (event, id) => {
    setAnchorEl(event.currentTarget);
    setSelectedId(id);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
    setSelectedId(null);
  };

  const handleAction = (action) => {
    onActionClick(action, selectedId);
    handleCloseMenu();
  };

  // Perform search filtering
  const filteredBookings = bookings.filter((b) =>
    b.guest.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.room.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Status mapping functions
  const getBookingStatusChip = (status) => {
    const configs = {
      Confirmed: { color: 'success', icon: <CheckCircleIcon sx={{ fontSize: '16px !important' }} /> },
      Pending: { color: 'warning', icon: <PendingIcon sx={{ fontSize: '16px !important' }} /> },
      Inquired: { color: 'secondary', icon: <PendingIcon sx={{ fontSize: '16px !important' }} /> },
      Cancelled: { color: 'error', icon: <CancelIcon sx={{ fontSize: '16px !important' }} /> },
    };
    const c = configs[status] || { color: 'default', icon: null };
    return (
      <Chip
        label={status}
        color={c.color}
        size="small"
        icon={c.icon}
        sx={{
          fontWeight: 600,
          fontFamily: '"Montserrat", sans-serif',
          borderRadius: 2,
        }}
      />
    );
  };

  const getPaymentStatusChip = (payment) => {
    const colors = {
      Paid: 'success',
      Pending: 'warning',
      Failed: 'error',
    };
    return (
      <Chip
        label={payment}
        color={colors[payment] || 'default'}
        variant="outlined"
        size="small"
        sx={{
          fontWeight: 700,
          fontSize: '0.75rem',
          fontFamily: '"Montserrat", sans-serif',
          borderRadius: 1.5,
        }}
      />
    );
  };

  return (
    <Box sx={{ width: '100%' }}>
      {/* Search Header bar */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Typography
          variant="h6"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            color: 'text.primary',
          }}
        >
          Active Resort Reservation Records
        </Typography>

        <TextField
          size="small"
          placeholder="Search guest or room..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
              </InputAdornment>
            ),
          }}
          sx={{ width: { xs: '100%', sm: '260px' }, backgroundColor: '#FFFFFF' }}
        />
      </Box>

      {/* Main Table */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          border: '1px solid rgba(226, 232, 240, 0.8)',
          borderRadius: 3,
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
        }}
      >
        <Table sx={{ minWidth: 650 }} aria-label="bookings table">
          <TableHead sx={{ backgroundColor: 'rgba(0, 119, 182, 0.03)' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontFamily: '"Montserrat", sans-serif' }}>
                Booking ID
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontFamily: '"Montserrat", sans-serif' }}>
                Guest Name
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontFamily: '"Montserrat", sans-serif' }}>
                Preferred Room
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontFamily: '"Montserrat", sans-serif' }}>
                Stay Dates
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontFamily: '"Montserrat", sans-serif' }}>
                Total Revenue
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontFamily: '"Montserrat", sans-serif' }}>
                Payment
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontFamily: '"Montserrat", sans-serif' }}>
                Reservation Status
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 700, color: 'text.secondary', fontFamily: '"Montserrat", sans-serif' }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredBookings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontFamily: '"Montserrat", sans-serif' }}>
                    No reservation records match search details.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredBookings.map((b) => (
                <TableRow
                  key={b.id}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(0, 119, 182, 0.01)',
                    },
                    transition: 'background-color 0.2s ease',
                  }}
                >
                  <TableCell sx={{ fontWeight: 700, fontFamily: '"Montserrat", sans-serif', fontSize: '0.85rem' }}>
                    {b.id}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: 'text.primary', fontFamily: '"Montserrat", sans-serif' }}>
                    {b.guest}
                  </TableCell>
                  <TableCell sx={{ fontFamily: '"Montserrat", sans-serif', fontSize: '0.9rem' }}>
                    {b.room}
                  </TableCell>
                  <TableCell sx={{ fontFamily: '"Montserrat", sans-serif', fontSize: '0.85rem', color: 'text.secondary' }}>
                    {b.dates}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, fontFamily: '"Montserrat", sans-serif', color: 'primary.main' }}>
                    ${b.price}
                  </TableCell>
                  <TableCell>{getPaymentStatusChip(b.payment)}</TableCell>
                  <TableCell>{getBookingStatusChip(b.status)}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" aria-label="more actions" onClick={(e) => handleOpenMenu(e, b.id)}>
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Popup Action Menu */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleCloseMenu} elevation={3}>
        <MenuItem onClick={() => handleAction('approve')}>Approve & Confirm</MenuItem>
        <MenuItem onClick={() => handleAction('whatsapp')}>Contact via WhatsApp</MenuItem>
        <MenuItem onClick={() => handleAction('cancel')} sx={{ color: 'error.main' }}>Cancel Reservation</MenuItem>
      </Menu>
    </Box>
  );
};

BookingTable.propTypes = {
  bookings: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      guest: PropTypes.string.isRequired,
      room: PropTypes.string.isRequired,
      dates: PropTypes.string.isRequired,
      payment: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
    })
  ),
  onActionClick: PropTypes.func,
};

export default BookingTable;
