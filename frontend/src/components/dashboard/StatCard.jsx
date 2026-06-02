import React from 'react';
import PropTypes from 'prop-types';
import { Card, CardContent, Typography, Box, Avatar } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

/**
 * Reusable Statistical Summary Card for the Admin Dashboard.
 * Displays key KPIs, color-coded icons, and dynamic percentage trends.
 */
const StatCard = ({
  title = 'Total Bookings',
  value = '1,248',
  icon = null,
  trend = '+12.5%',
  isPositive = true,
  color = 'primary.main',
  bgColor = 'rgba(0, 119, 182, 0.08)',
}) => {
  return (
    <Card
      sx={{
        height: '100%',
        backgroundColor: '#FFFFFF',
        boxShadow: '0 8px 24px rgba(30, 41, 59, 0.02)',
        border: '1px solid rgba(226, 232, 240, 0.8)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform 0.3s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          {/* Label Title */}
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 700,
              color: 'text.secondary',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            {title}
          </Typography>

          {/* Color-Coded Icon Box */}
          <Avatar
            sx={{
              backgroundColor: bgColor,
              color: color,
              width: 44,
              height: 44,
            }}
          >
            {icon}
          </Avatar>
        </Box>

        {/* Display Value */}
        <Typography
          variant="h4"
          sx={{
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 800,
            color: 'text.primary',
            mb: 1.5,
            lineHeight: 1,
          }}
        >
          {value}
        </Typography>

        {/* Trend Indicator */}
        {trend && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Box
              sx={{
                display: 'flex',
                color: isPositive ? 'success.main' : 'error.main',
              }}
            >
              {isPositive ? (
                <TrendingUpIcon sx={{ fontSize: 16 }} />
              ) : (
                <TrendingDownIcon sx={{ fontSize: 16 }} />
              )}
            </Box>
            <Typography
              variant="caption"
              sx={{
                fontFamily: '"Montserrat", sans-serif',
                fontWeight: 700,
                color: isPositive ? 'success.main' : 'error.main',
              }}
            >
              {trend}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                fontFamily: '"Montserrat", sans-serif',
                color: 'text.secondary',
                fontWeight: 500,
                ml: 0.5,
              }}
            >
              Since last month
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.node,
  trend: PropTypes.string,
  isPositive: PropTypes.bool,
  color: PropTypes.string,
  bgColor: PropTypes.string,
};

export default StatCard;
